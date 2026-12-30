from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import os
base=Path(os.path.abspath('work-t5-sub3')); pgf=base/'pgf'
harness=(pgf/'index.html').read_text().replace('</head>','<style>::-webkit-scrollbar{width:0;height:0}</style></head>').replace('</body>','<script src="test-admin.js"></script></body>')
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(pgf),**kwargs)
 def do_GET(self):
  if self.path.split('?')[0] in ('/test-admin.html','/test-admin.js'):
   html=self.path.startswith('/test-admin.html')
   content=harness.encode() if html else (base/'test-admin.js').read_bytes()
   self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8' if html else 'application/javascript; charset=utf-8');self.send_header('Content-Length',str(len(content)));self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(content)
  else: super().do_GET()
 def log_message(self,fmt,*args): print('HTTP',fmt%args,flush=True)

server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
(base/"http-port").write_text(str(server.server_port))
server.serve_forever()
