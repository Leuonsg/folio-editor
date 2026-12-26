// One object for the whole deployment. Reserve before contacting Ark, even
// when the upstream outcome is unknown. No credentials or prompts in storage.
const dailyLimit=(value,fallback)=>/^\d{1,5}$/.test(value)?Number(value):fallback;
export class ArkQuota {
  constructor(state,env){this.state=state;this.env=env;}
  async fetch(request){
    const client=await request.text();
    const day=new Date(Date.now()+8*3600000).toISOString().slice(0,10);
    const total=dailyLimit(this.env.ARK_DAILY_LIMIT,30);
    const perIp=dailyLimit(this.env.ARK_IP_LIMIT,3);
    return this.state.blockConcurrencyWhile(async()=>{
      let usage=await this.state.storage.get('usage');
      if(!usage||usage.day!==day)usage={day,count:0,clients:{}};
      if(usage.count>=total)return new Response('site',{status:429});
      const used=usage.clients[client]||0;
      if(used>=perIp)return new Response('ip',{status:429});
      usage.clients[client]=used+1;
      usage.count++;
      await this.state.storage.put('usage',usage);
      return new Response('ok');
    });
  }
}

async function reserveArk(request,env){
  const ip=request.headers.get('CF-Connecting-IP');
  if(!ip || !env.ARK_QUOTA)throw Error();
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ip));
  const client=Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
  const stub=env.ARK_QUOTA.get(env.ARK_QUOTA.idFromName('folio-site'));
  const res=await stub.fetch('https://quota.internal/check',{method:'POST',body:client});
  if(res.status===429)return (await res.text())==='ip'?'当前网络今日豆包次数已用完，明天再试或切换免费渠道。':'全站今日豆包次数已用完，明天再试或切换免费渠道。';
  if(!res.ok)throw Error();
}
async function externalImage(request,env) {
  const fail=(error,status=400)=>Response.json({error},{status});
  if(!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json'))return fail('需要 JSON 请求。',415);
  const {provider,model,prompt,ratio}=await request.json().catch(()=>null)||{};
  const ark=provider==='ark';
  const auth=ark?'Bearer '+(env.ARK_API_KEY||'').trim():request.headers.get('Authorization')||'';
  if(ark){
    if(request.headers.get('Origin')!==new URL(request.url).origin)return fail('请从版度页面生成图片。',403);
    if(!env.ARK_API_KEY?.trim())return fail('豆包暂未开放，请选择其他生图渠道。',503);
  }else if(!/^Bearer \S+$/.test(auth))return fail('请先填写对应的密钥。',401);
  const allowed=ark?['doubao-seedream-5-0-flash-260915','doubao-seedream-5-0-pro-260628','doubao-seedream-5-5-261028']:['Tongyi-MAI/Z-Image-Turbo'];
  if((!ark&&provider!=='hf')||!allowed.includes(model)||typeof prompt!=='string'||!prompt.trim()||prompt.length>4000)
    return fail('请检查模型和画面描述（最多 4000 字）。');
  const sizes=ark?{'16:9':[2560,1440],'4:3':[2304,1728],'1:1':[2048,2048],'2.35:1':[3008,1280]}:
    {'16:9':[1280,720],'4:3':[1152,864],'1:1':[1024,1024],'2.35:1':[1504,640]};
  if(typeof ratio!=='string'||!Object.hasOwn(sizes,ratio))return fail('不支持的画面比例。');
  if(ark){
    try {
      const error=await reserveArk(request,env);
      if(error)return fail(error,429);
    }catch{return fail('豆包额度检查暂不可用，请稍后再试。',503);}
  }
  const [width,height]=sizes[ratio];
  const url=ark?'https://ark.cn-beijing.volces.com/api/v3/images/generations':
    'https://router.huggingface.co/fal-ai/fal-ai/z-image/turbo';
  const payload=ark?{model,prompt,size:width+'x'+height,response_format:'b64_json',sequential_image_generation:'disabled'}:
    {prompt,image_size:{width,height},num_images:1,sync_mode:true,output_format:'jpeg'};
  try {
    const res=await fetch(url,{method:'POST',redirect:'error',headers:{Authorization:auth,'Content-Type':'application/json'},
      body:JSON.stringify(payload),signal:AbortSignal.timeout(115000)});
    if(!res.ok){
      if(ark)return fail(res.status===400?'豆包未接受本次描述或尺寸，请调整后再试。':'豆包服务暂不可用，请切换渠道或联系管理员。',502);
      const errors={401:'密钥无效，请核对渠道和密钥。',402:'可用额度不足。',403:'请检查密钥权限和模型开通状态。',404:'模型当前不可用。',429:'请求受限，请检查额度与调用频率。'};
      return fail(errors[res.status]||('生图服务返回 '+res.status+'，请检查模型、描述和用量记录。'),res.status);
    }
    const data=await res.json();
    const raw=ark?data?.data?.[0]?.b64_json:data?.images?.[0]?.url;
    if(typeof raw!=='string'||!raw)throw Error();
    const image=ark?'data:image/'+(raw.startsWith('/9j/')?'jpeg':raw.startsWith('UklGR')?'webp':'png')+';base64,'+raw:raw;
    if(!/^data:image\/(png|jpeg|webp);base64,/i.test(image))throw Error();
    return Response.json({image},{headers:{'Cache-Control':'no-store'}});
  }catch{return fail(ark?'豆包未返回图片，请稍后再试。':'未收到有效图片，请先查看服务商用量，避免重复计费。',502);}
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), p = url.pathname;
    if (p === "/api/external-image" && request.method === "POST") return externalImage(request,env);

    if (p === "/api/layout" && request.method === "POST") {
      try {
        const { prompt, model = "@cf/qwen/qwen2.5-coder-32b-instruct" } = await request.json();
        if (!prompt) return Response.json({ error: "缺少文章内容" }, { status: 400 });
        const ALLOWED_TXT = new Set(["@cf/qwen/qwen2.5-coder-32b-instruct", "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b", "@cf/meta/llama-3.3-70b-instruct-fp8-fast"]);
        const targetTxtModel = ALLOWED_TXT.has(model) ? model : "@cf/qwen/qwen2.5-coder-32b-instruct";
        const aiRes = await env.AI.run(targetTxtModel, {
          messages: [
            { role: "system", content: "你是专业的微信公众号与今日头条视觉排版专家，只输出纯净的 HTML（全部使用内联 style），不要输出 markdown 代码块标记。" },
            { role: "user", content: prompt }
          ],
          max_tokens: 4096
        });
        let outHtml = String((aiRes && (aiRes.response || aiRes.result?.response)) || "");
        outHtml = outHtml.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
        return Response.json({ html: outHtml, model: targetTxtModel });
      } catch (e) { return Response.json({ error: e.message || String(e) }, { status: 500 }); }
    }

    if (p === "/api/image-plan" && request.method === "POST") {
      try {
        const { title = "", paragraphs = [], count = 2, style = "真实纪实摄影", ratio = "16:9", themeName = "极简留白" } = await request.json();
        if (!Array.isArray(paragraphs) || !paragraphs.length) {
          return Response.json({ error: "文章内容为空，无法分析配图位置" }, { status: 400 });
        }
        const safeCount = Math.max(1, Math.min(3, Number(count) || 2));
        const numbered = paragraphs.slice(0, 40).map((item, i) => "[" + item.idx + "] " + String(item.text || "").slice(0, 160)).join("\n");
        const sysPrompt = "你是资深杂志美术总监，擅长为微信公众号与今日头条文章规划克制、高级的配图。只输出严格合法的 JSON，不要输出任何 markdown 围栏或多余解释。";
        const userPrompt = `请阅读下面的文章段落（方括号内为段落索引号），挑选最适合插图的 ${safeCount} 个位置，输出严格 JSON：
{
  "suggestions": [
    {
      "afterIndex": 段落索引整数（必须来自下方方括号中的数字）,
      "placementLabel": "简短位置说明，如：第1章导语后",
      "reason": "15字以内说明为什么此处适合配图",
      "caption": "简短克制的图片说明文字（18字以内）",
      "promptZh": "详细的中文画面描述（主体、构图、光线、氛围，禁止出现文字/水印）",
      "promptEn": "Detailed English image generation prompt for Flux, matching visual style '${style}' and editorial aesthetic '${themeName}', aspect ratio ${ratio}, high aesthetic quality, clean composition, NO text, NO letters, NO watermark"
    }
  ]
}
要求：
1. 必须恰好返回 ${safeCount} 条建议，位置尽量均匀分布在不同章节，不要挤在同一处。
2. 风格要求：${style}（参考主题气质：${themeName}），比例：${ratio}。
3. promptEn 必须全部用英文，画面干净无任何文字/LOGO/水印。

文章标题：${title || "未命名文章"}
段落列表：
${numbered}`;

        const aiRes = await env.AI.run("@cf/qwen/qwen2.5-coder-32b-instruct", {
          messages: [{ role: "system", content: sysPrompt }, { role: "user", content: userPrompt }],
          max_tokens: 1800
        });
        const rawVal = aiRes && (aiRes.response ?? aiRes.result?.response);
        let parsed;
        if (rawVal && typeof rawVal === "object") {
          parsed = rawVal;
        } else {
          let raw = String(rawVal || "").trim();
          raw = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
          const firstBrace = raw.indexOf("{");
          const lastBrace = raw.lastIndexOf("}");
          if (firstBrace >= 0 && lastBrace > firstBrace) raw = raw.slice(firstBrace, lastBrace + 1);
          parsed = JSON.parse(raw);
        }
        const suggestions = Array.isArray(parsed.suggestions) ? parsed.suggestions.slice(0, safeCount) : [];
        return Response.json({ suggestions });
      } catch (e) {
        return Response.json({ error: "配图分析失败：" + (e.message || String(e)) }, { status: 500 });
      }
    }


    if (p === "/api/cover-prompt" && request.method === "POST") {
      try {
        const { title = "", snippet = "", style = "editorial photography", themeName = "Air" } = await request.json();
        const sys = "You are a magazine art director. Output ONLY valid JSON with no markdown fences.";
        const usr = `Read the Chinese article title and summary below, and design a literal, concrete, highly relevant cover image for a 2.35:1 widescreen banner (main object strictly centered so a 1:1 center crop also looks complete).
CRITICAL RULES:
1. Depict the ACTUAL physical objects, devices, or real-world scene from the article (e.g., if about car heated steering wheel, show a modern car steering wheel & dashboard on a frosty winter morning; NEVER invent unrelated human portraits, traditional costumes, or random people).
2. promptEn MUST be 100% pure English, concrete, vivid, visual, NO Chinese characters, NO text/letters/watermarks in the image.
Output strict JSON:
{"promptZh":"简短具体的中文画面描述（35字以内，紧扣文章核心物体与场景）","promptEn":"100% pure English Flux prompt describing the exact physical objects/scene, centered composition, editorial lighting, style matching: ${style}, no text, no letters, no watermark"}
Title: ${title || "Untitled"}
Summary: ${String(snippet || "").slice(0, 450)}`;
        const aiRes = await env.AI.run("@cf/qwen/qwen2.5-coder-32b-instruct", {
          messages: [{ role: "system", content: sys }, { role: "user", content: usr }],
          max_tokens: 600
        });
        const rawVal = aiRes && (aiRes.response ?? aiRes.result?.response);
        let parsed;
        if (rawVal && typeof rawVal === "object") parsed = rawVal;
        else {
          let raw = String(rawVal || "").trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
          const a = raw.indexOf("{"), b = raw.lastIndexOf("}");
          if (a >= 0 && b > a) raw = raw.slice(a, b + 1);
          parsed = JSON.parse(raw);
        }
        return Response.json({ promptZh: parsed.promptZh || "", promptEn: parsed.promptEn || "" });
      } catch (e) { return Response.json({ error: "封面构思失败：" + (e.message || String(e)) }, { status: 500 }); }
    }

    if (p === "/api/generate-image" && request.method === "POST") {
      try {
        const { prompt = "", style = "", ratio = "16:9", title = "", model = "@cf/leonardo/lucid-origin" } = await request.json();
        let cleanPrompt = String(prompt || "").trim();
        if (!cleanPrompt) return Response.json({ error: "缺少画面提示词" }, { status: 400 });

        const hasNonAscii = /[\u4e00-\u9fff]/.test(cleanPrompt) || /[\u4e00-\u9fff]/.test(String(style || ""));
        if (hasNonAscii) {
          const transRes = await env.AI.run("@cf/qwen/qwen2.5-coder-32b-instruct", {
            messages: [
              { role: "system", content: "You translate Chinese image descriptions into 100% pure English image generation prompts. Output ONLY the single English prompt sentence, no quotes, no explanation, no Chinese." },
              { role: "user", content: `Translate and expand this visual scene into a concrete, literal, high-aesthetic English prompt. Depict the EXACT objects/scene described (never add unrelated human portraits or costumes).
Scene description: ${cleanPrompt}
Visual style: ${style || "clean modern editorial photography"}
Article context (for accuracy only): ${String(title || "").slice(0, 80)}
Rules: 100% pure English only, main subject centered, no text, no letters, no watermark.` }
            ],
            max_tokens: 260
          });
          const tVal = transRes && (transRes.response ?? transRes.result?.response);
          const translated = String(typeof tVal === "string" ? tVal : JSON.stringify(tVal || "")).replace(/^["']|["']$/g, "").replace(/[\u4e00-\u9fff]+/g, "").trim();
          if (translated.length > 10) cleanPrompt = translated;
        } else if (style) {
          cleanPrompt = cleanPrompt + ", " + String(style).trim();
        }

        const ALLOWED = new Set([
          "@cf/leonardo/lucid-origin",
          "@cf/leonardo/phoenix-1.0",
          "@cf/black-forest-labs/flux-1-schnell"
        ]);
        const targetModel = ALLOWED.has(model) ? model : "@cf/leonardo/lucid-origin";
        const ratioHint = ratio === "2.35:1" ? "ultra-wide 2.35:1 panoramic editorial cover with main subject cleanly centered" : (ratio === "1:1" ? "square 1:1 composition" : (ratio === "4:3" ? "classic 4:3 editorial frame" : "widescreen 16:9 cinematic frame"));
        const finalPrompt = cleanPrompt + ", " + ratioHint + ", ultra clean editorial quality, no text, no letters, no watermark";

        const dims = ratio === "2.35:1" ? { width: 1024, height: 448 } : (ratio === "1:1" ? { width: 768, height: 768 } : (ratio === "4:3" ? { width: 896, height: 672 } : { width: 1024, height: 576 }));
        const inputPayload = targetModel === "@cf/black-forest-labs/flux-1-schnell"
          ? { prompt: finalPrompt, steps: 8 }
          : { prompt: finalPrompt, width: dims.width, height: dims.height };

        const aiRes = await env.AI.run(targetModel, inputPayload);
        if (aiRes && (aiRes.image || aiRes.result?.image)) {
          const b64 = aiRes.image || aiRes.result.image;
          return Response.json({ dataUrl: "data:image/jpeg;base64," + b64, model: targetModel, usedPromptEn: finalPrompt });
        }
        // Binary stream / Uint8Array response (e.g. Leonardo Phoenix 1.0)
        let bytes;
        if (aiRes instanceof ReadableStream) {
          const buf = await new Response(aiRes).arrayBuffer();
          bytes = new Uint8Array(buf);
        } else if (aiRes instanceof ArrayBuffer) {
          bytes = new Uint8Array(aiRes);
        } else if (aiRes instanceof Uint8Array) {
          bytes = aiRes;
        }
        if (bytes && bytes.length > 100) {
          let bin = "";
          const chunk = 0x8000;
          for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
          const mime = (bytes[0] === 0x89 && bytes[1] === 0x50) ? "image/png" : "image/jpeg";
          return Response.json({ dataUrl: "data:" + mime + ";base64," + btoa(bin), model: targetModel, usedPromptEn: finalPrompt });
        }
        return Response.json({ error: "模型未返回图像数据" }, { status: 500 });
      } catch (e) {
        return Response.json({ error: "图片生成失败：" + (e.message || String(e)) }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
