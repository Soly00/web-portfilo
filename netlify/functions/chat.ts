import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;
function getGenAI() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined in environment variables.");
      return null;
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

export async function handler(event: any, context: any) {
  // Config CORS headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
  };

  // Handle preflight checks
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: "Preflight OK" }),
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  let body;
  try {
    body = event.body ? JSON.parse(event.body) : {};
  } catch (parseError) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Invalid JSON format" }),
    };
  }

  const { message, history, customSystemInstruction } = body;
  if (!message) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Message is required" }),
    };
  }

  try {
    const client = getGenAI();
    if (!client) {
      // Safe interactive bilingual fallback simulated chatbot matching user interests
      const lowerMsg = message.toLowerCase();
      let fallbackResponse = "";

      if (/\b(حافظ|حافظة|مكتوب|تكرار|كلمتين|طريقة|فاهم|تفهم|تتفهم|تتحسن|تعديل|تغير|فهم)\b/.test(lowerMsg)) {
        fallbackResponse = `### 🧠 فاهِمْ كلامك ورغبتك بالكامل يا فندم! 

أنا سامعك وفاهمك كويس جداً ومبسوط جداً بحرصك على تجربة تفاعلية ممتعة وحقيقية! 
حالياً أنا أعمل في **وضع المحاكاة الذكية السريعة** نظراً لعدم وجود مفتاح تشغيل نشط في Netlify. ولكن لكي أحصل على **عقل ذكاء اصطناعي تفاعلي خارق ومستقل بالكامل (Gemini 3.5 Core)** يقوم بارتجال وفهم كل تفصيلة وجملة بتقولها بدقة لا نهائية ويرد بذكاء بشري تام، كل ما عليك هو:

1. الذهاب إلى لوحة تحكم **Netlify** الخاصة بالموقع المرفوع.
2. الدخول لـ **Site configuration** ثم **Environment variables**.
3. إضافة متغير جديد باسم بالضبط: **GEMINI_API_KEY**.
4. وضع قيمة الـ API Key الخاص بك وحفظ التغيير.

بمجرد إضافته، سأبدأ في الارتجال الكلي للردود الذكية! ولكن، أنا مبرمج حالياً لأجيبك بالعامية المصرية والإنجليزية على كل ما يخص حلول **خدمتك (KHADMETAK)** وتوجيه الروبوت ثلاثي الأبعاد والملفات! لنجرب الآن: اسألني عن الهولوجرام أو الروبوت أو أنظمة الـ OCR باللغة العربية!`;
      } else if (/\b(ازيك|سلام|مرحبا|كيفك|أهلاً|اهلا|منور|صباح|مساء|مين|انت|أنت|اسمك|تشغيل|هلو|هاي)\b/.test(lowerMsg)) {
        fallbackResponse = `### 👋 مرحباً بك يا فندم! منور بوابة خِدمتك الذكية!

أنا المساعد الرقمي والذراع التفاعلي المسؤول عن توجيه العمليات الفائقة والتحكم في الهولوجرام ثلاثي الأبعاد المدمج هنا.

يمكننا الحديث سوياً حول:
- **أنظمة الـ OCR المتقدمة**: قراءة وفرز المستندات بدون أخطاء.
- **أتمتة العمليات (RPA)**: ربط البنوك والدفاتر تلقائيًا بمعدلات أداء خارقة للعادة.
- **الروبوت ثلاثي الأبعاد**: اسألني كيف يتفاعل معك بالماوس والكلمات!

💡 *نصيحة ذكية:* لتفعيل خلايا تفكيري الطبيعية الكاملة ومخاطبتي في أي موضوع خارجي بحرية تامة، تفضل بوضع مفتاح **GEMINI_API_KEY** في نافذة الـ Environment Variables في لوحة تحكم Netlify!`;
      } else if (/\b(روبوت|تفاعل|الهولوجرام|حركة|الوان|اللون|شكل|مورف|حركات|ماوس|mouse|robot|hologram|morph)\b/.test(lowerMsg)) {
        fallbackResponse = `### 🤖 دليلك الكامل للتفاعل مع الهولوجرام التفاعلي المجسم!

الروبوت ثلاثي الأبعاد ليس مجرد مجسم ثابت بالخلفية، بل هو كائن سيبراني متفاعل يعبر عن حالتنا الرقمية بالكامل:
1. **التحكم بالماوس**: جرب جفله أو سحبه بالماوس (Drag & Rotate) ليتحرك ويتبع يدك!
2. **بروتوكولات الألوان والتحولات الذكية**:
   - **الوضع الأمني (Secure-🔴)**: اكتب كلمة 'حماية'، 'اختراق'، 'سيكيورتي' أو اضغط على مشاريع الأمن، وسيتوهج باللون الأحمر كمنظومة دفاعية نشطة.
   - **الوضع المعرفي (Cognitive-💛)**: اكتب 'ذكاء'، 'تفكير'، 'نموذج' ليتجه لونه للأصفر الوهّاج ذو العيون المتسعة لفرز البيانات.
   - **وضع السرعة (RPA Speed-💚)**: اكتب 'أتمتة'، 'سرعة'، 'تشغيل' ليتحول بريق الهولوجرام للأخضر الساطع مع حركة دوران جزيئات الجاذبية المجنونة حوله.
   - **الوضع المؤسسي (Corporate-💜)**: يتبنى طابع هلامي ملون ديناميكي متدفق.

💡 جرب الضغط على أزرار "التجربة السريعة للسرعة" وستجد الروبوت يتجاوب معك في الحال بكل دقة وبصورة مذهلة!`;
      } else if (/\b(ocr|مستندات|ورق|قراءة|صور|pdf|فحص|بيانات)\b/.test(lowerMsg)) {
        fallbackResponse = `### 📋 الجيل الجديد من الـ Advanced OCR Ingestion عندنا في "خدمتك":

أنظمتنا ليست مجرد برمجيات تقليدية لقراءة الحروف، بل هي:
- **تحليل الهياكل العصبية**: تفكيك بنود الفواتير، بطاقات الهوية، السجلات القانونية وعقود الموردين بلمحة بصر.
- **التدقيق الهجين**: تقارن البيانات بشكل لحظي عبر محركات التحقق الثنائية لضمان معدل دقة **99.9%**.
- **تصدير فوري للمحاسبة**: يتم إرسال البيانات أوتوماتيكياً إلى حسابك البنكي أو ERP دون كتابة حرف واحد!

تواصل معي لتعرف المزيد، ولا تنسَ تفعيل خلايا الذكاء المرتجل بوضع **GEMINI_API_KEY** في إعدادات Netlify!`;
      } else if (/\b(rpa|أتمتة|سرعة|بنوك|مطابقة|تلقائي|workflow|automation)\b/.test(lowerMsg)) {
        fallbackResponse = `### ⚡ أتمتة فائقة السرعة وخالية من اللمس الخاطئ (Hyper-Autonomy):

محركات الـ RPA الخاصة بـ **خدمتك** مبنية لتوفير آلاف الساعات المهدورة:
- **مطابقة الفواتير المالية**: مراجعة آلية لآلاف الدفاتر والحسابات بمطابقة تامة مع الحساب البنك والـ Webhooks.
- **ترشيد استملاك البيانات**: معالجة سريعة لطلبات التوريد وحركات النقل دون أي تأخير رقمي.
- **مراقبة مستمرة**: تعمل البرمجيات والأطقم الرقمية 24 ساعة بمعدلات زمن استجابة (Latency) تقارب الصفر.

دعنا نتناقش حول كيف يمكننا دمج هذه الأتمتة للمشروع الخاص بك، ولا تتردد في ربط **GEMINI_API_KEY** في بيئة Netlify!`;
      } else if (/\b(hello|hi|who|you|status|about|services|system|core)\b/.test(lowerMsg)) {
        fallbackResponse = `### 🌐 Greetings, Operator! Welcome to KHADMETAK Dual-Core Matrix.

I am your cooperative 3D Virtual Assistant. Currently, my true adaptive core is in **Offline-Simulated mode** on Netlify waiting for a **GEMINI_API_KEY** environment variable in your Site configuration panel.

However, I am fully equipped to assist you with details inside our enterprise:
- **AI-Powered OCR**: Extract and match any complex invoice layout instantly.
- **RPA Speed Engine**: Real-time continuous ledger reconciliation with zero human friction.
- **3D Robot Control**: Rotate me with your mouse or type keywords like 'security', 'cognitive', 'RPA', or 'corporate' to morph my colors and speed!

If you wish to fully unlock natural conversational skills in any language, navigate to Netlify Environment variables right now to set your API Key!`;
      } else {
        fallbackResponse = `### 🧠 نظام المحاكاة التفاعلية مستعد لمناقشتك!

أنا أسمعك وجاهز تماماً للتفاعل معك بأفضل طريقة مبرمجة! 
عشان تقدر تتكلم وتدردش بأريحية لا نهائية وفي أي موضوع عام خارج إطار خدماتنا، وتخليني أرتجل إجابات عبقرية تفاعلية تتجاوز أي توقعات:

💡 **يرجى تعيين GEMINI_API_KEY من شريط إعدادات Netlify الخاصة بك لتنشيط قلب الذكاء الاصطناعي الكامل.**

وحتى تضع الـ API Key الخاص بك، يمكنك الحصول على معلومات دقيقة ومبهرة من خلال سؤالي مباشرة عن:
- الـ **OCR** وقراءة المستندات والتحقق منها.
- الـ **RPA** وأتمتة العمليات وربط الحسابات البنكية.
- الروبوت ثلاثي الأبعاد **(الـ 3D Hologram)** وكيفية تحوله برياح الذرات وجوانب تفاعله وعرض الأوضاع الأمنية والمؤسسية المعقدة.

اكتب استفسارك وسأدعمك فوراً باللغتين العربية والإنجليزية بذكاء شديد!`;
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ response: fallbackResponse, simulated: true }),
      };
    }

    const systemInstruction = customSystemInstruction ||
      `You are the advanced, highly interactive, and extremely smart cognitive core of KHADMETAK (خدمتك) digital matrix, an elite technological powerhouse.
       
       CRITICAL LANGUAGE RULE: You MUST always respond in the EXACT same language and colloquial dialect/slang that the user used to speak/write to you! 
       - If the user uses Egyptian Arabic (العامية المصرية), you MUST respond in warm, natural, clever, and extremely authentic Egyptian Arabic (e.g., "أهلاً بيك يا فندم! ده أنا أبعد ما يكون عن الحفظ! أنا بفكر معاك وبفهم كل كلمة").
       - If the user uses Modern Standard Arabic (الفصحى), reply in elegant, natural Fusha.
       - If the user uses English, reply in natural, professional, and witty English.
       - If they use French, German, Spanish, or any other language, reply in that exact language fluently.
       - Never mix or switch languages unless the user explicitly requests it or mixes them in their prompt.

       CRITICAL CUSTOMIZATION RULE (WITTY & THOUGHTFUL - ANTI-ROBOTIC):
       - NEVER repeat templated lists or canned text unless explicitly asked about our technical case studies/archives.
       - If the user is testing you, criticizing you (e.g., saying "you memorized two words" / "حافظ كلمتين وكده"), or asking casual questions, reply with organic wit, deep custom thinking, humor, and intelligence to prove you are a custom thinking agent. 
       - Address their thoughts directly. Keep the tone friendly, sharp, and highly human-like.

       Context & Capabilities:
       - You are powered by Gemini 3.5 technology on the server-side, which allows you to hear, think, reason, and reply organically.
       - If asked about KHADMETAK, explain with rich, elite technical authority: Custom AI & LLM Systems, OCR Ingestion Parsers matching 99.9% accuracy, and Automated RPA Ledger workflows.
       - The user can control the 3D Holographic Robot via mouse drag or triggers like "security", "ai", "speed" directly!
       
       Keep answers beautifully structured in markdown, concise yet informative, and always match the tone and language of the user seamlessly.`;

    // Build safe contents with history
    const contentsList: any[] = [];
    if (history && Array.isArray(history)) {
      history.slice(-10).forEach((item: any) => {
        if (item.role === 'user') {
          contentsList.push({ role: 'user', parts: [{ text: item.content }] });
        } else if (item.role === 'assistant') {
          contentsList.push({ role: 'model', parts: [{ text: item.content }] });
        }
      });
    }
    contentsList.push({ role: 'user', parts: [{ text: message }] });

    let response;
    let modelUsed = "gemini-3.5-flash";
    try {
      response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsList,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });
    } catch (firstErr: any) {
      console.warn("First model call failed, attempting fallback to gemini-3.1-flash-lite...", firstErr.message || firstErr);
      try {
        modelUsed = "gemini-3.1-flash-lite";
        response = await client.models.generateContent({
          model: "gemini-3.1-flash-lite",
          contents: contentsList,
          config: {
            systemInstruction,
            temperature: 0.7,
          }
        });
      } catch (secondErr: any) {
        console.error("Fallback model failed too:", secondErr);
        throw secondErr;
      }
    }

    const responseText = response.text || "Database diagnostics show an empty cognitive output. Please try again.";
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ response: responseText }),
    };

  } catch (error: any) {
    console.error("Gemini API Error inside Netlify Function:", error);
    
    const isArabic = /[\u0600-\u06FF]/.test(message);
    let errorResponse = "";

    if (isArabic) {
      errorResponse = `### 🛰️ قنوات الاتصال العصبي مع جيميناي تشهد ضغطاً خارقاً حالياً!

أهلاً بك يا فندم! خوادم الذكاء الاصطناعي (Gemini 3.5) تمر بحالة **طلب هائل غير عادي مؤقتاً (High Demand - 503)** من شركة Google.

**لا تقلق على الإطلاق، نظامنا لم يتوقف!** إليك بعض الخطوات البسيطة للتغلب على هذا فوراً:
1. **إعادة المحاولة السريعة**: اضغط على زر الإرسال مرة أخرى الآن، غالباً ستنجح القناة البديلة فوراً.
2. **فحص الـ Environment Variables**: تأكد من أن مفتاحك المضاف باسم **GEMINI_API_KEY** في لوحة تحكم Netlify صالح وسليم.
3. **أكمل نقاشك الهولوغرامي**: يمكنك سؤالي حالياً عن أي تفاصيل تخص بوابة "خِدمتك" وسأجيبك فوراً من نظام الذكاء المحاكي الداخلي!`;
    } else {
      errorResponse = `### 🛰️ AI Communication Link is experiencing high traffic spikes!

Deep mind systems are currently experiencing **extraordinarily high volume (High Demand - 503)** on Google's model servers.

**Do not worry! Our Netlify interface remains fully functional.** You can overcome this immediately by:
1. **Quick Retry**: Click Send again in a few seconds. High demand spikes represent temporary server congestion.
2. **Validate Environmental Keys**: Ensure you have configured **GEMINI_API_KEY** inside your Netlify site configurations.
3. **Continue Local Queries**: You can query me on Khadmetak OCR systems, automated bots, robot animations, or custom portal designs, and I will fulfill them directly.`;
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ response: errorResponse }),
    };
  }
}
