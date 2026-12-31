// Laboratorios de termodinámica. Los cálculos van separados del dibujo, en modelo, para que check.mjs
// los contraste con las soluciones exactas (ver src/laboratorios/comprobar-F07.mjs).
const R=8.314
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}
// Puntos de una curva entre a y b.
const puntos=(a,b,f,n=80)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n).map(x=>[x,f(x)])

// ---------- Procesos de un gas ideal ----------
const procesos={
  nombres:['isobárico','isotérmico','adiabático'],
  // Un mol que pasa de (V1, T1) a V2. Volúmenes en litros, presiones en kPa y energías en julios.
  calcular(tipo,V1,T1,V2,g){
    const x=V2/V1,cv=R/(g-1),k=[0,1,g][tipo],p1=R*T1/V1,p2=p1*x**-k,T2=p2*V2/R
    const dU=cv*(T2-T1),W=tipo===1?R*T1*Math.log(x):tipo===0?p1*(V2-V1):-dU
    return {p1,p2,T2,dU,W,Q:dU+W,dS:cv*Math.log(T2/T1)+R*Math.log(x),p:v=>p1*(v/V1)**-k}
  }
}
laboratorio('procesos',{
  titulo:'Tres maneras de cambiar de volumen',
  texto:'Un mol de gas ideal parte de 20 litros y 300 K. Elige el proceso y el volumen final. La curva oscura es el camino, y el área que queda debajo es el trabajo.',
  fichas:['F07.05','F07.06','F07.09'],
  probar:['Expande hasta 40 L de las tres maneras. ¿En cuál se hace más trabajo?','Comprime sin intercambio de calor hasta 5 L. ¿Qué temperatura alcanza?','¿En qué proceso no cambia la entropía?'],
  modelo:procesos,
  montar(host){
    simple(host,{tipo:['Proceso: 1 isobárico, 2 isotérmico, 3 adiabático',1,3,1,2,''],V:['Volumen final',5,60,1,40,'L'],g:['Índice adiabático: 1,40 diatómico, 1,67 monoatómico',1.4,1.67,.27,1.4,'']},v=>{
      const s=procesos.calcular(v.tipo-1,20,300,v.V,v.g),todo=[0,1,2].map(t=>procesos.calcular(t,20,300,v.V,v.g)),techo=Math.min(1200,Math.max(...todo.map(x=>x.p2),s.p1)*1.15)
      const colores=['var(--c3)','var(--c1)','var(--c2)']
      return grafica({x:[0,60],y:[0,techo],ejeX:'volumen (L)',ejeY:'presión (kPa)',titulo:'Proceso '+procesos.nombres[v.tipo-1]+' de un mol de gas ideal',series:[...todo.map((x,i)=>({f:q=>{const y=q>=4?x.p(q):NaN;return y<=techo?y:NaN},nombre:procesos.nombres[i],raya:true,color:colores[i]})),{puntos:v.V===20?[]:puntos(20,v.V,s.p).filter(q=>q[1]<=techo),color:'var(--tinta)',nombre:'camino elegido'}],marcas:[{x:20,y:s.p1},{x:v.V,y:Math.min(s.p2,techo),color:'var(--c2)'}]})+
        datos([['Temperatura final',cifra(s.T2)+' K'],['Presión final',cifra(s.p2)+' kPa'],['Trabajo que hace el gas',cifra(s.W)+' J'],['Calor que entra',cifra(Math.abs(s.Q)<1e-6?0:s.Q)+' J'],['Cambio de energía interna',cifra(Math.abs(s.dU)<1e-6?0:s.dU)+' J'],['Cambio de entropía',cifra(Math.abs(s.dS)<1e-9?0:s.dS)+' J/K']])
    })
  }
})

