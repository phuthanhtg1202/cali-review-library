exec(open('guide-extract.py').read().split("if __name__")[0].replace("4:-1","4:0"))
for b in (1,2,4,5,6):
 p=[8+i*(8 if b<=4 else 10) for i in range(15 if b<=4 else 12)]
 if b<4:
  for k in [0,1,2]:
   grid(b,[j+delta for j in p[k*5:k*5+5] for delta in (0,2)],2,495,str(k),.04,.36)
 if b==4:
  for k in range(3):
   grid(b,[j+delta for j in p[k*5:k*5+5] for delta in (0,2)],2,490,str(k),.05,.4)
 if b>4:
  for k in [0,1]:
   grid(b,[j+1 for j in p[k*6:k*6+6]],2,560,str(k),.03,.44)
  grid(b,[j for j in p],3,395,'a',.055,.235)
  grid(b,[j+7 for j in p],3,385,'z',.47,.775)
  grid(b,[j+6 for j in p],3,390,'w',.045,.355)

