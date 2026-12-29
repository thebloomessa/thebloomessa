// Colour textures are sampled in display space, with a matching HTML poster behind the scene.
export const surfaceVertex = `
varying vec2 st;
void main(){
 st=uv;
 gl_Position=vec4(position.xy,0.,1.);
}`;
export const surfaceFragment = `
uniform sampler2D sceneTex, printTex;
uniform float t, progress,waterLine,birth,aperture;
uniform vec2 size, imageSize, pointer;
uniform vec3 touch;
uniform vec4 cards[3];
varying vec2 st;

float wave(vec2 p){
 return sin(p.y*235.+sin(23.*p.x+2.*t)+t*.69)*.34+
        sin(p.y*117.+p.x*12.+sin(p.x*31.+t*.7)+t)*.31+
        sin(p.y*472.-p.x*32.-t*1.26)*.13+
        sin(p.y*61.+t*.63+p.x*8.)*.22;
}
float ring(vec2 delta,float phase){
 float r=length(delta*vec2(1.,4.6));
 return pow(.5+.5*cos(46.*r-phase),6.)*smoothstep(.0,.48,r)*(1.-smoothstep(.68,1.56,r));
}
// The initial water occupies the same full-screen mesh as the final ocean.
// Resolve the radial wave in foreshortened surface coordinates.
vec3 firstLight(vec2 uv){
 vec2 r=(st-vec2(.5,.34))*vec2(size.x/size.y,3.6);
 float age=max(0.,birth-1.03);
 float noise=wave(st)*.012;
 float radius=length(r)+noise*.22;
 float front=radius-.49*sqrt(age);
 float envelope=exp(-abs(front)*22.)*smoothstep(0.,.08,age)*(1.-smoothstep(.4,1.4,age));
 float slope=cos(121.*front+noise*19.)*envelope;
 bool phone=imageSize.y>imageSize.x;
 vec2 stars=phone?vec2(.035+.23*st.x,.93-.42*(1.-st.y)):vec2(.06+.38*st.x,.92-.25*(1.-st.y));
 vec3 sky=texture2D(sceneTex,stars).rgb;
 vec3 ink=vec3(.004,.014,.04)+sky*.44;
 float horizon=1.-smoothstep(.32,.51,st.y);
 float glow=exp(-radius*3.1);
 vec2 water=vec2((phone?.5:.72)+(st.x-.5)*.62,st.y*.72);
 water+=normalize(r+vec2(.00001))*.03*slope+noise*.45;
 vec3 pool=texture2D(sceneTex,water).rgb;
 float rays=.18+.42*smoothstep(.65,1.18,birth);
 ink+=pool*vec3(.36,.59,.81)*rays*horizon;
 ink+=glow*vec3(.06,.16,.29);
 ink+=horizon*envelope*(vec3(.76,.88,.96)*pow(max(0.,slope),3.)+vec3(.64,.4,.14)*.54);
 ink+=smoothstep(0.,.09,age)*exp(-age*2.)*exp(-radius*7.)*vec3(.98,.7,.32);
 return ink;
}

void main(){
 if(birth>=0. && birth<3.75){gl_FragColor=vec4(firstLight(st),1.);return;}
 float zoom=smoothstep(.0,.85,progress);
 vec2 uv=st;
 float crop=size.x/size.y*imageSize.y/imageSize.x;
 vec2 visible=min(vec2(1.),vec2(crop,1./crop));
 bool portrait=imageSize.y>imageSize.x;
 vec2 origin=portrait?vec2(.5,1.):vec2(size.x <= 1020. ? .71 : .62,.5);
 uv=(uv-origin)*visible+origin;
 if(aperture>0.){
  float ch=min(size.y*.32,min(size.x*.57,365.))*1.24*12./7.;
  vec2 card=vec2(ch*7./12.,ch);
  vec2 opening=min(size,mix(size*1.16,card,aperture));
  vec2 scale=opening/imageSize;
  vec2 mapped=size/(imageSize*max(scale.x,scale.y));
  vec2 margin=mapped*opening/size*.5;
  vec2 focus=mix((.5-origin)*visible+origin,portrait?vec2(.5,.594):vec2(.771,.5),aperture);
  uv=clamp(focus,margin,1.-margin)+(st-.5)*mapped;
 }
 // Lower the eye towards the horizon as the cards appear.
 vec2 target=vec2(.53,.245);
 uv=mix(uv,(uv-target)*.77+target,zoom);
 uv+=pointer*vec2(.002,.001)*sin(uv*3.14159);
 float sea=1.-smoothstep(.36,.405,uv.y);
 float swell=sea>0. ? wave(uv):0.;
 vec2 q=st*size;
 float vertical=1.-smoothstep(.1,.42,abs(uv.x-(portrait?.5:.72)));
 float glint=0.;
 vec3 reflection=vec3(0.);
 if(progress>.03 && st.y<.45){
   for(int i=0;i<3;i++){
    vec4 c=cards[i];
    vec2 local=(q-vec2(c.x,size.y*waterLine))/c.z;
    float strength=smoothstep(.055,.26,progress);
    float rings=ring(local+vec2(0.,.013*swell),t*2.3-float(i))*strength;
    glint+=rings*(.29-.18*zoom)+strength*.1*exp(-dot(local,local)*3.);
    uv.y+=rings*.003;
    vec2 r=vec2(q.x-c.x,2.*size.y*waterLine-q.y-c.y);
    r.x+=swell*c.z*.086;
    r.y+=swell*c.z*.15;
    float a=radians(c.w);
    vec2 m=mat2(cos(a),sin(a),-sin(a),cos(a))*r/(c.z*vec2(1.,1.714))+.5;
    if(local.y<0. && min(m.x,m.y)>0. && max(m.x,m.y)<1.){
       reflection+=texture2D(printTex,m).rgb*vec3(.59,.69,.74)*.45*smoothstep(-1.1,0.,local.y)*strength;
    }
   }
 }
 vec2 d=(st-touch.xy)*vec2(size.x/size.y,1.9);
 float pulse=ring(d*3.,touch.z*9.)*max(0.,1.-touch.z*.5)*sea;
 uv+=vec2(swell*.0015,swell*.0035)*sea*(.55+vertical*.45)+pulse*.002;
 vec3 col=texture2D(sceneTex,uv).rgb;
 col+=sea*max(0.,swell)*vertical*vec3(.033,.055,.087)*(1.+zoom);
 col+=vec3(.03,.05,.066)*sin(uv.x*10.+t*.1+uv.y*5.)*.41*smoothstep(.34,.45,uv.y)*(1.-smoothstep(.46,.63,uv.y));
 col=mix(col,col*mix(.55,.24,smoothstep(.54,.80,st.y))+vec3(.008,.03,.08),zoom);
 col+=glint*vec3(1.,.81,.51)+reflection+vec3(.36,.58,.78)*pulse*.38;
 gl_FragColor=vec4(col,1.);
}`;
export const cardVertex = `
varying vec2 st;
varying vec3 norm;
varying float altitude;
uniform float water;
void main(){
 st=position.xy+.5;
 norm=normal;
 vec4 pos=modelMatrix*vec4(position,1.);
 altitude=pos.y-water;
 gl_Position=projectionMatrix*viewMatrix*pos;
}`;
export const cardFragment = `
varying vec2 st;
varying vec3 norm;
varying float altitude;
uniform float t, alpha, hover, rise;
uniform sampler2D printTex;
void main(){
 vec2 coord=st;
 float submerged=1.-smoothstep(-4.,3.,altitude+sin(25.*st.x+t*2.)*2.);
 float wave=sin(st.y*203.+t*2.7+sin(st.x*10.+t)*1.7)+sin(st.y*114.-t*1.4+st.x*6.);
 coord.x+=submerged*wave*.016;
 vec3 gold=vec3(1.,.83,.51);
 vec3 ink=texture2D(printTex,coord).rgb;
 float rim=1.-smoothstep(.005,.012,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
 rim=max(rim,smoothstep(.02,.63,1.-norm.z));
 float foil=pow(max(0.,cos((st.x+st.y*.62)*4.6-t*.85)),11.);
 vec3 dry=mix(ink*(1.+foil*.32+hover*.21),gold*(.67+.42*foil),rim);
 // Travelling beads catch a narrow highlight on the way out of the water.
 vec2 drop=vec2(st.x*10.,st.y*3.+t*.44+sin(floor(st.x*10.)*89.));
 float bead=1.-smoothstep(.014,.059,length(fract(drop)-.5));
 dry+=bead*(1.-rise)*.46;
 vec3 wet=vec3(.02,.13,.26)+ink*.52+gold*rim*.83+vec3(.027,.058,.086)*wave;
 gl_FragColor=vec4(mix(dry,wet,submerged),alpha*mix(1.,.46,submerged));
}`;