// ---------- Hielo en agua ----------
const calorimetro={
  ca:4186,ch:2090,L:334e3,
  // Masas en kg y temperaturas en °C. El recipiente está aislado y no absorbe calor.
  mezclar(ma,ta,mh,th){
    const {ca,ch,L}=this,cede=ma*ca*ta,calienta=-mh*ch*th
    // El agua no basta para llevar el hielo a cero: una parte se congela, o todo queda bajo cero.
    if(cede<calienta){const falta=calienta-cede;if(falta<ma*L)return {t:0,hielo:mh+falta/L};return {t:-(falta-ma*L)/((ma+mh)*ch),hielo:ma+mh}}
    const sobra=cede-calienta
    return sobra<mh*L?{t:0,hielo:mh-sobra/L}:{t:(sobra-mh*L)/((ma+mh)*ca),hielo:0}
  }
}
laboratorio('calorimetro',{
  titulo:'¿Se derrite todo el hielo?',
  texto:'Se echa hielo en 300 gramos de agua dentro de un vaso aislado. La gráfica da la temperatura final según la cantidad de hielo.',
  fichas:['F07.03'],
  probar:['¿Cuánto hielo a $-10$ °C hace falta para dejar a cero el agua a 25 °C?','A partir de esa cantidad, ¿de qué sirve echar más?','Con mucho hielo muy frío y agua a pocos grados, ¿puede haber más hielo al final que al principio?'],
  modelo:calorimetro,
  montar(host){
    simple(host,{ta:['Temperatura del agua',1,90,1,25,'°C'],mh:['Hielo',0,500,5,60,'g'],th:['Temperatura del hielo',-40,0,1,-10,'°C']},v=>{
      const s=calorimetro.mezclar(.3,v.ta,v.mh/1000,v.th)
      return grafica({x:[0,500],y:[0,Math.max(10,v.ta)],ejeX:'hielo (g)',ejeY:'temperatura final (°C)',titulo:'Temperatura final según la masa de hielo',series:[{f:m=>calorimetro.mezclar(.3,v.ta,m/1000,v.th).t}],marcas:[{x:v.mh,y:s.t,color:'var(--c2)'}]})+
        datos([['Temperatura final',cifra(s.t)+' °C'],['Hielo al final',cifra(1000*s.hielo)+' g'],['Agua líquida al final',cifra(300+v.mh-1000*s.hielo)+' g'],['Resultado',s.hielo===0?'se derrite todo':1000*s.hielo>v.mh+1e-9?'se congela parte del agua':'queda hielo']])
    })
  }
})

// ---------- Una pared con aislante ----------
const pared={
  // Resistencias por metro cuadrado (m²·K/W) de cada capa, de dentro afuera, y temperatura en cada frontera.
  capas(aisl,ladrillo,ti,te){
    const R=[.13,.015/.16,aisl/100/.042,ladrillo/100/.84,.04],total=R.reduce((a,b)=>a+b),q=(ti-te)/total
    const T=[ti];R.forEach(x=>T.push(T.at(-1)-q*x))
    return {R,total,q,T}
  }
}
laboratorio('pared',{
  titulo:'Por dónde se escapa el calor',
  texto:'Una pared tiene yeso por dentro, lana de vidrio en el centro y hormigón por fuera. La gráfica muestra la temperatura en cada punto. Donde cae más deprisa es donde más se aísla.',
  fichas:['F07.04'],
  probar:['Quita el aislante. ¿Cuánto aumentan las pérdidas?','Añade un centímetro de lana, y luego otro. ¿Ahorra lo mismo el segundo que el primero?','Duplica el hormigón. ¿Se nota?'],
  modelo:pared,
  montar(host){
    simple(host,{a:['Lana de vidrio',0,20,1,6,'cm'],l:['Hormigón',5,40,1,20,'cm'],te:['Temperatura exterior',-15,40,1,0,'°C'],A:['Superficie',5,100,5,20,'m²']},v=>{
      const s=pared.capas(v.a,v.l,20,v.te),x=[0,2,3.5,3.5+v.a,3.5+v.a+v.l,5.5+v.a+v.l],fin=x[5],lo=Math.min(v.te,20)-3,hi=Math.max(v.te,20)+3
      const pts=s.T.map((T,i)=>[x[i],T]),raya=i=>({puntos:[[x[i],lo],[x[i],hi]],color:'var(--gris)',raya:true})
      return grafica({x:[0,fin],y:[lo,hi],ejeX:'distancia desde el interior (cm)',ejeY:'temperatura (°C)',titulo:'Temperatura a través de la pared',series:[{puntos:pts,color:'var(--c2)'},raya(1),raya(2),raya(3),raya(4)]})+
        datos([[s.q<0?'Calor que entra':'Calor que se pierde',cifra(Math.abs(s.q*v.A))+' W'],['Transmitancia',cifra(1/s.total)+' W/(m²·K)'],['Superficie interior',cifra(s.T[1])+' °C'],['Parte que aísla la lana',cifra(100*s.R[2]/s.total)+' %'],['Energía en un día',cifra(Math.abs(s.q*v.A)*.024)+' kWh']])
    })
  }
})

