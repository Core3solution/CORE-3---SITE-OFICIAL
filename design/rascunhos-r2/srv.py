"""Servidor estático para o disparador paralelo (par.mjs): igual ao http.server, mas com fila de 256 conexões.
Com 7 Chromes ao mesmo tempo e cache desligado, a fila padrão (5) recusava pedidos (ERR_CONNECTION_REFUSED falsos).
Uso: python srv.py <porta> <pasta>"""
import sys, http.server, functools
class S(http.server.ThreadingHTTPServer): request_queue_size = 256
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
S(('', int(sys.argv[1])), functools.partial(H, directory=sys.argv[2])).serve_forever()
