// Vercel Serverless Function: Text-to-Speech using Microsoft Cognitive Services
// Uses the free token endpoint + REST API for neural TTS

const https = require('https');

const VOICES = {
  'aria': 'en-US-AriaNeural',
  'guy': 'en-US-GuyNeural',
  'jenny': 'en-US-JennyNeural',
  'andrew': 'en-US-AndrewNeural',
  'emma': 'en-US-EmmaNeural',
  'brian': 'en-US-BrianNeural',
  'ana': 'en-US-AnaNeural',
  'christopher': 'en-US-ChristopherNeural',
  'eric': 'en-US-EricNeural',
  'michelle': 'en-US-MichelleNeural',
  'roger': 'en-US-RogerNeural',
  'steffan': 'en-US-SteffanNeural',
};

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Fetch a free auth token from Edge's read-aloud token endpoint
async function getAuthToken() {
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'edge.microsoft.com',
      path: '/translate/auth',
      method: 'GET',
      headers: {
        'Accept': '*/*',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0',
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200 && data) {
          resolve(data);
        } else {
          reject(new Error(`Token fetch failed: ${res.statusCode}`));
        }
      });
    });
    req.on('error', reject);
    req.setTimeout(10000, () => { req.destroy(); reject(new Error('Token timeout')); });
    req.end();
  });
}

// Synthesize speech using the REST endpoint
async function synthesize(text, voiceKey, rate, pitch) {
  const voice = VOICES[voiceKey] || VOICES['aria'];
  const rateStr = rate >= 0 ? `+${Math.round(rate)}%` : `${Math.round(rate)}%`;
  const pitchStr = pitch >= 0 ? `+${Math.round(pitch)}Hz` : `${Math.round(pitch)}Hz`;

  const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>
<voice name='${voice}'>
<prosody rate='${rateStr}' pitch='${pitchStr}'>
${escapeXml(text)}
</prosody>
</voice>
</speak>`;

  const token = await getAuthToken();

  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'eastus.api.speech.microsoft.com',
      path: '/cognitiveservices/v1',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      }
    }, (res) => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(Buffer.concat(chunks));
        } else {
          const body = Buffer.concat(chunks).toString();
          reject(new Error(`Speech API error ${res.statusCode}: ${body.substring(0, 200)}`));
        }
      });
    });
    req.on('error', reject);
    req.setTimeout(25000, () => { req.destroy(); reject(new Error('Speech synthesis timeout')); });
    req.write(ssml);
    req.end();
  });
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text, voice = 'aria', rate = 0, pitch = 0 } = req.body || {};

    if (!text || text.length === 0) {
      return res.status(400).json({ error: 'Text is required' });
    }

    if (text.length > 5000) {
      return res.status(400).json({ error: 'Text too long (max 5000 chars)' });
    }

    const audio = await synthesize(text, voice, rate, pitch);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', audio.length);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).send(audio);
  } catch (err) {
    console.error('TTS error:', err.message);
    res.status(500).json({ error: 'TTS synthesis failed', detail: err.message });
  }
};
