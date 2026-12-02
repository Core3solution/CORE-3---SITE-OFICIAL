"""Servidor de teste local: serve a pasta, aplica os cabeçalhos do netlify.toml (NETLIFY_TOML=caminho) e aceita POST
simulando o Netlify Forms. Uso via medir: SERVER=scripts/servidor-teste.py. POST_STATUS=500 simula falha.
Grava cada POST em posts.log ao lado deste arquivo (ignorado pelo git)."""
import sys, os, http.server, functools, urllib.parse, json
port, root = int(sys.argv[1]), sys.argv[2]
LOG = os.path.join(os.environ.get('TEMP', os.path.dirname(os.path.abspath(__file__))), 'core3-posts.log')
STATUS = int(os.environ.get('POST_STATUS', '200'))
import tomllib
TOML = os.environ.get('NETLIFY_TOML')
RULES = tomllib.load(open(TOML, 'rb'))['headers'] if TOML else []
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):

        for r in RULES:
            pat = r['for'].replace('*', '')
            if self.path.startswith(pat):
                for k, v in r['values'].items(): self.send_header(k, v)
        super().end_headers()
    def do_POST(self):
        n = int(self.headers.get('Content-Length', 0)); body = self.rfile.read(n).decode('utf-8')
        rec = {'path': self.path, 'ctype': self.headers.get('Content-Type'), 'status': STATUS, 'fields': dict(urllib.parse.parse_qsl(body, keep_blank_values=True))}
        with open(LOG, 'a', encoding='utf-8') as f: f.write(json.dumps(rec, ensure_ascii=False) + '\n')
        print('POST', self.path, '->', STATUS, flush=True)
        self.send_response(STATUS); self.send_header('Content-Type', 'text/plain'); self.end_headers(); self.wfile.write(b'ok' if STATUS < 400 else b'erro')
http.server.ThreadingHTTPServer(('', port), functools.partial(H, directory=root)).serve_forever()
