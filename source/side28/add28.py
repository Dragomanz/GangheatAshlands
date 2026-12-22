#!/usr/bin/env python3
"""Put the side28 scripts into a built page, just before </body>. Running it again replaces them.
   python3 add28.py ../../index.html [out.html]"""
import re,sys,os
here=os.path.dirname(os.path.abspath(__file__))
src=sys.argv[1];out=sys.argv[2] if len(sys.argv)>2 else src
h=open(src,encoding='utf-8',newline='').read()
A,B='<!-- side28 -->','<!-- /side28 -->'
h=re.sub(re.escape(A)+r'.*?'+re.escape(B)+r'\n?','',h,flags=re.S)
js=''.join('<script>\n'+open(os.path.join(here,f),encoding='utf-8').read().strip()+'\n</script>\n' for f in ('side28.js','prison28.js','muster28.js','road28.js','free28.js','casino28.js'))
i=h.rindex('</body>');h=h[:i]+A+'\n'+js+B+'\n'+h[i:]
open(out,'w',encoding='utf-8',newline='').write(h);print('wrote',out,len(h))