// ---------- Motores ----------
const motores={
  // Ciclo de Carnot de un mol, con expansión isotérmica de razón x. Volumen inicial de 10 L.
  carnot(tc,tf,x,g=1.4){
    const V1=10,V2=V1*x,k=(tc/tf)**(1/(g-1)),V3=V2*k,V4=V1*k,Qc=R*tc*Math.log(x),Qf=R*tf*Math.log(x)
    return {V:[V1,V2,V3,V4],Qc,Qf,W:Qc-Qf,eta:1-tf/tc,g}
  },
  otto:(r,g=1.4)=>1-r**(1-g),
  maxima:(tc,tf)=>1-Math.sqrt(tf/tc)
}
laboratorio('carnot',{
  titulo:'El ciclo de Carnot',
  texto:'Un mol de gas diatómico recorre las cuatro etapas. El área encerrada es el trabajo de cada vuelta.',
  fichas:['F07.07','F07.08'],
  probar:['¿Qué mejora más el rendimiento: subir 50 K el foco caliente o bajar 50 K el frío?','Aumenta la expansión. ¿Cambia el rendimiento? ¿Y el trabajo?','Junta las dos temperaturas. ¿Qué le ocurre al área?'],
  modelo:motores,
  montar(host){
    simple(host,{tc:['Foco caliente',350,900,10,500,'K'],tf:['Foco frío',200,340,10,300,'K'],x:['Expansión a temperatura constante',1.2,3,.1,2,'veces']},v=>{
      const s=motores.carnot(v.tc,v.tf,v.x),[a,b,c,d]=s.V,p=(T,q)=>R*T/q
      return grafica({x:[0,c*1.05],y:[0,p(v.tc,a)*1.08],ejeX:'volumen (L)',ejeY:'presión (kPa)',titulo:'Ciclo de Carnot',series:[{puntos:puntos(a,b,q=>p(v.tc,q)),color:'var(--c2)',nombre:'entra calor'},{puntos:puntos(b,c,q=>p(v.tc,b)*(b/q)**s.g),color:'var(--gris)',nombre:'sin calor'},{puntos:puntos(d,c,q=>p(v.tf,q)),color:'var(--c1)',nombre:'sale calor'},{puntos:puntos(a,d,q=>p(v.tc,a)*(a/q)**s.g),color:'var(--gris)'}],marcas:[[a,v.tc],[b,v.tc],[c,v.tf],[d,v.tf]].map(([q,T])=>({x:q,y:p(T,q)}))})+
        datos([['Rendimiento',cifra(100*s.eta)+' %'],['Calor que entra',cifra(s.Qc)+' J'],['Calor que sale',cifra(s.Qf)+' J'],['Trabajo por vuelta',cifra(s.W)+' J'],['Rendimiento a máxima potencia',cifra(100*motores.maxima(v.tc,v.tf))+' %']])
    })
  }
})

