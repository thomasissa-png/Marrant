import json
A='/tmp/claude-0/s/014903813742/scratchpad/arch3/'
def P(rep,f,de,c,y,z,v,role,cl=None):
    w=.5956/z; x=round(min(1,max(0,(c-w/2)/(1-w))),3); o={'source':A+f+'-net.mp4'}
    if cl: o['clarte']=cl
    return [rep,de,x,y,z,v,role,o]
def N(*a): return P(a[0],'bright',*a[1:],1.1)
def Y1(*a): return P(a[0],'ym1',*a[1:],1.15)
def Y2(*a): return P(a[0],'ym2',*a[1:],1.2)
def M(*a): return P(a[0],'marathon',*a[1:])
def T(*a): return P(a[0],'nettoyage',*a[1:],1.1)
def D0(*a): return P(a[0],'din0',*a[1:],1.3)
def D2(*a): return P(a[0],'din2',*a[1:],1.35)
D={
'note':("The Bright Young Newcomer, Calvin, 1958, archive.org/details/BrightYo1958",[
 N(0,140.9,.55,.6,1.15,1,"il est à son bureau"),N('noter',379.5,.6,.2,1.05,.8,"la manager"),N("c'est",383.5,.42,.2,1.25,.9,"lui, l'air de rien"),
 N('du',309.8,.5,.4,1.5,1,"il s'y met"),N('trois',143.2,.56,.45,1.9,1,"il écrit"),N('le',315.2,.87,.1,1.3,1,"elle arrive, la feuille à la main"),
 N('sur',362.8,.68,.3,1,1,"elle se penche sur son bureau"),N('silence+0.15',370.4,.45,.15,1.3,.4,"il lève les yeux"),N('chute',248.1,.68,.15,1.1,.7,"la chute : elle, sévère"),
 N('bruit',250.1,.42,.15,1.05,.45,"lui, de travers"),N('ça',235.8,.6,.2,1,1,"tous les deux"),N("l'arroseur",380.1,.62,.15,1.15,.7,"elle, satisfaite"),
 N('je#2',145.4,.55,.45,1.4,1,"lui, la note"),N("j'ai",371.7,.45,.15,1.35,.8,"douze"),N('fin',373.0,.45,.1,1.7,.5,"il encaisse")]),
'vaisselle':("Young Man's Fancy, Jam Handy, 1952, archive.org/details/YoungMan1952 et YoungMan1952_2",[
 Y2(0,15.9,.8,.4,1.15,1,"le bavard et lui, sur le canapé"),Y2('un',10.4,.83,.3,1.7,1,"le bavard"),Y2('sa',16.5,.83,.3,1.5,1,"le bavard explique avec les mains"),
 Y2('depuis',14.0,.22,.25,1.8,.8,"lui, le nez dans son papier"),Y2('pour',8.5,.22,.25,1.8,1,"il lève la tête"),Y1('bon',139.1,.45,.2,1.05,.9,"il annonce la vaisselle"),
 Y1('je#3',4.02,.33,.5,1,.5,"la porte de la cuisine"),Y1('je#4',128.1,.85,.15,1.4,.8,"il souffle"),Y1('je#5',152.6,.68,.03,1.35,.9,"il se retourne"),
 Y1('silence+0.15',138.25,.43,.15,1.35,.4,"il voit"),Y1('chute',32.2,.5,.15,1.1,.6,"la chute : le bavard est là"),Y1('bruit',107.0,.6,.4,1.15,.6,"le bavard range la vaisselle"),
 Y1('ça',113.6,.62,.35,1,1,"eux deux, à la vaisselle"),Y2('fausse',57.4,.42,.3,1.15,.8,"côte à côte"),Y1('maintenant',30.9,.5,.15,1.05,1,"il explique"),
 Y1('et',117.3,.52,.2,1.7,1,"il essuie"),Y1('fin',129.2,.85,.1,1.6,.5,"lui, résigné")]),
'course':("United News, 1946 (marathon de Boston, gouvernement américain) et Heritage of Splendor, 1963",[
 M(0,5.3,.5,.5,1,1,"le départ"),M('mon',11.9,.6,.5,1,1,"le peloton de dos"),M('derrière',19.4,.32,.4,1.3,1,"lui, seul"),M('un',23.5,.6,.4,1.25,1,"la foule"),
 M('allez',20.9,.5,.35,1.4,.9,"lui, il tient"),M('pendant',31.4,.4,.6,1.4,1,"ça dure"),M('à',38.1,.5,.4,1,1,"l'arrivée"),M('retourne',14.8,.45,.4,1.1,1,"il se retourne"),
 M('silence+0.15',22.0,.36,.3,1.7,.4,"lui"),T('chute',19.5,.55,.2,1.25,.8,"la chute : il ramasse"),T('bruit',23.2,.6,.1,1.1,.6,"son visage, fatigué"),
 M('ça',6.2,.55,.5,1.3,1,"la course"),T('quiproquo',22.0,.65,.1,1.15,.5,"la foule"),M('moi#2',20.5,.35,.35,1.5,.9,"lui"),T('lui',26.2,.45,.6,1.1,1,"le camion attend"),T('fin',24.6,.5,.1,1.15,.5,"il ramasse encore")]),
'wifi':("Dinner Party, Simmel-Meservey, 1945, archive.org/details/DinnerPa1945",[
 D0(0,14.6,.66,.03,1.3,1,"la voisine a mis la table"),D0("m'invite",25.3,.24,.2,1.2,.9,"la voisine"),D2('ça',118.8,.78,.2,1.4,1,"lui, tout sourire"),D2('sur',120.2,.8,.12,1.7,1,"il regarde ailleurs"),
 D0('elle',23.9,.24,.2,1.25,.9,"elle ne sait rien"),D0('elle#2',28.1,.24,.15,1.35,1,"adorable"),D2('elle#3',40.2,.5,.5,1,1,"elle ressert"),D2('fois',55.8,.55,.2,1.15,1,"il mange"),
 D2('arrive',153.0,.55,.6,1.05,1,"le gâteau"),D2('silence+0.15',149.5,.4,.2,1.25,.4,"elle le regarde"),D2('chute',147.4,.53,.08,1.8,.7,"la chute : elle parle"),
 D2('bruit',52.3,.57,.15,1.25,.45,"lui, figé"),D2('ça#2',122.6,.5,.4,1.1,1,"toute la table"),D2('sousentendu',298.8,.43,.2,1.15,.7,"la serviette sur la bouche"),
 D2('depuis',281.2,.52,.2,1.25,.7,"il baisse les yeux"),D2('fin',287.4,.52,.1,1.6,.5,"il ne regarde plus rien")])}
p='fiches/decoupages-s02.json'; d=json.load(open(p))
for k,(o,pl) in D.items(): d[k]=dict(source=pl[0][7]['source'],origine=o,plans=pl)
json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
