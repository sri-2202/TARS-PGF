import qt,slicer,os,json,base64,threading
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
base=Path(os.path.abspath('work-t5-sub3')); out=Path(os.path.abspath('delivery-t5-sub3')); pgf=base/'pgf'
w=slicer.qSlicerWebWidget();w.webView().setFixedSize(320,568);w.resize(320,601);w.show()
chunks={}
def title_changed(title):
 title=str(title)
 if title.startswith('SHOT|'):
  name=title.split('|',1)[1]
  def grab():
   saved=w.webView().grab().save(str(out/(name+'.png')))
   print('SCREEN',name,saved,flush=True)
  qt.QTimer.singleShot(180,grab)
 elif title.startswith('SIZE|'):
  _,width,height=title.split('|');w.webView().setFixedSize(int(width),int(height));w.resize(int(width),int(height)+33)
 elif title.startswith('CASE|'): print(title,flush=True)
 elif title.startswith('DATA|'):
  _,i,data=title.split('|',2);chunks[int(i)]=data
 elif title.startswith(('DONE|','FAIL|')):
  status,body=title.split('|',1);total=int(body)
  assert len(chunks)==total,(len(chunks),total)
  result=json.loads(base64.b64decode(''.join(chunks[i] for i in range(total))).decode())
  (base/'test-result.json').write_text(json.dumps({'status':status,'result':result},indent=2,ensure_ascii=False))
  print(status,'cases:',len(result.get('cases',[])),'assertions:',result.get('assertions'),flush=True)
  qt.QTimer.singleShot(250,lambda:slicer.app.exit(0 if status=='DONE' else 1))
w.webView().connect('titleChanged(QString)',title_changed)
url='http://127.0.0.1:'+(base/'http-port').read_text()+'/test-admin.html'
print('OPEN',url,flush=True)
w.setUrl(url)
qt.QTimer.singleShot(300000,lambda:slicer.app.exit(1))
