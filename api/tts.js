// Vercel Serverless Function: Text-to-Speech using Microsoft Edge Neural TTS
// Connects to Microsoft's speech service WebSocket for natural-sounding voices

const crypto = require('crypto');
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

const TRUSTED_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const WSS_URL = `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=${TRUSTED_TOKEN}`;

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSSML(text, voice, rate, pitch) {
  const rateStr = rate >= 0 ? `+${Math.round(rate)}%` : `${Math.round(rate)}%`;
  const pitchStr = pitch >= 0 ? `+${Math.round(pitch)}Hz` : `${Math.round(pitch)}Hz`;
  return `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>
<voice name='${voice}'>
<prosody rate='${rateStr}' pitch='${pitchStr}'>
${escapeXml(text)}
</prosody>
</voice>
</speak>`;
}

function generateRequestId() {
  return crypto.randomUUID().replace(/-/g, '');
}

async function synthesize(text, voiceKey, rate, pitch) {
  const voice = VOICES[voiceKey] || VOICES['aria'];
  const ssml = buildSSML(text, voice, rate, pitch);
  const requestId = generateRequestId();

  // Dynamic import for ws (WebSocket)
  const { WebSocket } = await import('ws');

  return new Promise((resolve, reject) => {
    const ws = new WebSocket(WSS_URL, {
      headers: {
        'Origin': 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0',
      }
    });

    const audioChunks = [];
    let headerSent = false;

    ws.on('open', () => {
      // Send config
      ws.send(`Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-96kbitrate-mono-mp3"}}}}`);

      // Send SSML
      ws.send(`X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n${ssml}`);
    });

    ws.on('message', (data, isBinary) => {
      if (isBinary) {
        // Binary message contains audio data after a header
        const sep = 'Path:audio\r\n';
        const str = data.toString('utf-8', 0, Math.min(data.length, 200));
        const idx = str.indexOf(sep);
        if (idx >= 0) {
          const headerEnd = idx + sep.length;
          audioChunks.push(data.slice(headerEnd));
        }
      } else {
        const msg = data.toString();
        if (msg.includes('Path:turn.end')) {
          ws.close();
        }
      }
    });

    ws.on('close', () => {
      if (audioChunks.length > 0) {
        resolve(Buffer.concat(audioChunks));
      } else {
        reject(new Error('No audio data received'));
      }
    });

    ws.on('error', (err) => {
      reject(err);
    });

    // Timeout after 30s
    setTimeout(() => {
      ws.close();
      reject(new Error('TTS timeout'));
    }, 30000);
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
