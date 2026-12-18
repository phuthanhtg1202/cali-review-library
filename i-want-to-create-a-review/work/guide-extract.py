import pymupdf as pdf,glob,sys
from pathlib import Path
files={int(next(c for c in Path(f).name if c.isdigit())):f for f in glob.glob('D:/PEA/Textbook/Fam/*.pdf')}
def page(b,p):
 d=pdf.open(files[b]);return d[p+{1:0,2:0,3:0,4:-1,5:-1,6:0}[b]]
def grid(b,pages,cols,w,n,top=0,bottom=1,left=0,right=1):
 out=pdf.open();h=round(w*1.32*(bottom-top)/(right-left));o=out.new_page(width=w*cols,height=h*((len(pages)+cols-1)//cols));d=pdf.open(files[b])
 for i,p in enumerate(pages):
  x=w*(i%cols);y=h*(i//cols);f=p+{1:0,2:0,3:0,4:-1,5:-1,6:0}[b]
  r=d[f].rect;o.show_pdf_page(pdf.Rect(x,y,x+w,y+h),d,f,clip=pdf.Rect(r.width*left,r.height*top,r.width*right,r.height*bottom))
 o.get_pixmap().save('g'+str(b)+n+'.png')
if __name__=='__main__':
 for b in [1,2,4,5,6]:grid(b,list(range(8,14 if b<=4 else 16)),3 if b<=4 else 4,260,'x')
 grid(3,[5],1,830,'x')

