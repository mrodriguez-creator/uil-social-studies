"""Vercel Python Serverless: Text-to-Speech using edge-tts (Microsoft Neural voices)"""
import json
import asyncio
import edge_tts
from http.server import BaseHTTPRequestHandler

VOICES = {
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
}


async def synthesize(text, voice_key='aria', rate=0, pitch=0):
    voice = VOICES.get(voice_key, VOICES['aria'])
    rate_str = f"+{rate}%" if rate >= 0 else f"{rate}%"
    pitch_str = f"+{pitch}Hz" if pitch >= 0 else f"{pitch}Hz"

    communicate = edge_tts.Communicate(text, voice, rate=rate_str, pitch=pitch_str)
    audio_chunks = []
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_chunks.append(chunk["data"])

    return b"".join(audio_chunks)


class handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        try:
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length)
            data = json.loads(body) if body else {}

            text = data.get('text', '')
            voice = data.get('voice', 'aria')
            rate = int(data.get('rate', 0))
            pitch = int(data.get('pitch', 0))

            if not text:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Text is required"}).encode())
                return

            if len(text) > 5000:
                self.send_response(400)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Text too long (max 5000 chars)"}).encode())
                return

            # Run async synthesis
            audio = asyncio.run(synthesize(text, voice, rate, pitch))

            self.send_response(200)
            self.send_header('Content-Type', 'audio/mpeg')
            self.send_header('Content-Length', str(len(audio)))
            self.send_header('Cache-Control', 'public, max-age=86400')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(audio)

        except Exception as e:
            self.send_response(500)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({"error": "TTS failed", "detail": str(e)}).encode())
