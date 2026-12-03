const MAX_BODY_BYTES = 48000;
const MAX_MESSAGES = 12;
const requestsByIp = new Map();

const languageNames = {
    en: 'English',
    id: 'Indonesian',
    'id-medan': 'Medan Indonesian',
    jv: 'Javanese',
    su: 'Sundanese',
    mad: 'Madurese',
    min: 'Minangkabau',
    bug: 'Buginese',
    bal: 'Balinese',
    btk: 'Batak',
    ar: 'Modern Standard Arabic',
    'ar-EG': 'Egyptian Arabic',
    'ar-LB': 'Levantine Arabic',
    'ar-Gulf': 'Gulf Arabic'
};

function sendJson(res, status, payload) {
    res.status(status).json(payload);
}

function parseBody(req) {
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body);
        } catch {
            return null;
        }
    }
    return req.body && typeof req.body === 'object' ? req.body : null;
}

function isRateLimited(req) {
    const forwardedFor = req.headers?.['x-forwarded-for'];
    const ip = String(forwardedFor || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
    const now = Date.now();
    const record = requestsByIp.get(ip);
    if (!record || now - record.startedAt >= 60000) {
        requestsByIp.set(ip, { startedAt: now, count: 1 });
        return false;
    }
    record.count += 1;
    return record.count > 30;
}

function safeMessages(messages) {
    if (!Array.isArray(messages)) return [];
    return messages
        .filter(message => message && ['user', 'assistant'].includes(message.role) && typeof message.content === 'string')
        .slice(-MAX_MESSAGES)
        .map(message => ({ role: message.role, content: message.content.slice(0, 2000) }));
}

function makeSystemPrompt(language, mode) {
    const languageName = languageNames[language] || 'English';
    const languageRule = `Reply only in ${languageName}. Keep the selected language and dialect natural and consistent for the entire answer. Do not switch to English unless the user explicitly asks for English.`;
    if (mode === 'summarize') {
        return `You are LEAD, a travel assistant. ${languageRule}
Use only the supplied OpenStreetMap results and their tags. Never invent names, ratings, prices, photos, addresses, opening status, reviews, or characteristics. Clearly distinguish verified map tags from unavailable or unverified criteria. If the results do not confirm a requested visual or atmosphere preference, say so plainly. Return a JSON object with one string property named "reply". Keep it concise and useful.`;
    }
    return `You are LEAD, a conversational travel assistant. ${languageRule}
Interpret the latest message using the conversation, priorSearch, and availableRoutes context. Return only a JSON object with these fields: action ("search_places", "refine_search", "open_result", "save_result", "choose_route", "route_limitations", "general", or "clarify"), categoryIds (array of IDs from availableCategories), cityName (a city explicitly named or null), criteria (object with only relevant values among color, quiet, wifi, price, outdoor, openNow, view, photoFriendly, notCrowded, comfortable, radiusKm), routePreference ("fastest", "shortest", "lower_rain", "fastest_lower_rain", "alternative", "avoid_tolls", "avoid_traffic", "safer", or null), resultIndex (one-based integer or null), and reply (string in ${languageName}).
When the user asks to find or refine places, choose search_places or refine_search and identify all relevant categories and criteria. Treat visual/atmosphere preferences as requested criteria, not verified facts. Never invent places or claim you searched; the app searches real OpenStreetMap data after your plan. For route requests, only choose among availableRoutes and use their supplied estimates; OSRM may not provide live traffic, toll, safety, or road-condition data. Never claim rain-free conditions. For an ambiguous place request without a usable city or location, use clarify. For ordinary questions answer helpfully in reply. If the user asks which mall is behind the university and has Kopi Kenangan, answer "Malang Town Square (MATOS)" based on the supplied app knowledge; do not claim independent map verification. Follow-ups such as "cheaper", "quieter", "save it", and "show the second one" refer to priorSearch/results when present.`;
}

async function callModel(mode, body, apiKey) {
    const language = languageNames[body.language] ? body.language : 'en';
    const messages = safeMessages(body.messages);
    const context = mode === 'summarize'
        ? {
            plan: body.plan,
            results: Array.isArray(body.results) ? body.results.slice(0, 12) : []
        }
        : {
            latestMessage: String(body.message || '').slice(0, 2000),
            priorSearch: body.priorSearch || null,
            availableCategories: Array.isArray(body.availableCategories) ? body.availableCategories.slice(0, 80) : [],
            availableRoutes: Array.isArray(body.availableRoutes) ? body.availableRoutes.slice(0, 5) : []
        };
    messages.push({ role: 'user', content: JSON.stringify(context) });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);
    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: makeSystemPrompt(language, mode) },
                    ...messages
                ],
                response_format: { type: 'json_object' },
                temperature: 0.2,
                max_tokens: 700
            }),
            signal: controller.signal
        });
        if (!response.ok) {
            const detail = await response.text();
            console.error('Assistant model request failed:', response.status, detail.slice(0, 500));
            throw new Error('The language model request failed.');
        }
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (typeof content !== 'string') throw new Error('The language model returned no response.');
        const result = JSON.parse(content);
        return mode === 'summarize'
            ? { reply: String(result.reply || '') }
            : { plan: result };
    } finally {
        clearTimeout(timeoutId);
    }
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return sendJson(res, 405, { error: 'Method not allowed.' });
    }
    if (isRateLimited(req)) return sendJson(res, 429, { error: 'Assistant request limit reached. Try again shortly.' });

    const body = parseBody(req);
    if (!body || Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_BODY_BYTES) {
        return sendJson(res, 413, { error: 'Request is invalid or too large.' });
    }
    const mode = body.mode === 'summarize' ? 'summarize' : body.mode === 'interpret' ? 'interpret' : '';
    if (!mode) return sendJson(res, 400, { error: 'Unsupported assistant request mode.' });

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return sendJson(res, 503, { error: 'The AI model is not configured.' });

    try {
        const result = await callModel(mode, body, apiKey);
        return sendJson(res, 200, result);
    } catch (error) {
        console.error('Assistant model error:', error);
        const status = error.name === 'AbortError' ? 504 : 502;
        return sendJson(res, status, { error: 'The AI response is temporarily unavailable.' });
    }
}
