// Client-side Edge Neural TTS via WebSocket
// Connects directly to Microsoft's speech service from the browser

const EdgeTTS = {
  TRUSTED_TOKEN: '6A5AA1D4EAFF4E9FB37E23D68491D6F4',

  VOICES: {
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
  },

  escapeXml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  },

  generateId() {
    return 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'.replace(/x/g, () =>
      Math.floor(Math.random() * 16).toString(16)
    );
  },

  buildSSML(text, voice, rate, pitch) {
    const rateStr = rate >= 0 ? `+${Math.round(rate)}%` : `${Math.round(rate)}%`;
    const pitchStr = pitch >= 0 ? `+${Math.round(pitch)}Hz` : `${Math.round(pitch)}Hz`;
    return `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>
<voice name='${voice}'>
<prosody rate='${rateStr}' pitch='${pitchStr}'>
${this.escapeXml(text)}
</prosody>
</voice>
</speak>`;
  },

  synthesize(text, voiceKey = 'aria', rate = 0, pitch = 0) {
    const voice = this.VOICES[voiceKey] || this.VOICES['aria'];
    const ssml = this.buildSSML(text, voice, rate, pitch);
    const requestId = this.generateId();
    const url = `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=${this.TRUSTED_TOKEN}&ConnectionId=${this.generateId()}`;

    return new Promise((resolve, reject) => {
      let ws;
      try {
        ws = new WebSocket(url);
      } catch (e) {
        reject(new Error('WebSocket connection failed'));
        return;
      }

      ws.binaryType = 'arraybuffer';
      const audioChunks = [];

      ws.onopen = () => {
        // Send config
        const configMsg = `Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-96kbitrate-mono-mp3"}}}}`;
        ws.send(configMsg);

        // Send SSML
        const ssmlMsg = `X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n${ssml}`;
        ws.send(ssmlMsg);
      };

      ws.onmessage = (event) => {
        if (event.data instanceof ArrayBuffer) {
          // Binary audio data — find the header boundary
          const view = new Uint8Array(event.data);
          // Header format: 2-byte length (big endian) + header text + audio data
          const headerLen = (view[0] << 8) | view[1];
          const audioData = event.data.slice(2 + headerLen);
          if (audioData.byteLength > 0) {
            audioChunks.push(audioData);
          }
        } else {
          // Text message
          const msg = event.data;
          if (msg.includes('Path:turn.end')) {
            ws.close();
          }
        }
      };

      ws.onclose = () => {
        if (audioChunks.length > 0) {
          const blob = new Blob(audioChunks, { type: 'audio/mpeg' });
          const url = URL.createObjectURL(blob);
          resolve(url);
        } else {
          reject(new Error('No audio data received'));
        }
      };

      ws.onerror = (err) => {
        reject(new Error('WebSocket error'));
      };

      // Timeout
      setTimeout(() => {
        if (ws.readyState !== WebSocket.CLOSED) {
          ws.close();
          reject(new Error('TTS timeout'));
        }
      }, 30000);
    });
  }
};
