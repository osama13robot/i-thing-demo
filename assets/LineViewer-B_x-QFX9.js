import{a as e,i as t,n,r,t as i}from"./react-three-fiber.esm-D1fNckzg.js";import{a,n as o,s,t as c,u as l}from"./index-DXOc8jAW.js";import{$n as u,Dt as d,En as f,Ft as p,H as m,Ja as ee,Ji as h,T as g,Xa as _,Xn as v,Ya as y,aa as b,er as te,nn as ne,rn as x,so as re,un as S,za as C}from"./three.core-B5kaPST2.js";var w=parseInt(`182`.replace(/\D+/g,``)),T=w>=125?`uv1`:`uv2`,E=new g,D=new y,O=class extends ne{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new p([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new p([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new x(t,6,1);return this.setAttribute(`instanceStart`,new S(n,3,0)),this.setAttribute(`instanceEnd`,new S(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new x(n,t*2,1);return this.setAttribute(`instanceColorStart`,new S(r,t,0)),this.setAttribute(`instanceColorEnd`,new S(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new re(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new g);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),E.setFromBufferAttribute(t),this.boundingBox.union(E))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new b),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)D.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(D)),D.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(D));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},k=class extends O{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},A=class extends h{constructor(e){super({type:`LineMaterial`,uniforms:C.clone(C.merge([t.common,t.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ee(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${w>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},j=new _,M=new y,ie=new y,N=new _,P=new _,F=new _,I=new y,L=new u,R=new f,z=new y,B=new g,V=new b,H=new _,U,W;function G(e,t,n){return H.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),H.multiplyScalar(1/H.w),H.x=W/n.width,H.y=W/n.height,H.applyMatrix4(e.projectionMatrixInverse),H.multiplyScalar(1/H.w),Math.abs(Math.max(H.x,H.y))}function ae(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){R.start.fromBufferAttribute(i,r),R.end.fromBufferAttribute(a,r),R.applyMatrix4(n);let o=new y,s=new y;U.distanceSqToSegment(R.start,R.end,s,o),s.distanceTo(o)<W*.5&&t.push({point:s,pointOnLine:o,distance:U.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[T]:null})}}function oe(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;U.at(1,F),F.w=1,F.applyMatrix4(t.matrixWorldInverse),F.applyMatrix4(r),F.multiplyScalar(1/F.w),F.x*=i.x/2,F.y*=i.y/2,F.z=0,I.copy(F),L.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(N.fromBufferAttribute(s,t),P.fromBufferAttribute(c,t),N.w=1,P.w=1,N.applyMatrix4(L),P.applyMatrix4(L),N.z>u&&P.z>u)continue;if(N.z>u){let e=N.z-P.z,t=(N.z-u)/e;N.lerp(P,t)}else if(P.z>u){let e=P.z-N.z,t=(P.z-u)/e;P.lerp(N,t)}N.applyMatrix4(r),P.applyMatrix4(r),N.multiplyScalar(1/N.w),P.multiplyScalar(1/P.w),N.x*=i.x/2,N.y*=i.y/2,P.x*=i.x/2,P.y*=i.y/2,R.start.copy(N),R.start.z=0,R.end.copy(P),R.end.z=0;let o=R.closestPointToPointParameter(I,!0);R.at(o,z);let l=v.lerp(N.z,P.z,o),d=l>=-1&&l<=1,f=I.distanceTo(z)<W*.5;if(d&&f){R.start.fromBufferAttribute(s,t),R.end.fromBufferAttribute(c,t),R.start.applyMatrix4(a),R.end.applyMatrix4(a);let r=new y,i=new y;U.distanceSqToSegment(R.start,R.end,i,r),n.push({point:i,pointOnLine:r,distance:U.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[T]:null})}}}var K=class extends te{constructor(e=new O,t=new A({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)M.fromBufferAttribute(t,e),ie.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+M.distanceTo(ie);let i=new x(r,2,1);return e.setAttribute(`instanceDistanceStart`,new S(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new S(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;U=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;W=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),V.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?W*.5:G(r,Math.max(r.near,V.distanceToPoint(U.origin)),s.resolution),V.radius+=c,U.intersectsSphere(V)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),B.copy(o.boundingBox).applyMatrix4(a);let l;l=n?W*.5:G(r,Math.max(r.near,B.distanceToPoint(U.origin)),s.resolution),B.expandByScalar(l),U.intersectsBox(B)!==!1&&(n?ae(this,t):oe(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(j),this.material.uniforms.resolution.value.set(j.z,j.w))}},se=class extends K{constructor(e=new k,t=new A({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},q=l(s()),ce=q.forwardRef(function({points:t,color:n=0xffffff,vertexColors:i,linewidth:a,lineWidth:o,segments:s,dashed:c,...l},u){var d;let f=r(e=>e.size),p=q.useMemo(()=>s?new K:new se,[s]),[h]=q.useState(()=>new A),g=(i==null||(d=i[0])==null?void 0:d.length)===4?4:3,v=q.useMemo(()=>{let e=s?new O:new k,r=t.map(e=>{let t=Array.isArray(e);return e instanceof y||e instanceof _?[e.x,e.y,e.z]:e instanceof ee?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(e.setPositions(r.flat()),i){n=0xffffff;let t=i.map(e=>e instanceof m?e.toArray():e);e.setColors(t.flat(),g)}return e},[t,s,i,g]);return q.useLayoutEffect(()=>{p.computeLineDistances()},[t,p]),q.useLayoutEffect(()=>{c?h.defines.USE_DASH=``:delete h.defines.USE_DASH,h.needsUpdate=!0},[c,h]),q.useEffect(()=>()=>{v.dispose(),h.dispose()},[v]),q.createElement(`primitive`,e({object:p,ref:u},l),q.createElement(`primitive`,{object:v,attach:`geometry`}),q.createElement(`primitive`,e({object:h,attach:`material`,color:n,vertexColors:!!i,resolution:[f.width,f.height],linewidth:a??o??1,dashed:c,transparent:g===4},l)))}),J=q.forwardRef(({threshold:t=15,geometry:n,...r},i)=>{let a=q.useRef(null);q.useImperativeHandle(i,()=>a.current,[]);let o=q.useMemo(()=>[0,0,0,1,0,0],[]),s=q.useRef(null),c=q.useRef(null);return q.useLayoutEffect(()=>{let e=a.current.parent,r=n??e?.geometry;if(!r||s.current===r&&c.current===t)return;s.current=r,c.current=t;let i=new d(r,t).attributes.position.array;a.current.geometry.setPositions(i),a.current.geometry.attributes.instanceStart.needsUpdate=!0,a.current.geometry.attributes.instanceEnd.needsUpdate=!0,a.current.computeLineDistances()}),q.createElement(ce,e({segments:!0,points:o,ref:a,raycast:()=>null},r))}),Y=o(),le=600,X=v.degToRad(50),Z=.6,ue=1.4,Q=1.25,de=`#ff8a1f`,fe=e=>e.reduce((e,t)=>{let n=e[e.length-1];return n?.[0].equipmentType===t.equipmentType?n.push(t):e.push([t]),e},[]),$=(e,t,n,r=0)=>e?[t,r,n]:[n,r,t];function pe({wide:e,stageCount:t,spacing:n,anchors:i,onLayout:a}){let o=r(e=>e.camera),{width:s,height:c}=r(e=>e.size);return(0,q.useLayoutEffect)(()=>{let r=e?t*n:4.6,l=e?4.6:t*n*Math.sin(X)+1.3,u=e?.6:.45;o.position.set(0,20*Math.sin(X),20*Math.cos(X)+u),o.lookAt(0,0,u),o.zoom=Math.min(s/r,c/l),o.updateProjectionMatrix(),o.updateMatrixWorld(),a(Object.fromEntries(i.map(({id:e,point:t})=>{let n=new y(...t).project(o);return[e,{x:(n.x+1)/2*s,y:(1-n.y)/2*c}]})))},[o,s,c,e,t,n,i,a]),null}function me({shape:e,lit:t}){if(e===`box`)return(0,Y.jsxs)(`mesh`,{position:[0,.4,0],children:[(0,Y.jsx)(`boxGeometry`,{args:[1.1,.8,.9]}),(0,Y.jsx)(`meshStandardMaterial`,{color:t?de:`#8b919c`}),(0,Y.jsx)(J,{color:`#4a4f59`})]});let n=[-.23,.23];return(0,Y.jsx)(`group`,{position:[0,.46,0],children:n.flatMap(e=>n.flatMap(r=>n.map(n=>(0,Y.jsxs)(`mesh`,{position:[e,r,n],children:[(0,Y.jsx)(`boxGeometry`,{args:[.42,.42,.42]}),(0,Y.jsx)(`meshStandardMaterial`,{color:t?de:`#3f7fd6`}),(0,Y.jsx)(J,{color:`#17406f`})]},`${e}${r}${n}`))))})}function he({from:e,to:t}){let n=n=>Math.abs(t[n]-e[n])+.3;return(0,Y.jsxs)(`mesh`,{position:[(e[0]+t[0])/2,.04,(e[2]+t[2])/2],children:[(0,Y.jsx)(`boxGeometry`,{args:[n(0),.08,n(2)]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#c3c8d1`})]})}function ge({stops:e,onReach:t}){let r=(0,q.useRef)(null),i=(0,q.useRef)(0),a=(0,q.useRef)(0);return n((n,o)=>{let s=1.7000000000000002,c=s*(e.length-1)+Z+ue;i.current=(i.current+Math.min(o,.1))%c;let l=Math.min(Math.floor(i.current/s),e.length-1),u=e[l+1]??e[l],d=v.smoothstep(i.current-l*s,Z,s);r.current?.position.set(v.lerp(e[l][0],u[0],d),Q,v.lerp(e[l][2],u[2],d)),a.current!==l+1&&(a.current=l+1,t(l+1))}),(0,Y.jsxs)(`mesh`,{ref:r,position:e[0],children:[(0,Y.jsx)(`boxGeometry`,{args:[.55,.07,.4]}),(0,Y.jsx)(`meshStandardMaterial`,{color:`#b98a52`}),(0,Y.jsx)(J,{color:`#5c3d18`})]})}function _e({shape:e,stages:t,path:n,lit:i,runKey:a,onReach:o,onLayout:s}){let c=r(e=>e.size.width>=le),l=c?3:3.1,u=e=>(e-(t.length-1)/2)*l,d=(e,t)=>(e-(t-1)/2)*(c?2.3:2),f=(e,n)=>$(c,u(e),d(n,t[e].length)),p=n.map(e=>$(c,u(e),d(0,t[e].length),Q)),m=(0,q.useMemo)(()=>t.flatMap((e,n)=>e.map((r,i)=>{let a=(n-(t.length-1)/2)*l,o=(i-(e.length-1)/2)*(c?2.3:2),[s,,u]=$(c,a,o);return{id:r.id,point:[s,0,u+.62]}})),[t,c,l]);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(pe,{wide:c,stageCount:t.length,spacing:l,anchors:m,onLayout:s}),t.slice(1).map((e,t)=>(0,Y.jsx)(he,{from:$(c,u(t),0),to:$(c,u(t+1),0)},t)),t.map((t,n)=>(0,Y.jsxs)(`group`,{children:[t.length>1&&(0,Y.jsx)(he,{from:f(n,0),to:f(n,t.length-1)}),t.map((t,r)=>(0,Y.jsx)(`group`,{position:f(n,r),children:(0,Y.jsx)(me,{shape:e,lit:i.has(t.id)})},t.id))]},t[0].id)),p.length>0&&(0,Y.jsx)(ge,{stops:p,onReach:o},`${a}-${c}`)]})}function ve({configuration:e,part:t,bottleneckId:n}){let r=(0,q.useMemo)(()=>fe(c(e)),[e]),o=`${e.id}-${t?.id}`,[s,l]=(0,q.useState)({}),[u,d]=(0,q.useState)({runKey:o,count:0}),f=(t?.operationIds??[]).map(e=>a.operations.find(t=>t.id===e)?.stationType).map(e=>r.findIndex(t=>t[0].equipmentType===e)).filter(e=>e>=0),p=u.runKey===o?u.count:0,m=new Set(f.slice(0,p).flatMap(e=>r[e].map(e=>e.id)));return(0,Y.jsxs)(`div`,{className:`line-view`,children:[(0,Y.jsxs)(i,{orthographic:!0,camera:{position:[0,15,13]},dpr:[1,2],children:[(0,Y.jsx)(`ambientLight`,{intensity:1.2}),(0,Y.jsx)(`directionalLight`,{position:[3,6,4],intensity:1.8}),(0,Y.jsx)(_e,{shape:e.stationShape,stages:r,path:f,lit:m,runKey:o,onReach:e=>d({runKey:o,count:e}),onLayout:l})]}),r.flat().map(e=>{let t=s[e.id];return t&&(0,Y.jsxs)(`div`,{className:m.has(e.id)?`station-label station-label-lit`:`station-label`,style:{left:t.x,top:t.y},children:[e.id===n&&(0,Y.jsx)(`em`,{className:`bottleneck`,children:`Bottleneck`}),(0,Y.jsx)(`strong`,{children:e.name}),(0,Y.jsx)(`span`,{children:e.equipmentType}),(0,Y.jsxs)(`span`,{children:[e.capacityPerDay,` units/day · illustrative`]})]},e.id)})]})}export{ve as default};