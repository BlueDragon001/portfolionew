'use client'; // Required for client-side rendering in Next.js 13+

import { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function BackgroundSHDR() {
  const mountRef = useRef<HTMLDivElement>(null);
  

  useEffect(() => {
    //Data for scroll speed *Start*
    


    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    const mountNode = mountRef.current;
    if (mountNode) {
      mountNode.appendChild(renderer.domElement);
    }

    // Shader material
  //   const material = new THREE.ShaderMaterial({
  //     uniforms: {
  //       iTime: { value: 0.0 },
  //       // NEXT.JS FIX: Check if window exists, otherwise use dummy values
  //       u_resolution: {
  //         value: new THREE.Vector2(
  //           typeof window !== 'undefined' ? window.innerWidth : 1,
  //           typeof window !== 'undefined' ? window.innerHeight : 1
  //         )
  //       },
  //     },
  //     vertexShader: `
  //   void main() {
  //     // If you want a full screen shader on a PlaneGeometry(2,2), this is fine.
  //     // If you want it on a 3D object, use: 
  //     // gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  //     gl_Position = vec4(position, 1.0);
  //   }
  // `,
  //     fragmentShader: `
  //   precision mediump float;
    
  //   // GLSL FIX: These must be declared here to be used below
  //   uniform float iTime;
  //   uniform vec2 u_resolution;

  //   vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0);}
    
  //   float noise(vec2 v){
  //     const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  //     vec2 i = floor(v + dot(v, C.yy) );
  //     vec2 x0 = v - i + dot(i, C.xx);
  //     vec2 i1 = step(x0.yx, x0.xy);
  //     vec4 x12 = x0.xyxy + C.xxzz;
  //     x12.xy -= i1;
  //     i = mod(i, 289.0);
  //     vec3 p = permute( permute(i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
  //     vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  //     m = m*m ; m = m*m ;
  //     vec3 x = 2.0 * fract(p * C.www) - 1.0;
  //     vec3 h = abs(x) - 0.5;
  //     vec3 ox = floor(x + 0.5);
  //     vec3 a0 = x - ox;
  //     m *= 1.792843 - 0.853734 * ( a0*a0 + h*h );
  //     vec3 g;
  //     g.x  = a0.x * x0.x + h.x * x0.y;
  //     g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  //     return 130.0 * dot(m, g);
  //   }

  //   float fbm(vec2 st) {
  //     float value = 0.0;
  //     float amplitude = 0.5;
  //     for (int i = 0; i < 5; i++) {
  //         value += amplitude * noise(st * iTime );
  //         st *= 2.0;
  //         amplitude *= 0.5;
  //     }
  //     return value;
  //   }

  //   void main() {
  //     // Ensure resolution isn't zero to avoid division by zero
  //     vec2 res = u_resolution;
  //     if (res.x == 0.0) res.x = 1.0;
  //     if (res.y == 0.0) res.y = 1.0;
      
  //     vec2 uv = gl_FragCoord.xy / res.xy;
  //     uv *= 3.0;

  //     float n = fbm(uv * 0.1);

  //     vec3 col = vec3(0.0);
  //     col = mix(col, vec3(0.0, 1.0, 1.0), smoothstep(0.2, 0.5, n));
  //     col = mix(col, vec3(1.0, 0.0, 1.0), smoothstep(0.4, 0.7, n));
  //     col = mix(col, vec3(0.0, 0.0, 1.0), smoothstep(0.6, 0.9, n));

  //     gl_FragColor = vec4(col, 1.0);
  //   }
  // `,
  //   });


//** Do Not fucking delete it, Something bad will Happen */
  //   const material2 = new THREE.ShaderMaterial({
  //     uniforms: {
  //       iTime: { value: 0.0 },

  //       u_resolution: {
  //         value: new THREE.Vector2(
  //           typeof window !== 'undefined' ? window.innerWidth : 1,
  //           typeof window !== 'undefined' ? window.innerHeight : 1
  //         )
  //       },
  //     },
  //     vertexShader: `
  //   void main() {
  
  //     // gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  //       gl_Position = vec4(position, 1.0);
  //   }
  // `,
  //     fragmentShader: `
  //   precision mediump float;
    
    
  //   uniform float iTime;
  //   uniform vec2 u_resolution;
  //     float change(float phaseDiff){
  //           return sqrt(sin(iTime + phaseDiff)*sin(iTime + phaseDiff));
  //         }

  //       vec3 palette(float d)
  //       {
        
  //           return mix(vec3(0.2 ,0.7  ,0.9) ,vec3(1.,0.,1.), d);

  //       }
        
        
  //       vec2 rotate(vec2 p,float a){
  //         float c = cos(a);
  //           float s = sin(a);
  //           return p*mat2(c,s,-s,c);
  //       }

  //   float map(vec3 p){
  //       for( int i = 0; i<8; ++i){
  //           float t = iTime*0.2;
  //           p.xz =rotate(p.xz,t);
  //           p.xy =rotate(p.xy,t*1.89);
  //           p.xz = abs(p.xz);
  //           p.xz-=.5;
  //     }
  //     return dot(sign(p),p)/5.;
  //   }

  //   vec4 rm (vec3 ro, vec3 rd){
  //       float t = 0.;
  //       vec3 col = vec3(0.);
  //       float d;
  //       for(float i =0.; i<64.; i++){
  //       vec3 p = ro + rd*t;
  //           d = map(p)*.5;
  //           if(d<0.02){
  //               break;
  //           }
  //           if(d>100.){
  //             break;
  //           }
  //           //col+=vec3(0.6,0.8,0.8)/(400.*(d));
  //           col+=palette(length(p)*.1)/(400.*(d));
  //           t+=d;
  //       }
  //       return vec4(col,1./(d*100.));
  //   }
  //   void main() {
  //     // Ensure resolution isn't zero to avoid division by zero
  //     vec2 res = u_resolution;

  //     if (res.x == 0.0) res.x = 1.0;
  //     if (res.y == 0.0) res.y = 1.0;
      
  //     //vec2 uv = gl_FragCoord.xy / res.xy;
  //     vec2 uv = (gl_FragCoord.xy - (res.xy * 0.5)) / res.x;
  //     uv *= sqrt(sin(iTime )*sin(iTime)) - 0.01;


  //     vec3 ro = vec3(0.,0.,-50.);
  //     ro.xz = rotate(ro.xz,2. * iTime);
  //     vec3 cf = normalize(-ro);
  //     vec3 cs = normalize(cross(cf,vec3(0.,1.,0.)));
  //     vec3 cu = normalize(cross(cf,cs));
      
  //     vec3 uuv = ro+cf*3. + uv.x*cs + uv.y*cu;
      
  //     vec3 rd = normalize(uuv-ro);
      
  //     vec4 col = rm(ro,rd);

  //     gl_FragColor = col;
  //   }
  // `,
  //   });

    //Shader material Sphere Start

    const material2 = new THREE.ShaderMaterial({
      uniforms: {
        iTime: { value: 0.0 },
        u_resolution: {
          value: new THREE.Vector2(
            typeof window !== 'undefined' ? window.innerWidth : 1,
            typeof window !== 'undefined' ? window.innerHeight : 1
          )
        },
      },
      vertexShader: `
        void main() {
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision lowp float;
        
        uniform float iTime;
        uniform vec2 u_resolution;
        
        float opSmoothUnion(float d1, float d2, float k) {
          float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
          return mix(d2, d1, h) - k * h * (1.0 - h);
        }

        float sdSphere(vec3 p, float s) {
          return length(p) - s;
        }

        float map(vec3 p) {
          float d = 0.9;
          for (int i = 0; i < 5; i++) {
            float fi = float(i);
            float time = iTime * (fract(fi * 412.531 + 0.513) - 0.5) * 2.0;
            d = opSmoothUnion(
              sdSphere(p + sin(time + fi * vec3(52.5126, 64.62744, 632.25)) * vec3(0.9, 1.5, 0.8), 
                       mix(0.5, 1.0, fract(fi * 412.531 + 0.5124))),
              d,
              0.6
            );
          }
          return d;
        }

        vec3 calcNormal(vec3 p) {
          const float h = 0.001;
          const vec2 k = vec2(1, -1);
          return normalize(
            k.xyy * map(p + k.xyy * h) +
            k.yyx * map(p + k.yyx * h) +
            k.yxy * map(p + k.yxy * h) +
            k.xxx * map(p + k.xxx * h)
          );
        }

        void main() {
          vec2 iResolution = u_resolution;
          if (iResolution.x == 0.0) iResolution.x = 1.0;
          if (iResolution.y == 0.0) iResolution.y = 1.0;

          vec2 uv = gl_FragCoord.xy / iResolution.xy;
          vec3 rayOri = vec3((uv - 0.5) * vec2(iResolution.x / iResolution.y, 1.0) * 6.0, 3.0);
          vec3 rayDir = vec3(0.0, 0.0, -1.0);
          
          float depth = 0.0;
          vec3 p;
          
          for(int i = 0; i < 64; i++) {
            p = rayOri + rayDir * depth;
            float dist = map(p);
            depth += dist;
            if (dist < 0.01 || depth > 5.5) {
              break;
            }
          }
          
          if (depth > 5.5) {
            gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
          } else {
            vec3 n = calcNormal(p);
            float b = max(0.0, dot(n, vec3(0.577)));
            vec3 col = (0.5 + 0.5 * cos((b + iTime * 3.0) + vec3(0, 2, 4))) * (0.85 + b * 0.35);
            col *= exp(-depth * 0.4);
            gl_FragColor = vec4(col, 1.0);
          }
        }
      `,
    });

    // Fullscreen quad
    const geometry = new THREE.PlaneGeometry(2, 2);
    const quad = new THREE.Mesh(geometry, material2);
    scene.add(quad);

    // Resize handler
    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      material2.uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    //Data for scroll speed *Start*
   
 
    // Data for scroll speed *End*

    // Animation loop
    let req: number;
    const animate = (time: number = 0) => {
      material2.uniforms.iTime.value = time * 0.001 * 0.5 // Speed influenced by scroll intensity
      renderer.render(scene, camera);
      req = requestAnimationFrame(animate);
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(req);
      
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material2.dispose();
      if (mountNode && renderer.domElement.parentNode === mountNode) {
        mountNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }} />;
}
