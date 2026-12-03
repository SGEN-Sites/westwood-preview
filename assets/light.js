/* The sun on the painted walls. The picture underneath is already lit; on a real graphics card and a mouse,
the same wall is lit again from its heights and its paint, and the pointer moves the sun. Draws only when something moved. */
(function () {
var d = document, W = window, RAD = Math.PI / 180;
var VS = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS = '#version 300 es\nprecision highp float;uniform sampler2D H,P;uniform vec2 R,S,L;uniform vec4 C,N,V;uniform float G;out vec4 o;' +
'float hl(vec2 p,float l){return textureLod(H,p/S,l).r*64.;}' +
'vec2 gr(vec2 p,float k,float l){return vec2(hl(p+vec2(k,0.),l)-hl(p-vec2(k,0.),l),hl(p+vec2(0.,k),l)-hl(p-vec2(0.,k),l))/(2.*k);}' +
'float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}' +
'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}' +
'float win(vec2 p){float X=p.x-N.x+(p.y-N.y)*V.z,Y=p.y-N.y,cw=N.z/V.x,rh=N.w/V.y,s=12.;float fx=abs(fract(X/cw)-.5)*cw-(.5-.0275*(cw>rh?rh/cw:1.))*cw,fy=abs(fract(Y/rh)-.5)*rh-.4725*rh;' +
'float a=smoothstep(s,-s,fx)*smoothstep(s,-s,fy)*smoothstep(-s,s,X)*smoothstep(-s,s,N.z-X)*smoothstep(-s,s,Y)*smoothstep(-s,s,N.w-Y);return V.w+(1.-V.w)*a;}' +
'vec3 lin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}vec3 srg(vec3 c){c=max(c,0.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}' +
'void main(){vec2 u=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R,p=C.xy+u*C.zw;float h=hl(p,0.);vec3 al=lin(texture(P,p/S).rgb);' +
'vec2 gf=(gr(p,1.3,0.)*2.+gr(p+vec2(.8),1.3,0.)+gr(p-vec2(.8),1.3,0.))*.25,gw=gr(p,9.,2.6);vec2 g=mix(gw,gf,smoothstep(.07,.17,length(gw)));' +
'float wl=1.-smoothstep(.2,1.6,h);float t0=vn(p*.34),tx=vn((p+vec2(1.6,0.))*.34),ty=vn((p+vec2(0.,1.6))*.34);g+=vec2(tx-t0,ty-t0)*(.05+.10*wl);' +
'vec3 n=normalize(vec3(-g,1.)),l=vec3(-cos(L.x)*cos(L.y),-sin(L.x)*cos(L.y),sin(L.y));float nd=clamp(clamp(dot(n,l),0.,1.)/l.z,0.,2.6);' +
'float te=tan(L.y),oc=-1e3,da=0.,k=1.2;vec2 dr=vec2(-cos(L.x),-sin(L.x));for(int i=0;i<40;i++){float s=hl(p+dr*k,clamp(log2(k*.06),0.,3.))-k*te;if(s>oc){oc=s;da=k;}k+=1.2+.05*k;if(k*te>G)break;}' +
'float sf=.6+da*.035,lt=1.-smoothstep(-sf,sf,oc-h);' +
'float a1=(hl(p+vec2(7.,0.),2.8)+hl(p-vec2(7.,0.),2.8)+hl(p+vec2(0.,7.),2.8)+hl(p-vec2(0.,7.),2.8))*.25,a2=(hl(p+vec2(22.,0.),4.2)+hl(p-vec2(22.,0.),4.2)+hl(p+vec2(0.,22.),4.2)+hl(p-vec2(0.,22.),4.2))*.25;' +
'float ao=clamp(1.-clamp((a1-h)/14.,0.,1.)*.55-clamp((a2-h)/40.,0.,1.)*.35,.25,1.),gb=win(p);' +
'vec3 sun=vec3(1.,.84,.6),E=vec3(.93,.74,.80)*.66*ao+sun*1.025*(nd*lt*gb);vec3 c=al*E;' +
'vec3 hv=normalize(l+vec3(0.,0.,1.));c+=sun*(pow(clamp(dot(n,hv),0.,1.),42.)*lt*gb*.16*(1.-wl));' +
'c=c*(1.+c/2.6)/(1.+c)*1.3;vec2 q=p/vec2(S.x,S.y>1000.?2160.:S.y)-.5;c*=1.-.2*dot(q,q);c=srg(c);c+=(hs(gl_FragCoord.xy+.5)-.5)*.022;o=vec4(c,1.);}';
function bmp(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { return createImageBitmap(b, { colorSpaceConversion: 'none' }); }); }
function start(el) {
var img = el.querySelector('img'), src = img && (img.currentSrc || img.src), base = src && src.replace(/-\d+\.webp.*$/, ''); if (!base || base === src) return;
var home = el.classList.contains('hr__w'), S = home ? [1920, 1080] : [1920, 800], az0 = home ? 30 : 32, el0 = home ? 23 : 24, N = home ? [-330, -240, 3388, 2560] : [-345.6, -160, 2572.8, 1200], V = home ? [7, 6, 0.3, 0.13] : [5, 3, 0.34, 0.17];
var cv = d.createElement('canvas'); cv.className = 'wh__gl'; cv.setAttribute('aria-hidden', 'true');
var gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, failIfMajorPerformanceCaveat: true }); if (!gl) return;
var inf = gl.getExtension('WEBGL_debug_renderer_info'); if (inf && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(inf.UNMASKED_RENDERER_WEBGL)) && !/glforce/.test(location.hash)) return;
Promise.all([bmp(base + '-h.webp'), bmp(base + '-p.webp')]).then(function (b) {
var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (/glforce/.test(location.hash)) console.warn(gl.getProgramInfoLog(pr)); return; }
gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
var U = {}; ['H', 'P', 'R', 'S', 'L', 'C', 'N', 'V', 'G'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
b.forEach(function (im, i) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (im.close) im.close(); });
gl.uniform1i(U.H, 0); gl.uniform1i(U.P, 1); gl.uniform2fv(U.S, S); gl.uniform4fv(U.V, V); gl.uniform1f(U.G, 50);
var q = 0.8, seen = true, run = false, dead = false, T = [0, 0, 0], P = [0, 0, 0], cw = 0, ch = 0, host = el.closest('section') || el;
(img.closest('picture') || img).after(cv);
function size() { var r = cv.getBoundingClientRect(); cw = cv.offsetWidth; ch = cv.offsetHeight; if (!cw || !r.width) return false; var k = Math.min(1, 1760 / (cw * (W.devicePixelRatio || 1) * q)) * (W.devicePixelRatio || 1) * q, w = Math.round(cw * k), h = Math.round(ch * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return true; }
function draw() {
if (dead || !cw) return; var s = Math.max(cw / S[0], ch / S[1]), vw = cw / s, vh = ch / s;
gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.R, cv.width, cv.height); gl.uniform4f(U.C, S[0] - vw, S[1] - vh, vw, vh);
gl.uniform2f(U.L, (az0 + P[0] * 21 + P[1] * 4) * RAD, Math.max(14, el0 - P[1] * 7.5 + P[0] * 2 - P[2] * 8) * RAD); gl.uniform4f(U.N, N[0] + P[0] * 90, N[1] + P[1] * 54 + P[2] * 80, N[2], N[3]); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function step() { var m = 0, i; for (i = 0; i < 3; i++) { P[i] += (T[i] - P[i]) * 0.075; m = Math.max(m, Math.abs(T[i] - P[i])); } draw(); if (m > 0.003 && seen && !dead) W.requestAnimationFrame(step); else run = false; }
function wake() { if (!run && seen && !dead) { run = true; W.requestAnimationFrame(step); } }
if (!size()) { cv.remove(); return; }
var px = new Uint8Array(4), time = function () { draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); var t = W.performance.now(); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return W.performance.now() - t; };
if (!/glforce/.test(location.hash)) { if (time() > 13) { q = 0.55; size(); if (time() > 15) { cv.remove(); dead = true; return; } } } else draw();
var on = function () { if (!cv.classList.contains('on')) cv.classList.add('on'); };
host.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; var r = host.getBoundingClientRect(); T[0] = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)); T[1] = Math.max(-1, Math.min(1, (e.clientY - r.top) / Math.min(r.height, W.innerHeight) * 2 - 1)); on(); wake(); }, { passive: true });
host.addEventListener('pointerleave', function () { T[0] = T[1] = 0; wake(); });
W.addEventListener('scroll', function () { if (!seen || !cv.classList.contains('on')) return; T[2] = Math.max(0, Math.min(1, -host.getBoundingClientRect().top / host.offsetHeight)); wake(); }, { passive: true });
if (W.ResizeObserver) new ResizeObserver(function () { if (dead) return; if ((img.currentSrc || img.src).indexOf(base) !== 0) { dead = true; cv.remove(); return; } size(); draw(); }).observe(cv);
if (W.IntersectionObserver) new IntersectionObserver(function (x) { seen = x[x.length - 1].isIntersecting; if (seen) wake(); }).observe(host);
cv.addEventListener('webglcontextlost', function () { dead = true; cv.remove(); });
}).catch(function () { cv.remove(); });
}
[].forEach.call(d.querySelectorAll('[data-gl]'), start);
})();