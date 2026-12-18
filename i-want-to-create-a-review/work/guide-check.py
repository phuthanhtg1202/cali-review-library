exec(open('guide-extract.py').read().split("if __name__")[0].replace("4:-1","4:0"))
for b in [1,2,4]:
 p=[8+i*8 for i in range(15)]
 grid(b,[j+4 for j in p],3,345,'r',.08,.445)
 grid(b,[j+2 for j in p],3,340,'s',.255 if b<4 else .605,.47 if b<4 else .83)
for b in [5,6]:
 grid(b,[8+i*10+3 for i in range(12)],3,340,'t',.29,.5)
 grid(b,[8+i*10+5 for i in range(12)],3,345,'v',.07,.245)
 grid(b,[8+i*10+2 for i in range(12)],3,340,'g',.35,.565)
