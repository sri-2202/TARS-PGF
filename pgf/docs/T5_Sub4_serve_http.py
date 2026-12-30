from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import os
pgf=Path(os.environ["PGF_ROOT"]).resolve()
mode=os.environ["PGF_TEST_MODE"]
out=Path(os.environ["PGF_TEST_OUT"]).resolve()
script=pgf/"docs"/f"T5_Sub4_test-{mode}.js"
harness=(pgf/"index.html").read_text().replace("</head>", "<style>::-webkit-scrollbar{width:0;height:0}</style></head>").replace("</body>", '<script src="test-runner.js"></script></body>')
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(pgf),**kwargs)
 def do_GET(self):
  path=self.path.split("?")[0]
  if path in ("/test-runner.html","/test-runner.js"):
   html=path.endswith(".html")
   content=harness.encode() if html else script.read_bytes()
   self.send_response(200);self.send_header("Content-Type","text/html; charset=utf-8" if html else "application/javascript; charset=utf-8");self.send_header("Content-Length",str(len(content)));self.send_header("Cache-Control","no-store");self.end_headers();self.wfile.write(content)
  else: super().do_GET()
server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
(out/"http-port").write_text(str(server.server_port))
server.serve_forever()