// ---------- Gas de Van der Waals ----------
const real={
  gases:[['nitrógeno',.137,38.7e-6],['dióxido de carbono',.364,42.7e-6],['agua',.5537,30.5e-6]],
  critico:(a,b)=>({T:8*a/(27*R*b),p:a/(27*b*b),V:3*b}),
  // Ecuación reducida: p, v y T medidos en unidades de sus valores críticos.
  p:(v,T)=>8*T/(3*v-1)-3/(v*v),
  // Volúmenes con presión reducida P: raíces de 3P·v³ − (P+8T)v² + 9v − 3 = 0, por bisección.
  raices(P,T){
    const f=v=>3*P*v**3-(P+8*T)*v*v+9*v-3,l=[];let a=.3334,fa=f(a)
    for(let i=1;i<=6000;i++){const b=.3334*(3000)**(i/6000),fb=f(b);if(fa*fb<0){let x=a,y=b;for(let k=0;k<60;k++){const m=(x+y)/2;if(f(x)*f(m)<=0)y=m;else x=m}l.push((x+y)/2)}a=b;fa=fb}
    return l
  },
  // Presión de equilibrio con la regla de las áreas iguales de Maxwell, para T reducida menor que 1.
  maxwell(T){
    if(T>=1)return null
    let lo=0,hi=1
    // Los extremos de la curva acotan la presión buscada.
    for(let v=.4,q=[];v<30;v*=1.002){q.push(this.p(v,T));const n=q.length;if(n>2){if(q[n-2]<q[n-3]&&q[n-2]<q[n-1])lo=Math.max(1e-6,q[n-2]);if(q[n-2]>q[n-3]&&q[n-2]>q[n-1])hi=q[n-2]}}
    const area=P=>{const r=this.raices(P,T),[a,b]=[r[0],r.at(-1)];return 8*T/3*Math.log((3*b-1)/(3*a-1))+3/b-3/a-P*(b-a)}
    for(let i=0;i<50;i++){const m=(lo+hi)/2;if(area(m)>0)lo=m;else hi=m}
    const P=(lo+hi)/2,r=this.raices(P,T)
    return {P,liquido:r[0],vapor:r.at(-1)}
  }
}
laboratorio('real',{
  titulo:'Cuando un gas se hace líquido',
  texto:'Isoterma de un gas de Van der Waals. Por debajo de la temperatura crítica, la recta horizontal sustituye a la ese: a esa presión conviven el líquido y el vapor.',
  fichas:['F07.11'],
  probar:['Sube la temperatura hasta la crítica. ¿Qué le ocurre a la diferencia entre líquido y vapor?','Compara los tres gases a su temperatura crítica. ¿En qué se parecen?','¿Se puede licuar el nitrógeno a 293 K?'],
  modelo:real,
  montar(host){
    simple(host,{gas:['Gas: 1 nitrógeno, 2 dióxido de carbono, 3 agua',1,3,1,2,''],t:['Temperatura, en % de la crítica',85,150,1,92,'%']},v=>{
      const [n,a,b]=real.gases[v.gas-1],c=real.critico(a,b),T=v.t/100,m=real.maxwell(T),L=c.V*1000,M=c.p/1e6,ym=2.5*M
      const curva=t=>q=>{const w=q/L;if(w<.36)return NaN;const y=real.p(w,t)*M;return y>=0&&y<=ym?y:NaN}
      return grafica({x:[0,6*L],y:[0,ym],ejeX:'volumen molar (L/mol)',ejeY:'presión (MPa)',titulo:'Isoterma de Van der Waals del '+n,series:[{f:curva(1),nombre:'temperatura crítica',raya:true,color:'var(--gris)'},{f:curva(T),nombre:'temperatura elegida',color:'var(--c1)'},...(m?[{puntos:[[m.liquido*L,m.P*M],[Math.min(6,m.vapor)*L,m.P*M]],nombre:'líquido y vapor',color:'var(--c2)'}]:[])],marcas:[{x:L,y:M}]})+
        datos([['Gas',n],['Temperatura',cifra(T*c.T)+' K'],['Temperatura crítica',cifra(c.T)+' K'],['Presión crítica',cifra(M)+' MPa'],['Se licúa a',m?cifra(m.P*M)+' MPa':'no se licúa'],['Volumen, vapor entre líquido',m?cifra(m.vapor/m.liquido)+' veces':'—']])
    })
  }
})
