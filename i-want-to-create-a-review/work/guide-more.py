exec(open('guide-check.py').read().split('for b in')[0])
for b in [5,6]:
 for k in range(2):
  grid(b,[8+i*10 for i in range(6*k,6*k+6)],2,390,'p'+str(k),.63,.97)
 grid(b,[8+i*10+1 for i in range(12)],3,375,'m',.60,.89)
 grid(b,[8+i*10+4 for i in range(12)],3,345,'r',.10,.31)
