// Humo rojo digital del fondo. Si el equipo no tiene WebGL queda un fondo rojo fijo.
window.Humo = (() => {
  const cv = document.getElementById('humo'), g = cv && cv.getContext('webgl', { antialias: false, alpha: false });
  if (!g) { if (cv) cv.classList.add('fijo'); return { color() {} }; }
  const F = `precision highp float;uniform vec2 R;uniform float T,S;uniform vec3 A,B,C;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float f(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){vec2 q=gl_FragCoord.xy;float fila=floor(q.y/9.);
if(h(vec2(fila,floor(T*3.)))>.965)q.x+=26.*(h(vec2(fila,T))-.5);
vec2 u=(q-.5*R)/R.y;u.y-=S;
vec2 w=vec2(f(u*1.7+vec2(0.,-T*.16)),f(u*1.7+vec2(5.2,1.3-T*.11)));
float d=f(u*2.1+2.6*w+vec2(T*.05,-T*.2));
float ra=pow(1.-abs(2.*f(u*3.2+3.*w)-1.),7.);
float lado=smoothstep(.12,.95,abs(u.x)*(R.y/R.x)*2.2);
float v=smoothstep(.42,.95,d+.22*lado)*(.45+.8*lado);
v=floor(v*9.+h(q)*.8)/9.;
vec3 c=mix(C,A*.42,v);c=mix(c,A*.8,smoothstep(.5,1.,v));
c+=B*ra*v*.4;c*=.9+.1*step(.5,fract(gl_FragCoord.y/3.));
gl_FragColor=vec4(c,1.);}`;
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, p = g.createProgram();
  g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, F)); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) { cv.classList.add('fijo'); return { color() {} }; }
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(p, 'p'), 2, g.FLOAT, false, 0, 0);
  const U = k => g.getUniformLocation(p, k), rgb = x => { const n = parseInt(x.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches; let antes = -99, listo = false;
  function medir() { const z = Math.min(.5, 620 / innerWidth); cv.width = innerWidth * z; cv.height = innerHeight * z; g.viewport(0, 0, cv.width, cv.height); g.uniform2f(U('R'), cv.width, cv.height); if (listo) pintar(performance.now()); }
  function pintar(t) { g.uniform1f(U('T'), t / 1000 + 20); g.uniform1f(U('S'), scrollY / innerHeight * .35); g.drawArrays(g.TRIANGLES, 0, 3); }
  function paso(t) { requestAnimationFrame(paso); if (t - antes < 62 || !listo) return; antes = t; pintar(t); }
  addEventListener('resize', medir); medir(); if (!quieto) requestAnimationFrame(paso);
  return { color(C) { g.uniform3fv(U('A'), rgb(C.acento)); g.uniform3fv(U('B'), rgb(C.fuerte)); g.uniform3fv(U('C'), rgb(C.fondo)); listo = true; pintar(performance.now()); } };
})();
