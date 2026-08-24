import{$ as e,$r as t,$t as n,Ar as r,At as i,B as a,Bt as o,Cn as s,Cr as c,Ct as l,Dr as u,Dt as d,En as f,Er as p,Et as m,F as h,Fr as g,Ft as _,G as v,Gr as y,Gt as b,H as x,Hr as S,Ht as C,Ir as w,It as T,J as E,Jr as D,Jt as O,K as k,Kr as A,Kt as j,L as M,Lr as ee,Lt as te,M as ne,Mn as re,Mr as ie,Mt as ae,Nn as oe,Nr as N,Nt as se,O as P,On as ce,Ot as le,Pr as F,Pt as ue,Q as de,Qr as fe,R as I,Rt as pe,Sn as L,Sr as me,St as he,T as ge,Tn as _e,Tr as ve,Tt as R,U as ye,Ur as be,Ut as xe,V as Se,Vr as Ce,Vt as we,W as Te,Wr as Ee,Wt as De,Xr as Oe,Xt as ke,Yr as Ae,Yt as je,Z as Me,Zr as Ne,Zt as z,_ as Pe,_n as Fe,_r as Ie,_t as B,ai as Le,an as Re,at as V,bn as H,cn as U,ct as ze,dn as Be,dr as Ve,ei as W,en as He,et as G,fn as Ue,fr as We,ft as Ge,gn as Ke,gr as qe,gt as Je,h as Ye,hn as Xe,hr as Ze,ii as Qe,in as $e,j as et,jr as tt,jt as K,kr as nt,kt as rt,l as it,ln as q,lr as at,mn as ot,mr as st,mt as ct,ni as lt,nn as ut,nt as dt,oi as J,on as Y,ot as ft,pn as pt,pt as mt,q as ht,qr as gt,ri as _t,rn as vt,rt as yt,si as bt,sn as xt,st as X,ti as St,tn as Ct,tt as wt,un as Tt,ur as Et,ut as Dt,v as Ot,vn as kt,vt as At,w as jt,wn as Mt,wr as Nt,wt as Pt,xn as Ft,xt as It,y as Lt,yn as Rt,yt as zt,z as Bt,zr as Vt,zt as Ht}from"./holo-map-CV2QvREP.js";function Ut(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Wt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new R(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new A},probesMax:{value:new A},probesResolution:{value:new A}},points:{diffuse:{value:new R(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new R(16777215)},opacity:{value:1},center:{value:new y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Gt={basic:{uniforms:Qe([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:Qe([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new R(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:Qe([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new R(0)},specular:{value:new R(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:Qe([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new R(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:Qe([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new R(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:Qe([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:Qe([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:Qe([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:Qe([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:Qe([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:Qe([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:Qe([Q.common,Q.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:Qe([Q.lights,Q.fog,{color:{value:new R(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};Gt.physical={uniforms:Qe([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new R(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new R(0)},specularColor:{value:new R(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var Kt={r:0,b:0,g:0},qt=new xt,Jt=new Y;Jt.set(-1,0,0,0,1,0,0,0,1);function Yt(e,t,n,r,i,a){let o=new R(0),s=i===!0?0:1,l,u,d=null,f=0,p=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function g(t){let r=!1,i=h(t);i===null?v(o,s):i&&i.isColor&&(v(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(t,n){let i=h(n);i&&(i.isCubeTexture||i.mapping===306)?(u===void 0&&(u=new U(new B(1,1,1),new ve({name:`BackgroundCubeMaterial`,uniforms:Ne(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jt),u.material.toneMapped=m.getTransfer(i.colorSpace)!==c,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new U(new L(2,2),new ve({name:`BackgroundMaterial`,uniforms:Ne(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=m.getTransfer(i.colorSpace)!==c,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function v(t,r){t.getRGB(Kt,lt(e)),n.buffers.color.setClear(Kt.r,Kt.g,Kt.b,r,a)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,v(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,v(o,s)},render:g,addToRenderList:_,dispose:y}}function Xt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Zt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Qt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(J(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function $t(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ft,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var en=4,tn=[.125,.215,.35,.446,.526,.582],nn=20,rn=256,an=new Rt,on=new R,sn=null,cn=0,ln=0,un=!1,dn=new A,fn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dn}=i;sn=this._renderer.getRenderTarget(),cn=this._renderer.getActiveCubeFace(),ln=this._renderer.getActiveMipmapLevel(),un=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(sn,cn,ln),this._renderer.xr.enabled=un,e.scissorTest=!1,hn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sn=this._renderer.getRenderTarget(),cn=this._renderer.getActiveCubeFace(),ln=this._renderer.getActiveMipmapLevel(),un=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:je,format:re,colorSpace:vt,depthBuffer:!1},r=mn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mn(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pn(r)),this._blurMaterial=_n(r,e,t),this._ggxMaterial=gn(r,e,t)}return r}_compileMaterial(e){let t=new U(new zt,e);this._renderer.compile(t,an)}_sceneToCubeUV(e,t,n,r,i){let a=new H(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(on),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new U(new B,new q({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(on),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;hn(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;hn(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,an)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-en?n-d+en:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,hn(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,an),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,hn(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,an)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&W(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):nn;m>nn&&J(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${nn}`);let h=[],g=0;for(let e=0;e<nn;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];hn(t,3*v*(r>_-en?r-_+en:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,an)}};function pn(e){let t=[],n=[],r=[],i=e,a=e-en+1+tn.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-en?s=tn[o-e+en-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new zt;h.setAttribute(`position`,new At(f,3)),h.setAttribute(`uv`,new At(p,2)),h.setAttribute(`faceIndex`,new At(m,1)),r.push(new U(h,null)),i>en&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function mn(e,t,n){let r=new Ae(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function hn(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function gn(e,t,n){return new ve({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _n(e,t,n){let r=new Float32Array(nn),i=new A(0,1,0);return new ve({name:`SphericalGaussianBlur`,defines:{n:nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vn(){return new ve({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yn(){return new ve({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var xn=class extends Ae{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new i(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new B(5,5,5),i=new ve({name:`CubemapFromEquirect`,uniforms:Ne(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=He),new le(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Sn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new xn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Cn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?g:F)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Tn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function En(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Dn(e,t,n){let r=new WeakMap,i=new gt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new se(h,p,m,u);g.type=De,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new y(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function On(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var kn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function An(e,t,n,r,i,a){let o=new Ae(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new te(t,n):void 0}),s=new Ae(t,n,{type:je,depthBuffer:!1,stencilBuffer:!1}),c=new zt;c.setAttribute(`position`,new xe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new xe([0,2,0,0,2,0],2));let l=new Ve({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new U(c,l),d=new Rt(-1,1,1,-1,0,1),f=null,p=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},m.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=kn[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(u,d),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var jn=new r,Mn=new te(1,1),Nn=new se,Pn=new ae,Fn=new i,In=[],Ln=[],Rn=new Float32Array(16),zn=new Float32Array(9),Bn=new Float32Array(4);function Vn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=In[i];if(a===void 0&&(a=new Float32Array(i),In[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Un(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wn(e,t){let n=Ln[t];n===void 0&&(n=new Int32Array(t),Ln[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2fv(this.addr,t),Un(n,t)}}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hn(n,t))return;e.uniform3fv(this.addr,t),Un(n,t)}}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4fv(this.addr,t),Un(n,t)}}function Yn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;Bn.set(r),e.uniformMatrix2fv(this.addr,!1,Bn),Un(n,r)}}function Xn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;zn.set(r),e.uniformMatrix3fv(this.addr,!1,zn),Un(n,r)}}function Zn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;Rn.set(r),e.uniformMatrix4fv(this.addr,!1,Rn),Un(n,r)}}function Qn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2iv(this.addr,t),Un(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hn(n,t))return;e.uniform3iv(this.addr,t),Un(n,t)}}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4iv(this.addr,t),Un(n,t)}}function nr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2uiv(this.addr,t),Un(n,t)}}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hn(n,t))return;e.uniform3uiv(this.addr,t),Un(n,t)}}function ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4uiv(this.addr,t),Un(n,t)}}function or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Mn.compareFunction=n.isReversedDepthBuffer()?518:515,a=Mn):a=jn,n.setTexture2D(t||a,i)}function sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pn,i)}function cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Fn,i)}function lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nn,i)}function ur(e){switch(e){case 5126:return Gn;case 35664:return Kn;case 35665:return qn;case 35666:return Jn;case 35674:return Yn;case 35675:return Xn;case 35676:return Zn;case 5124:case 35670:return Qn;case 35667:case 35671:return $n;case 35668:case 35672:return er;case 35669:case 35673:return tr;case 5125:return nr;case 36294:return rr;case 36295:return ir;case 36296:return ar;case 35678:case 36198:case 36298:case 36306:case 35682:return or;case 35679:case 36299:case 36307:return sr;case 35680:case 36300:case 36308:case 36293:return cr;case 36289:case 36303:case 36311:case 36292:return lr}}function dr(e,t){e.uniform1fv(this.addr,t)}function fr(e,t){let n=Vn(t,this.size,2);e.uniform2fv(this.addr,n)}function pr(e,t){let n=Vn(t,this.size,3);e.uniform3fv(this.addr,n)}function mr(e,t){let n=Vn(t,this.size,4);e.uniform4fv(this.addr,n)}function hr(e,t){let n=Vn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gr(e,t){let n=Vn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _r(e,t){let n=Vn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vr(e,t){e.uniform1iv(this.addr,t)}function yr(e,t){e.uniform2iv(this.addr,t)}function br(e,t){e.uniform3iv(this.addr,t)}function xr(e,t){e.uniform4iv(this.addr,t)}function Sr(e,t){e.uniform1uiv(this.addr,t)}function Cr(e,t){e.uniform2uiv(this.addr,t)}function wr(e,t){e.uniform3uiv(this.addr,t)}function Tr(e,t){e.uniform4uiv(this.addr,t)}function Er(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Mn:jn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dr(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pn,a[e])}function Or(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Fn,a[e])}function kr(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nn,a[e])}function Ar(e){switch(e){case 5126:return dr;case 35664:return fr;case 35665:return pr;case 35666:return mr;case 35674:return hr;case 35675:return gr;case 35676:return _r;case 5124:case 35670:return vr;case 35667:case 35671:return yr;case 35668:case 35672:return br;case 35669:case 35673:return xr;case 5125:return Sr;case 36294:return Cr;case 36295:return wr;case 36296:return Tr;case 35678:case 36198:case 36298:case 36306:case 35682:return Er;case 35679:case 36299:case 36307:return Dr;case 35680:case 36300:case 36308:case 36293:return Or;case 36289:case 36303:case 36311:case 36292:return kr}}var jr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ur(t.type)}},Mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ar(t.type)}},Nr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pr=/(\w+)(\])?(\[|\.)?/g;function Fr(e,t){e.seq.push(t),e.map[t.id]=t}function Ir(e,t,n){let r=e.name,i=r.length;for(Pr.lastIndex=0;;){let a=Pr.exec(r),o=Pr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fr(n,l===void 0?new jr(s,e,t):new Mr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Nr(s),Fr(n,e)),n=e}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ir(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zr=37297,Br=0;function Vr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hr=new Y;function Ur(e){m._getMatrix(Hr,m.workingColorSpace,e);let t=`mat3( ${Hr.elements.map(e=>e.toFixed(4))} )`;switch(m.getTransfer(e)){case $e:return[t,`LinearTransferOETF`];case c:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vr(e.getShaderSource(t),r)}return i}function Gr(e,t){let n=Ur(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Kr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function qr(e,t){let n=Kr[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jr=new A;function Yr(){return m.getLuminanceCoefficients(Jr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jr.x.toFixed(4)}, ${Jr.y.toFixed(4)}, ${Jr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($r).join(`
`)}function Zr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $r(e){return e!==``}function ei(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ti(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ni=/^[ \t]*#include +<([\w\d./]+)>/gm;function ri(e){return e.replace(ni,ai)}var ii=new Map;function ai(e,t){let n=Z[t];if(n===void 0){let e=ii.get(t);if(e!==void 0)n=Z[e],J(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return ri(n)}var oi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function si(e){return e.replace(oi,ci)}function ci(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function li(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ui={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function di(e){return ui[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fi={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function pi(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:fi[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var mi={302:`ENVMAP_MODE_REFRACTION`};function hi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:mi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var gi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _i(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gi[e.combine]||`ENVMAP_BLENDING_NONE`}function vi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function yi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=di(n),l=pi(n),u=hi(n),d=_i(n),f=vi(n),p=Xr(n),m=Zr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($r).join(`
`),_.length>0&&(_+=`
`)):(g=[li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($r).join(`
`),_=[li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:qr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Gr(`linearToOutputTexel`,n.outputColorSpace),Yr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($r).join(`
`)),o=ri(o),o=ei(o,n),o=ti(o,n),s=ri(s),s=ei(s,n),s=ti(s,n),o=si(o),s=si(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Rr(i,i.VERTEX_SHADER,y),S=Rr(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Wr(i,x,`vertex`),n=Wr(i,S,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Lr(i,h),T=Qr(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,zr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Br++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var bi=0,xi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Si(e),t.set(e,n)),n}},Si=class{constructor(e){this.id=bi++,this.code=e,this.usedTimes=0}};function Ci(e){return e===1030||e===37490||e===36285}function wi(e,t,r,i,a,o){let s=new n,c=new xi,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p=i.precision,h={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function g(e){return l.add(e),e===0?`uv`:`uv${e}`}function _(n,a,s,u,d,_){let v=u.fog,y=d.geometry,b=n.isMeshStandardMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial?u.environment:null,x=n.isMeshStandardMaterial||n.isMeshLambertMaterial&&!n.envMap||n.isMeshPhongMaterial&&!n.envMap,S=t.get(n.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=h[n.type];n.precision!==null&&(p=i.getMaxPrecision(n.precision),p!==n.precision&&J(`WebGLProgram.getParameters:`,n.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,A,j;if(w){let e=Gt[w];O=e.vertexShader,k=e.fragmentShader}else{O=n.vertexShader,k=n.fragmentShader;let e=c.getVertexShaderStage(n),t=c.getFragmentShaderStage(n);c.update(n,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=d.isInstancedMesh===!0,ne=d.isBatchedMesh===!0,re=!!n.map,ie=!!n.matcap,ae=!!S,oe=!!n.aoMap,N=!!n.lightMap,se=!!n.bumpMap&&n.wireframe===!1,P=!!n.normalMap,ce=!!n.displacementMap,le=!!n.emissiveMap,F=!!n.metalnessMap,ue=!!n.roughnessMap,de=n.anisotropy>0,fe=n.clearcoat>0,I=n.dispersion>0,pe=n.iridescence>0,L=n.sheen>0,me=n.transmission>0,he=de&&!!n.anisotropyMap,ge=fe&&!!n.clearcoatMap,_e=fe&&!!n.clearcoatNormalMap,ve=fe&&!!n.clearcoatRoughnessMap,R=pe&&!!n.iridescenceMap,ye=pe&&!!n.iridescenceThicknessMap,be=L&&!!n.sheenColorMap,xe=L&&!!n.sheenRoughnessMap,Se=!!n.specularMap,Ce=!!n.specularColorMap,we=!!n.specularIntensityMap,Te=me&&!!n.transmissionMap,Ee=me&&!!n.thicknessMap,De=!!n.gradientMap,Oe=!!n.alphaMap,ke=n.alphaTest>0,Ae=!!n.alphaHash,je=!!n.extensions,Me=0;n.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne={shaderID:w,shaderType:n.type,shaderName:n.name,vertexShader:O,fragmentShader:k,defines:n.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:n.isRawShaderMaterial===!0,glslVersion:n.glslVersion,precision:p,batching:ne,batchingColor:ne&&d._colorsTexture!==null,instancing:te,instancingColor:te&&d.instanceColor!==null,instancingMorph:te&&d.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:m.workingColorSpace,alphaToCoverage:!!n.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&S.mapping,envMapCubeUVHeight:C,aoMap:oe,lightMap:N,bumpMap:se,normalMap:P,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:P&&n.normalMapType===1,normalMapTangentSpace:P&&n.normalMapType===0,packedNormalMap:P&&n.normalMapType===0&&Ci(n.normalMap.format),metalnessMap:F,roughnessMap:ue,anisotropy:de,anisotropyMap:he,clearcoat:fe,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:I,iridescence:pe,iridescenceMap:R,iridescenceThicknessMap:ye,sheen:L,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:me,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:n.transparent===!1&&n.blending===1&&n.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:n.combine,mapUv:re&&g(n.map.channel),aoMapUv:oe&&g(n.aoMap.channel),lightMapUv:N&&g(n.lightMap.channel),bumpMapUv:se&&g(n.bumpMap.channel),normalMapUv:P&&g(n.normalMap.channel),displacementMapUv:ce&&g(n.displacementMap.channel),emissiveMapUv:le&&g(n.emissiveMap.channel),metalnessMapUv:F&&g(n.metalnessMap.channel),roughnessMapUv:ue&&g(n.roughnessMap.channel),anisotropyMapUv:he&&g(n.anisotropyMap.channel),clearcoatMapUv:ge&&g(n.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(n.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&g(n.clearcoatRoughnessMap.channel),iridescenceMapUv:R&&g(n.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&g(n.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(n.sheenColorMap.channel),sheenRoughnessMapUv:xe&&g(n.sheenRoughnessMap.channel),specularMapUv:Se&&g(n.specularMap.channel),specularColorMapUv:Ce&&g(n.specularColorMap.channel),specularIntensityMapUv:we&&g(n.specularIntensityMap.channel),transmissionMapUv:Te&&g(n.transmissionMap.channel),thicknessMapUv:Ee&&g(n.thicknessMap.channel),alphaMapUv:Oe&&g(n.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(P||de),vertexNormals:!!y.attributes.normal,vertexColors:n.vertexColors,vertexAlphas:n.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!y.attributes.uv&&(re||Oe),fog:!!v,useFog:n.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:n.wireframe===!1&&(n.flatShading===!0||y.attributes.normal===void 0&&P===!1&&(n.isMeshLambertMaterial||n.isMeshPhongMaterial||n.isMeshStandardMaterial||n.isMeshPhysicalMaterial)),sizeAttenuation:n.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:_.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:n.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:re&&n.map.isVideoTexture===!0&&m.getTransfer(n.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&n.emissiveMap.isVideoTexture===!0&&m.getTransfer(n.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:n.premultipliedAlpha,doubleSided:n.side===2,flipSided:n.side===1,useDepthPacking:n.depthPacking>=0,depthPacking:n.depthPacking||0,index0AttributeName:n.index0AttributeName,extensionClipCullDistance:je&&n.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&n.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:n.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function v(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(y(n,t),b(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function y(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function b(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function x(e){let t=h[e.type],n;if(t){let e=Gt[t];n=w.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r=d.get(n);return r===void 0?(r=new yi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function C(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function T(e){c.remove(e)}function E(){c.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:C,releaseShaderCache:T,programs:u,dispose:E}}function Ti(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ei(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Di(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Oi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||Ei),r.length>1&&r.sort(t||Di),i.length>1&&i.sort(t||Di),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ki(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Oi,e.set(t,[i])):n>=r.length?(i=new Oi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ai(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new A,color:new R};break;case`SpotLight`:n={position:new A,direction:new A,color:new R,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new A,color:new R,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new A,skyColor:new R,groundColor:new R};break;case`RectAreaLight`:n={color:new R,position:new A,halfWidth:new A,halfHeight:new A}}return e[t.id]=n,n}}}function ji(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Mi=0;function Ni(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pi(e){let t=new Ai,n=ji(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new A);let i=new A,a=new xt,o=new xt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ni);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Mi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Fi(e){let t=new Pi(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Ii(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fi(e),t.set(n,[a])):r>=i.length?(a=new Fi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Li=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ri=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zi=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Bi=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Vi=new xt,Hi=new A,Ui=new A;function Wi(e,t,n){let r=new j,i=new y,a=new y,o=new gt,s=new Tt,c=new Be,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new y},radius:{value:4}},vertexShader:Li,fragmentShader:Ri}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new zt;m.setAttribute(`position`,new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new U(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){J(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ae(i.x,i.y,{format:at,type:je,minFilter:He,magFilter:He,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new te(i.x,i.y,De),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ot,d.map.depthTexture.magFilter=ot}else l.isPointLight?(d.map=new xn(i.x),d.map.depthTexture=new rt(i.x,Ce)):(d.map=new Ae(i.x,i.y),d.map.depthTexture=new te(i.x,i.y,Ce)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=He,d.map.depthTexture.magFilter=He):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ot,d.map.depthTexture.magFilter=ot);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Hi.setFromMatrixPosition(l.matrixWorld),e.position.copy(Hi),Ui.copy(e.position),Ui.add(zi[t]),e.up.copy(Bi[t]),e.lookAt(Ui),e.updateMatrixWorld(),n.makeTranslation(-Hi.x,-Hi.y,-Hi.z),Vi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Vi,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),S(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ae(i.x,i.y,{format:at,type:je})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Gi(e,t){function n(){let t=!1,n=new gt,r=null,i=new gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new R(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ee=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),N=new gt().fromArray(ae),se=new gt().fromArray(oe);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),le(e.CULL_FACE),L(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function F(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(F(e.BLEND),g=!1);return}if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(I[n],I[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?F(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?F(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):F(e.POLYGON_OFFSET_FILL)}function ye(t){t?le(e.SCISSOR_TEST):F(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),re!==t&&(e.activeTexture(t),re=t)}function xe(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+M-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Se(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function z(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))}function Fe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function B(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new R(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,N.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:F,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:L,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,pixelStorei:z,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:B,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:Fe,reset:Le}}function Ki(e,n,r,i,a,o,s){let c=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new y,d=new WeakMap,f=new Set,p,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,n){return g?new OffscreenCanvas(e,n):t(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=_(n,a));let o=t?_(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(t,r,i,a,o,s=!1){if(t!==null){if(e[t]!==void 0)return e[t];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let c;a&&(c=n.get(`EXT_texture_norm16`),c||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?$e:m.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&n.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),k(t),t.isVideoTexture&&d.delete(t),t.isHTMLTexture&&f.delete(t)}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),j(t)}function k(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&A(e),Object.keys(r).length===0&&h.delete(n)}i.remove(e)}function A(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=h.get(r);delete a[n.__cacheKey],s.memory.textures--}function j(t){let n=i.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),i.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=i.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(r[t])}i.remove(t)}let M=0;function ee(){M=0}function te(){return M}function ne(e){M=e}function re(){let e=M;return e>=a.maxTextures&&J(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+a.maxTextures),M+=1,e}function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,n){let a=i.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{I(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function oe(t,n){let a=i.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){I(a,t,n);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n)}function N(t,n){let a=i.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){I(a,t,n);return}r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)}function se(t,n){let a=i.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){pe(a,t,n);return}r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let P={[Ze]:e.REPEAT,[Pt]:e.CLAMP_TO_EDGE,[pt]:e.MIRRORED_REPEAT},ce={[ot]:e.NEAREST,[Ke]:e.NEAREST_MIPMAP_NEAREST,[Xe]:e.NEAREST_MIPMAP_LINEAR,[He]:e.LINEAR,[ut]:e.LINEAR_MIPMAP_NEAREST,[Ct]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(t,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&J(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,P[r.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,P[r.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,P[r.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ce[r.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ce[r.minFilter]),r.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,le[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=n.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=ie(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=de(r.start,n.width,4),c=de(t.start,n.width,4);r.start<=i+1&&a===c&&de(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function I(t,n,s){let c=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,n),u=n.source;r.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=i.get(u);if(u.version!==d.__version||l===!0){if(r.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=m.getPrimaries(m.workingColorSpace),i=n.colorSpace===``?null:m.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=v(n.image,!1,a.maxTextureSize);t=Te(n,t);let i=o.convert(n.format,n.colorSpace),p=o.convert(n.type),h=C(n.internalFormat,i,p,n.normalized,n.colorSpace,n.isVideoTexture);F(c,n);let g,_=n.mipmaps,y=n.isVideoTexture!==!0,S=d.__version===void 0||l===!0,D=u.dataReady,O=E(n,t);if(n.isDepthTexture)h=w(n.format===T,n.type),S&&(y?r.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,p,null));else if(n.isDataTexture){if(_.length>0){y&&S&&r.texStorage2D(e.TEXTURE_2D,O,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],y?D&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,p,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,p,g.data);n.generateMipmaps=!1}else y?(S&&r.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height),D&&fe(n,t,i,p)):r.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,p,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){y&&S&&r.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,_[0].width,_[0].height,t.depth);for(let a=0,o=_.length;a<o;a++)if(g=_[a],n.format!==1023){if(i!==null){if(y){if(D){if(n.layerUpdates.size>0){let t=St(g.width,g.height,n.format,n.type);for(let o of n.layerUpdates){let n=g.data.subarray(o*t/g.data.BYTES_PER_ELEMENT,(o+1)*t/g.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,g.width,g.height,1,i,n)}n.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,i,g.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,g.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?D&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,g.width,g.height,t.depth,i,p,g.data):r.texImage3D(e.TEXTURE_2D_ARRAY,a,h,g.width,g.height,t.depth,0,i,p,g.data)}else{y&&S&&r.texStorage2D(e.TEXTURE_2D,O,h,_[0].width,_[0].height);for(let t=0,a=_.length;t<a;t++)g=_[t],n.format===1023?y?D&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,p,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,p,g.data):i===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?D&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,g.data):r.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(n.isDataArrayTexture){if(y){if(S&&r.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,t.width,t.height,t.depth),D){if(n.layerUpdates.size>0){let a=St(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,i,p,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,i,p,t.data)}else if(n.isData3DTexture)y?(S&&r.texStorage3D(e.TEXTURE_3D,O,h,t.width,t.height,t.depth),D&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)):r.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,i,p,t.data);else if(n.isFramebufferTexture){if(S){if(y)r.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height);else{let n=t.width,a=t.height;for(let t=0;t<O;t++)r.texImage2D(e.TEXTURE_2D,t,h,n,a,0,i,p,null),n>>=1,a>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),f.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(y&&S){let t=Ee(_[0]);r.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height)}for(let t=0,n=_.length;t<n;t++)g=_[t],y?D&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,i,p,g):r.texImage2D(e.TEXTURE_2D,t,h,i,p,g);n.generateMipmaps=!1}else if(y){if(S){let n=Ee(t);r.texStorage2D(e.TEXTURE_2D,O,h,n.width,n.height)}D&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,i,p,t)}else r.texImage2D(e.TEXTURE_2D,0,h,i,p,t);b(n)&&x(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function pe(t,n,s){if(n.image.length!==6)return;let c=ue(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(e.TEXTURE0+s);let t=m.getPrimaries(m.workingColorSpace),i=n.colorSpace===``?null:m.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!f&&!p?h[e]=v(n.image[e],!0,a.maxCubemapSize):h[e]=p?n.image[e].image:n.image[e],h[e]=Te(n,h[e]);let g=h[0],_=o.convert(n.format,n.colorSpace),y=o.convert(n.type),S=C(n.internalFormat,_,y,n.normalized,n.colorSpace),w=n.isVideoTexture!==!0,T=u.__version===void 0||c===!0,D=l.dataReady,O=E(n,g);F(e.TEXTURE_CUBE_MAP,n);let k;if(f){w&&T&&r.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,g.width,g.height);for(let t=0;t<6;t++){k=h[t].mipmaps;for(let i=0;i<k.length;i++){let a=k[i];n.format===1023?w?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,y,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,S,a.width,a.height,0,_,y,a.data):_===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?D&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,S,a.width,a.height,0,a.data)}}}else{if(k=n.mipmaps,w&&T){k.length>0&&O++;let t=Ee(h[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,y,h[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,h[t].width,h[t].height,0,_,y,h[t].data);for(let n=0;n<k.length;n++){let i=k[n].image[t].image;w?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,_,y,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,i.width,i.height,0,_,y,i.data)}}else{w?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,y,h[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,_,y,h[t]);for(let n=0;n<k.length;n++){let i=k[n];w?D&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,y,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,_,y,i.image[t])}}}b(n)&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function L(t,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=C(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),Ce(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Se(n)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=C(a.internalFormat,s,l,a.normalized,a.colorSpace);Ce(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,n,a){let s=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=i.get(n.depthTexture);if(l.__renderTarget=n,(!l.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),s){if(l.__webglInit===void 0&&(l.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,D)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),r.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),F(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=o.convert(n.depthTexture.format),i=o.convert(n.depthTexture.type),a;n.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let r=0;r<6;r++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,a,n.width,n.height,0,t,i,null)}}else ae(n.depthTexture,0);let u=l.__webglTexture,d=Se(n),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ce(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)Ce(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?he(n.__webglFramebuffer[0],t,0):he(n.__webglFramebuffer,t,0)}}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),me(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else{let i=t.texture.mipmaps;if(i&&i.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),me(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){let a=i.get(t);n!==void 0&&L(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ge(t)}function ve(t){let n=t.texture,a=i.get(t),c=i.get(n);t.addEventListener(`dispose`,O);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Ce(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=C(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)L(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else L(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);b(n)&&x(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),F(c,o),L(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),b(o)&&x(c)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),F(i,n),n.mipmaps&&n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)L(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else L(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);b(n)&&x(i),r.unbindTexture()}t.depthBuffer&&ge(t)}function R(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(b(a)){let t=S(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),x(t),r.unbindTexture()}}}let ye=[],be=[];function xe(t){if(t.samples>0){if(Ce(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(ye.length=0,be.length=0,ye.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ye.push(c),be.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Se(e){return Math.min(a.maxSamples,e.samples)}function Ce(e){let t=i.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function we(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(m.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ee,this.getTextureUnits=te,this.setTextureUnits=ne,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=N,this.setTextureCube=se,this.rebindTextures=_e,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=L,this.useMultisampledRTT=Ce,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function qi(e,t){function n(n,r=``){let i,a=m.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ji=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new we(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ve({vertexShader:Ji,fragmentShader:Yi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new L(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zi=class extends o{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Xi,g={},v=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new y,E=null,D=new H;D.viewport=new gt;let O=new H;O.viewport=new gt;let k=[D,O],j=new Je,M=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Oe,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Oe,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Oe,S[e]=t),t.getHandSpace()};function ie(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}M=null,ne=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?T:_,a=v.stencil?Vt:Ce);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ae(d.textureWidth,d.textureHeight,{format:re,type:ee,depthTexture:new te(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ae(f.framebufferWidth,f.framebufferHeight,{format:re,type:ee,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}let N=new A,se=new A;function P(e,t,n){N.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;le(j,i);for(let e=0;e<a.length;e++)le(a[e],i);a.length===2?P(j,D,O):j.projectionMatrix.copy(D.projectionMatrix),F(e,j,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ue=null;function de(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=k[n];o===void 0&&(o=new H,o.layers.enable(n),o.viewport=new gt,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new we,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let fe=new Ut;fe.setAnimationLoop(de),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Qi=new xt,$i=new Y;$i.set(-1,0,0,0,1,0,0,0,1);function ea(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,lt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Qi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply($i),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ta(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return W(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var na=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ra=null;function ia(){return ra===null&&(ra=new ue(na,16,16,at,je),ra.name=`DFG_LUT`,ra.minFilter=He,ra.magFilter=He,ra.wrapS=Pt,ra.wrapT=Pt,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}var aa=class{constructor(e={}){let{canvas:t=fe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ee}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let h=f,g=new Set([oe,Et,st]),_=new Set([ee,Ce,Ee,Vt,S,be]),v=new Uint32Array(4),y=new Int32Array(4),b=new A,x=null,C=null,w=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,M=null,te=null,ne=null,re=null;this._outputColorSpace=me;let ie=0,ae=0,N=null,se=-1,P=null,ce=new gt,le=new gt,F=null,ue=new R(0),de=0,I=t.width,pe=t.height,L=1,he=null,ge=null,_e=new gt(0,0,I,pe),ve=new gt(0,0,I,pe),ye=!1,xe=new j,Se=!1,we=!1,Te=new xt,De=new A,Oe=new gt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return N===null?L:1}let z=n;function Pe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,K,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),z===null){let t=`webgl2`;if(z=Pe(t,e),z===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw W(`WebGLRenderer: `+e.message),e}let Fe,Ie,B,Re,V,H,U,ze,Be,Ve,He,G,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e;function et(){Fe=new Cn(z),Fe.init(),Ze=new qi(z,Fe),Ie=new Qt(z,Fe,e,Ze),B=new Gi(z,Fe),Ie.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),te=z.createFramebuffer(),ne=z.createFramebuffer(),re=z.createFramebuffer(),Re=new En(z),V=new Ti,H=new Ki(z,Fe,B,V,Ie,Ze,Re),U=new Sn(O),ze=new Wt(z),Qe=new Xt(z,ze),Be=new wn(z,ze,Re,Qe),Ve=new On(z,Be,ze,Qe,Re),Je=new Dn(z,Ie,H),Ge=new $t(V),He=new wi(O,U,Fe,Ie,Qe,Ge),G=new ea(O,V),Ue=new ki,We=new Ii(Fe),qe=new Yt(O,U,B,Ve,p,s),Ke=new Wi(O,Ve,Ie),$e=new ta(z,Re,Ie,B),Ye=new Zt(z,Fe,Re),Xe=new Tn(z,Fe,Re),Re.programs=He.programs,O.capabilities=Ie,O.extensions=Fe,O.properties=V,O.renderLists=Ue,O.shadowMap=Ke,O.state=B,O.info=Re}et(),h!==1009&&(E=new An(h,t.width,t.height,o,r,i));let tt=new Zi(O,z);this.xr=tt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(I,pe,!1))},this.getSize=function(e){return e.set(I,pe)},this.setSize=function(e,n,r=!0){if(tt.isPresenting){J(`WebGLRenderer: Can't change size while VR device is presenting.`);return}I=e,pe=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(I*L,pe*L).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,pe=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009){W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),B.viewport(ce.copy(_e).multiplyScalar(L).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.scissor(le.copy(ve).multiplyScalar(L).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){B.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=g.has(t)}if(e){let e=N.texture.type,t=_.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,z.clearBufferiv(z.COLOR,0,y))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,K,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),qe.dispose(),Ue.dispose(),We.dispose(),V.dispose(),U.dispose(),Ve.dispose(),Qe.dispose(),$e.dispose(),He.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,ut),tt.removeEventListener(`sessionend`,dt),Y.stop()};function K(e){e.preventDefault(),_t(`WebGLRenderer: Context Lost.`),k=!0}function nt(){_t(`WebGLRenderer: Context Restored.`),k=!1;let e=Re.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;et(),Re.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function rt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),q(t)}function q(e){at(e),V.remove(e)}function at(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Qe.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=ze.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ot(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yt(e,t,n),e.side=0,e.needsUpdate=!0,yt(e,t,n),e.side=2):yt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),C=We.get(n),C.init(t),T.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ot(a,n,e),r.add(a)}else ot(t,n,e),r.add(t)}}),C=T.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){V.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ct=null;function lt(e){ct&&ct(e)}function ut(){Y.stop()}function dt(){Y.start()}let Y=new Ut;Y.setAnimationLoop(lt),typeof self<`u`&&Y.setContext(self),this.setAnimationLoop=function(e){ct=e,tt.setAnimationLoop(e),e===null?Y.stop():Y.start()},tt.addEventListener(`sessionstart`,ut),tt.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;M!==null&&M.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=E!==null&&(N===null||n)&&E.begin(O,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,N),C=We.get(e,T.length),C.init(t),C.state.textureUnits=H.getTextureUnits(),T.push(C),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),xe.setFromProjectionMatrix(Te,D,t.reversedDepth),we=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,we),x=Ue.get(e,w.length),x.init(),w.push(x),tt.enabled===!0&&tt.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&ft(e,t,-1/0,O.sortObjects)}ft(e,t,0,O.sortObjects),x.finish(),O.sortObjects===!0&&x.sort(he,ge,t.reversedDepth),Me=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Me&&qe.addToRenderList(x,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ge.beginShadows();let i=C.state.shadowsArray;if(Ke.render(i,e,t),Se===!0&&Ge.endShadows(),(r&&E.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];mt(n,r,e,a)}Me&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pt(x,e,n,n.viewport)}}else r.length>0&&mt(n,r,e,t),Me&&qe.render(e),pt(x,e,t)}N!==null&&ae===0&&(H.updateMultisampleRenderTarget(N),H.updateRenderTargetMipmap(N)),r&&E.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),Qe.resetDefaultState(),se=-1,P=null,T.pop(),T.length>0?(C=T[T.length-1],H.setTextureUnits(C.state.textureUnits),Se===!0&&Ge.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,w.pop(),x=w.length>0?w[w.length-1]:null,M!==null&&M.renderEnd()};function ft(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)C.pushLightProbeGrid(e);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||xe.intersectsSprite(e)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let t=Ve.update(e),i=e.material;i.visible&&x.push(e,t,i,n,Oe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||xe.intersectsObject(e))){let t=Ve.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Oe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&x.push(e,t,s,n,Oe.z,o)}}else i.visible&&x.push(e,t,i,n,Oe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ft(i[e],t,n,r)}function pt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),Se===!0&&Ge.setGlobalState(O.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&ht(i,t,n),a.length>0&&ht(a,t,n),o.length>0&&ht(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function mt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new Ae(1,1,{generateMipmaps:!0,type:e?je:ee,minFilter:Ct,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:m.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(ue),de=O.getClearAlpha(),de<1&&O.setClearColor(16777215,.5),O.clear(),Me&&qe.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),Se===!0&&Ge.setGlobalState(O.clippingPlanes,r),ht(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(ue,de),d!==void 0&&(r.viewport=d),O.toneMapping=u}function ht(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vt(o,t,n,s,l,c)}}function vt(e,t,n,r,i,a){e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function yt(e,t,n){t.isScene!==!0&&(t=ke);let r=V.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=U.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return X(e,s),d}else s.uniforms=He.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,O),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),X(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=C.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function bt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Lr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function X(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function St(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];b.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(b))return n}return null}function wt(e,t,n,r,i){t.isScene!==!0&&(t=ke),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?O.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:m.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=U.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(g=O.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=V.get(r),b=C.state.lights;if(Se===!0&&(we===!0||e!==P)){let t=e===P&&r.id===se;Ge.setState(r,e,t)}let x=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===s?i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?x=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Ge.numPlanes||y.numIntersection!==Ge.numIntersection)?x=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===h&&y.toneMapping===g&&y.morphTargetsCount===v?!!y.lightProbeGrid!=C.state.lightProbeGridArray.length>0&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=r.version);let S=y.currentProgram;x===!0&&(S=yt(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,y));let w=!1,T=!1,E=!1,D=S.getUniforms(),k=y.uniforms;if(B.useProgram(S.program)&&(w=!0,T=!0,E=!0),r.id!==se&&(se=r.id,T=!0),y.needsLights){let e=St(C.state.lightProbeGridArray,i);y.lightProbeGrid!==e&&(y.lightProbeGrid=e,T=!0)}if(w||P!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(z,`projectionMatrix`,e.projectionMatrix),D.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(z,De.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&D.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,T=!0,E=!0)}if(y.needsLights&&(b.state.directionalShadowMap.length>0&&D.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&D.setValue(z,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&D.setValue(z,`pointShadowMap`,b.state.pointShadowMap,H)),i.isSkinnedMesh){D.setOptional(z,i,`bindMatrix`),D.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(D.setOptional(z,i,`batchingTexture`),D.setValue(z,`batchingTexture`,i._matricesTexture,H),D.setOptional(z,i,`batchingIdTexture`),D.setValue(z,`batchingIdTexture`,i._indirectTexture,H),D.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Je.update(i,n,S),(T||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,D.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=ia()),T){if(D.setValue(z,`toneMappingExposure`,O.toneMappingExposure),y.needsLights&&Tt(k,E),a&&r.fog===!0&&G.refreshFogUniforms(k,a),G.refreshMaterialUniforms(k,r,L,pe,C.state.transmissionRenderTarget[e.id]),y.needsLights&&y.lightProbeGrid){let e=y.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}Lr.upload(z,bt(y),k,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Lr.upload(z,bt(y),k,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(z,`center`,i.center),D.setValue(z,`modelViewMatrix`,i.modelViewMatrix),D.setValue(z,`normalMatrix`,i.normalMatrix),D.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,S),$e.bind(n,S)}}return S}function Tt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),F=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(F),se=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),F=e.scissorTest}else ce.copy(_e).multiplyScalar(L).floor(),le.copy(ve).multiplyScalar(L).floor(),F=ye;if(n!==0&&(r=te),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(F),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!Ie.textureFormatReadable(c)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ie.textureTypeReadable(l)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!Ie.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ie.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0);let f=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,f);let p=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Le(z,p,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.deleteBuffer(d),z.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,ne),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ie=0,ae=0,N=null,B.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return D}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=m._getDrawingBufferColorSpace(e),t.unpackColorSpace=m._getUnpackColorSpace()}},oa=1356,sa=3302,ca=3570;function la(){return navigator.hid}function ua(e){if(!e)return!1;let t=e.id.toLowerCase();return t.includes(`dualsense`)||t.includes(`dual sense`)||t.includes(`054c`)&&(t.includes(`0ce6`)||t.includes(`0df2`)||t.includes(`ce6`))}var da=class{hidReady=!1;gyroLive=!1;path=`off`;gyroX=0;gyroY=0;device=null;lastForce=-1;lastSend=0;rumbleLock=!1;onReport=e=>this.readGyro(e);async restore(){let e=la();if(e)try{let t=(await e.getDevices()).find(e=>e.vendorId===oa&&(e.productId===sa||e.productId===ca));t&&await this.use(t)}catch{}}async pair(){let e=la();if(!e)return!1;try{let t=(await e.requestDevice({filters:[{vendorId:oa,productId:sa},{vendorId:oa,productId:ca},{vendorId:oa}]}))[0];return t?(await this.use(t),this.hidReady):!1}catch{return!1}}async use(e){if(e.opened||await e.open(),this.device)try{this.device.removeEventListener(`inputreport`,this.onReport)}catch{}this.device=e,this.hidReady=!0,this.path=`hid`,e.addEventListener(`inputreport`,this.onReport)}apply(e,t,n){let r=t?Math.max(0,Math.min(1,e)):0;n&&this.pulseRumble(n,t?.12+.88*r:0),this.hidReady&&this.sendHid(r,t)}consumeGyro(e){if(!this.gyroLive)return{x:0,y:0};let t=Math.abs(this.gyroX)<18?0:this.gyroX,n=Math.abs(this.gyroY)<18?0:this.gyroY;return{x:t*e,y:n*e}}pulseRumble(e,t){let n=e.vibrationActuator;if(!n||this.rumbleLock)return;if(t<.04){this.path=this.hidReady?`hid`:`off`;return}this.rumbleLock=!0;let r={duration:80,strongMagnitude:0,weakMagnitude:0,leftTrigger:0,rightTrigger:Math.min(1,t)},i=n.playEffect(`trigger-rumble`,r),a=()=>{this.rumbleLock=!1};i&&typeof i.then==`function`?(i.then(a).catch(a),this.hidReady||(this.path=`rumble`)):this.rumbleLock=!1}sendHid(e,t){let n=performance.now(),r=t?Math.round(e*32):0;if(r===this.lastForce&&n-this.lastSend<120)return;this.lastForce=r,this.lastSend=n;let i=this.buildReport(e,t),a=this.device;a&&a.sendReport(2,i).catch(()=>{let e=new Uint8Array(i.length+1);e[0]=2,e.set(i,1),a.sendReport(49,e).catch(()=>{this.hidReady=!1,this.path=`rumble`})})}buildReport(e,t){let n=new Uint8Array(47);n[0]=12;let r=t&&e>.02;return n[11]=r?33:5,n[12]=r?Math.round(36-e*28):0,n[13]=r?Math.round(40+e*215):0,n[22]=5,n}readGyro(e){let t=+(e.reportId===49);if(e.data.byteLength<t+22)return;let n=e.data.getInt16(t+16,!0),r=e.data.getInt16(t+18,!0);this.gyroY=n,this.gyroX=r,this.gyroLive=!0}async reset(){if(this.apply(0,!1,null),this.device)try{this.device.removeEventListener(`inputreport`,this.onReport);let e=this.buildReport(0,!1);await this.device.sendReport(2,e).catch(()=>{})}catch{}this.gyroLive=!1,this.hidReady=!1,this.device=null,this.path=`off`}};function fa(){return!!la()}var pa=class{keys=new Set;lookX=0;lookY=0;lookStickX=0;lookStickY=0;moveX=0;moveY=0;fireHeld=!1;firePressed=!1;adsHeld=!1;jumpPressed=!1;jumpHeld=!1;reloadPressed=!1;weaponDelta=0;weaponSlot=null;interactPressed=!1;interactHeld=!1;pausePressed=!1;cameraPressed=!1;bagPressed=!1;mapPressed=!1;skillPressed=!1;treePressed=!1;sprintHeld=!1;touchMoveX=0;touchMoveY=0;touchLookActive=!1;isCoarse=!1;activeDevice=`kbm`;padConnected=!1;padName=``;isDualSense=!1;gyroAllowed=!1;ds=new da;ankhCharge=0;ankhEquipped=!1;lookTouch=null;lastLookX=0;lastLookY=0;moveTouch=null;moveOriginX=0;moveOriginY=0;swipeX=0;swipeY=0;swipeT=0;mouseFire=!1;mouseAds=!1;uiFire=!1;uiAds=!1;uiSprint=!1;uiInteract=!1;uiMoveX=0;uiMoveY=0;padPrev=Array(16).fill(!1);padPrevInit=!1;lastBeta=null;lastGamma=null;gyroHooked=!1;el=null;attach(e){this.el=e,this.isCoarse=window.matchMedia(`(pointer: coarse)`).matches,this.isCoarse&&(this.activeDevice=`touch`);let t=e=>{e.repeat||(this.keys.add(e.code),this.activeDevice=`kbm`,X.JUMP.includes(e.code)&&(e.preventDefault(),this.jumpPressed=!0),X.RELOAD.includes(e.code)&&(this.reloadPressed=!0),X.INTERACT.includes(e.code)&&(this.interactPressed=!0),X.PAUSE.includes(e.code)&&(this.pausePressed=!0),X.CAMERA.includes(e.code)&&(this.cameraPressed=!0),X.BAG.includes(e.code)&&(e.preventDefault(),this.bagPressed=!0),X.MAP.includes(e.code)&&(this.mapPressed=!0),X.SKILL.includes(e.code)&&(this.skillPressed=!0),X.TREE.includes(e.code)&&(this.treePressed=!0),X.ARM_1.includes(e.code)&&(this.weaponSlot=0),X.ARM_2.includes(e.code)&&(this.weaponSlot=1),X.ARM_3.includes(e.code)&&(this.weaponSlot=2),X.ARM_4.includes(e.code)&&(this.weaponSlot=3),X.ARM_5.includes(e.code)&&(this.weaponSlot=4),X.ARM_6.includes(e.code)&&(this.weaponSlot=5),(e.code===`ArrowUp`||e.code===`ArrowDown`||e.code===`ArrowLeft`||e.code===`ArrowRight`)&&e.preventDefault())},n=e=>{this.keys.delete(e.code)},r=t=>{this.activeDevice=`kbm`,document.pointerLockElement===e&&(t.button===0&&(this.mouseFire=!0,this.firePressed=!0),t.button===2&&(this.mouseAds=!0))},i=e=>{e.button===0&&(this.mouseFire=!1),e.button===2&&(this.mouseAds=!1)},a=t=>{document.pointerLockElement===e&&(this.lookX+=t.movementX,this.lookY+=t.movementY,this.activeDevice=`kbm`)},o=e=>{this.weaponDelta+=e.deltaY<0?1:-1,this.activeDevice=`kbm`},s=()=>{this.keys.clear(),this.mouseFire=!1,this.mouseAds=!1,this.uiFire=!1,this.uiAds=!1,this.uiSprint=!1,this.uiInteract=!1,this.uiMoveX=0,this.uiMoveY=0,this.fireHeld=!1,this.adsHeld=!1,this.sprintHeld=!1,this.interactHeld=!1},c=e=>{this.activeDevice=`touch`;for(let t of Array.from(e.changedTouches))t.clientX<window.innerWidth*.42&&this.moveTouch===null?(this.moveTouch=t.identifier,this.moveOriginX=t.clientX,this.moveOriginY=t.clientY):this.lookTouch===null&&(this.lookTouch=t.identifier,this.lastLookX=t.clientX,this.lastLookY=t.clientY,this.swipeX=t.clientX,this.swipeY=t.clientY,this.swipeT=performance.now(),this.touchLookActive=!0)},l=e=>{e.preventDefault();for(let t of Array.from(e.touches))if(t.identifier===this.moveTouch){let e=t.clientX-this.moveOriginX,n=t.clientY-this.moveOriginY;this.touchMoveX=Math.max(-1,Math.min(1,e/54)),this.touchMoveY=Math.max(-1,Math.min(1,-n/54))}else t.identifier===this.lookTouch&&(this.lookX+=t.clientX-this.lastLookX,this.lookY+=t.clientY-this.lastLookY,this.lastLookX=t.clientX,this.lastLookY=t.clientY)},u=e=>{for(let t of Array.from(e.changedTouches))if(t.identifier===this.moveTouch&&(this.moveTouch=null,this.touchMoveX=0,this.touchMoveY=0),t.identifier===this.lookTouch){this.lookTouch=null,this.touchLookActive=!1;let e=performance.now()-this.swipeT,n=t.clientX-this.swipeX,r=t.clientY-this.swipeY;e<280&&Math.abs(n)>72&&Math.abs(n)>Math.abs(r)*1.55&&(this.weaponDelta+=n>0?1:-1)}},d=e=>e.preventDefault(),f=()=>{document.hidden&&s()},p=e=>{this.padConnected=!0,this.padName=e.gamepad.id,this.isDualSense=ua(e.gamepad),this.activeDevice=`pad`,this.ds.restore()},m=()=>{this.padConnected=navigator.getGamepads?.().some(Boolean)??!1,this.padConnected||(this.padName=``)};window.addEventListener(`keydown`,t),window.addEventListener(`keyup`,n),window.addEventListener(`blur`,s),document.addEventListener(`visibilitychange`,f),e.addEventListener(`mousedown`,r),window.addEventListener(`mouseup`,i),window.addEventListener(`mousemove`,a),e.addEventListener(`wheel`,o,{passive:!0}),e.addEventListener(`contextmenu`,d),e.addEventListener(`touchstart`,c,{passive:!0}),e.addEventListener(`touchmove`,l,{passive:!1}),e.addEventListener(`touchend`,u),e.addEventListener(`touchcancel`,u),window.addEventListener(`gamepadconnected`,p),window.addEventListener(`gamepaddisconnected`,m),this._off=()=>{window.removeEventListener(`keydown`,t),window.removeEventListener(`keyup`,n),window.removeEventListener(`blur`,s),document.removeEventListener(`visibilitychange`,f),e.removeEventListener(`mousedown`,r),window.removeEventListener(`mouseup`,i),window.removeEventListener(`mousemove`,a),e.removeEventListener(`wheel`,o),e.removeEventListener(`contextmenu`,d),e.removeEventListener(`touchstart`,c),e.removeEventListener(`touchmove`,l),e.removeEventListener(`touchend`,u),e.removeEventListener(`touchcancel`,u),window.removeEventListener(`gamepadconnected`,p),window.removeEventListener(`gamepaddisconnected`,m),this.unhookGyro(),this.ds.reset()},this.ds.restore()}enableGyro(){if(this.gyroHooked)return;let e=window.DeviceOrientationEvent;e&&typeof e.requestPermission==`function`?e.requestPermission().then(e=>{e===`granted`&&this.hookGyro()}).catch(()=>{}):window.DeviceOrientationEvent&&this.hookGyro()}hookGyro(){this.gyroHooked||(this.gyroHooked=!0,this.gyroAllowed=!0,window.addEventListener(`deviceorientation`,this.onOrient,!0))}unhookGyro(){this.gyroHooked&&(window.removeEventListener(`deviceorientation`,this.onOrient,!0),this.gyroHooked=!1,this.lastBeta=null,this.lastGamma=null)}onOrient=e=>{if(!this.gyroAllowed||this.isCoarse||this.ds.gyroLive&&this.padConnected||e.beta==null||e.gamma==null)return;if(this.lastBeta==null||this.lastGamma==null){this.lastBeta=e.beta,this.lastGamma=e.gamma;return}let t=e.gamma-this.lastGamma,n=e.beta-this.lastBeta;if(t>180&&(t-=360),t<-180&&(t+=360),n>180&&(n-=360),n<-180&&(n+=360),Math.abs(t)>40||Math.abs(n)>40){this.lastBeta=e.beta,this.lastGamma=e.gamma;return}this.lookX+=t*3.2,this.lookY+=n*3.2,this.lastBeta=e.beta,this.lastGamma=e.gamma,Math.abs(t)+Math.abs(n)>.12&&(this.activeDevice=`touch`)};setGyroAllowed(e){this.gyroAllowed=e,e||(this.lastBeta=null,this.lastGamma=null)}poll(){let e=0,t=0;Ge(this.keys,X.MOVE_FORWARD)&&(t+=1),Ge(this.keys,X.MOVE_BACKWARD)&&--t,Ge(this.keys,X.MOVE_RIGHT)&&(e+=1),Ge(this.keys,X.MOVE_LEFT)&&--e,e+=this.touchMoveX,t+=this.touchMoveY,e+=this.uiMoveX,t+=this.uiMoveY;let n=Math.hypot(this.touchMoveX+this.uiMoveX,this.touchMoveY+this.uiMoveY)>=Dt;if(this.sprintHeld=Ge(this.keys,X.SPRINT)||this.uiSprint||n,this.jumpHeld=Ge(this.keys,X.JUMP),this.lookStickX=0,this.lookStickY=0,this.pollPad(),this.gyroAllowed){let e=this.ds.consumeGyro(.011);this.lookX+=e.x,this.lookY+=e.y}this.ds.apply(this.ankhCharge,this.ankhEquipped,this.lastPad),e+=this.padMoveX,t+=this.padMoveY;let r=Math.hypot(e,t);r>1&&(e/=r,t/=r),this.moveX=e,this.moveY=t,this.fireHeld=this.mouseFire||this.uiFire||this.padFire,this.adsHeld=this.mouseAds||this.uiAds||this.padAds,this.interactHeld=Ge(this.keys,X.INTERACT)||this.padInteract||this.uiInteract,this.syncActions()}actions=mt();syncActions(){this.actions={moveX:this.moveX,moveY:this.moveY,lookStickX:this.lookStickX,lookStickY:this.lookStickY,fireHeld:this.fireHeld,firePressed:this.firePressed,adsHeld:this.adsHeld,sprintHeld:this.sprintHeld,jumpPressed:this.jumpPressed,reloadPressed:this.reloadPressed,interactHeld:this.interactHeld,interactPressed:this.interactPressed,pausePressed:this.pausePressed,weaponSlot:this.weaponSlot,weaponDelta:this.weaponDelta}}padFire=!1;padAds=!1;padInteract=!1;padMoveX=0;padMoveY=0;lastPad=null;pollPad(){this.padFire=!1,this.padAds=!1,this.padInteract=!1,this.padMoveX=0,this.padMoveY=0,this.lastPad=null;let e=navigator.getGamepads?.()??[],t=!1;for(let n of e){if(!n)continue;t=!0,this.lastPad=n,this.padName=n.id,this.isDualSense=ua(n);let e=n.axes,r=ct(e[0]??0,e[1]??0,V);this.padMoveX+=r.x,this.padMoveY+=-r.y;let i=ct(e[2]??0,e[3]??0,V);this.lookStickX+=i.x,this.lookStickY+=i.y;let a=e=>n.buttons[e],o=e=>{let t=a(e);return t?t.pressed||t.value>.32:!1},s=e=>{let t=o(e),n=this.padPrev[e]??!1;return this.padPrev[e]=t,this.padPrevInit?t&&!n:!1};this.padFire=this.padFire||o(ze.FIRE),this.padAds=this.padAds||o(ze.ADS),this.padInteract=this.padInteract||o(ze.INTERACT),(o(ze.SPRINT)||Math.hypot(r.x,r.y)>=.88)&&(this.sprintHeld=!0),s(ze.FIRE)&&(this.firePressed=!0),s(ze.JUMP)&&(this.jumpPressed=!0),s(ze.RELOAD)&&(this.reloadPressed=!0),s(ze.INTERACT)&&(this.interactPressed=!0),s(ze.PAUSE)&&(this.pausePressed=!0),s(ze.LS)&&(this.cameraPressed=!0),s(ze.SELECT)&&(this.bagPressed=!0),s(ze.CYCLE_NEXT)&&(this.weaponDelta+=1),s(ze.CYCLE_PREV)&&--this.weaponDelta;for(let[e,t]of Object.entries(yt))s(Number(e))&&(this.weaponSlot=t);(o(ze.FIRE)||o(ze.JUMP)||Math.abs(r.x)+Math.abs(r.y)+Math.abs(i.x)+Math.abs(i.y)>.2)&&(this.activeDevice=`pad`);break}this.padConnected=t,t?this.padPrevInit=!0:(this.padPrev.fill(!1),this.padPrevInit=!1)}consumeLook(){let e=this.lookX,t=this.lookY;return this.lookX=0,this.lookY=0,{x:e,y:t}}interactGlyph(){return ft[this.activeDevice]}hasActivity(){return this.fireHeld||this.firePressed||this.touchLookActive||this.keys.size>0||Math.abs(this.moveX)+Math.abs(this.moveY)>.04||Math.abs(this.lookStickX)+Math.abs(this.lookStickY)>.04||this.jumpPressed||this.interactPressed}endFrame(){this.firePressed=!1,this.jumpPressed=!1,this.reloadPressed=!1,this.interactPressed=!1,this.pausePressed=!1,this.cameraPressed=!1,this.bagPressed=!1,this.mapPressed=!1,this.skillPressed=!1,this.treePressed=!1,this.weaponDelta=0,this.weaponSlot=null}setAnkhCharge(e,t){this.ankhCharge=e,this.ankhEquipped=t}pairDualSense(){return this.ds.pair()}hidSupported(){return fa()}status(){return{padName:this.padName,connected:this.padConnected,dualsense:this.isDualSense,hid:this.ds.hidReady,path:this.ds.path,gyro:this.ds.gyroLive}}setKeys(e){let t=new Set(e);Ge(t,X.JUMP)&&!Ge(this.keys,X.JUMP)&&(this.jumpPressed=!0),Ge(t,X.INTERACT)&&!Ge(this.keys,X.INTERACT)&&(this.interactPressed=!0),this.keys=t}ui={fire:e=>{this.uiFire=e,e&&(this.firePressed=!0,this.activeDevice=`touch`)},ads:e=>{this.uiAds=e,this.activeDevice=`touch`},jump:()=>{this.jumpPressed=!0,this.activeDevice=`touch`},reload:()=>{this.reloadPressed=!0,this.activeDevice=`touch`},sprint:e=>{this.uiSprint=e,this.activeDevice=`touch`},interact:()=>{this.interactPressed=!0,this.activeDevice=`touch`},pause:()=>{this.pausePressed=!0},arm:e=>{this.weaponSlot=e,this.activeDevice=`touch`},cycle:e=>{this.weaponDelta+=e,this.activeDevice=`touch`},camera:()=>{this.cameraPressed=!0,this.activeDevice=`touch`},bag:()=>{this.bagPressed=!0,this.activeDevice=`touch`},map:()=>{this.mapPressed=!0,this.activeDevice=`touch`},skill:()=>{this.skillPressed=!0,this.activeDevice=`touch`},tree:()=>{this.treePressed=!0,this.activeDevice=`touch`},move:(e,t)=>{this.uiMoveX=Math.abs(e)<.12?0:e,this.uiMoveY=Math.abs(t)<.12?0:t,this.activeDevice=`touch`}};dispose(){this._off(),this.el=null,this.ds.reset()}_off=()=>{}},ma=class{ctx=null;master=null;sfx=null;music=null;verb=null;muted=!1;volume=.7;drone=null;drone2=null;tension=null;tensionG=null;filter=null;chargeOsc=null;chargeG=null;chargeOn=!1;voices=0;maxVoices=18;lx=0;ly=1.6;lz=0;lfx=0;lfz=-1;pan=0;dist=1;combat=0;lastStep=0;lastHit=0;lastHurt=0;unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e({latencyHint:`interactive`}),this.master=this.ctx.createGain(),this.sfx=this.ctx.createGain(),this.music=this.ctx.createGain(),this.verb=this.ctx.createGain(),this.verb.gain.value=.22,this.buildReverb(),this.sfx.connect(this.master),this.music.connect(this.master),this.verb.connect(this.master),this.master.connect(this.ctx.destination),this.applyVolume()}this.ctx.state===`suspended`&&this.ctx.resume(),this.startDrone()}setVolume(e){this.volume=e,this.applyVolume()}setMuted(e){this.muted=e,this.applyVolume()}setDrone(e){if(!this.drone||!this.drone2||!this.ctx)return;let t=this.ctx.currentTime;this.drone.frequency.setTargetAtTime(e,t,.12),this.drone2.frequency.setTargetAtTime(e*2.01,t,.12)}setListener(e,t,n,r,i){this.lx=e,this.ly=t,this.lz=n;let a=Math.hypot(r,i)||1;if(this.lfx=r/a,this.lfz=i/a,this.ctx?.listener){let r=this.ctx.listener;try{r.positionX.setTargetAtTime(e,this.ctx.currentTime,.02),r.positionY.setTargetAtTime(t,this.ctx.currentTime,.02),r.positionZ.setTargetAtTime(n,this.ctx.currentTime,.02),r.forwardX.setTargetAtTime(this.lfx,this.ctx.currentTime,.02),r.forwardZ.setTargetAtTime(this.lfz,this.ctx.currentTime,.02),r.forwardY.setTargetAtTime(0,this.ctx.currentTime,.02),r.upY.setTargetAtTime(1,this.ctx.currentTime,.02)}catch{}}}at(e,t){let n=e-this.lx,r=t-this.lz,i=Math.hypot(n,r)||1,a=-this.lfz,o=this.lfx;this.pan=Math.max(-.95,Math.min(.95,(n*a+r*o)/i)),this.dist=i}clearAt(){this.pan=0,this.dist=1}setCombat(e){if(this.combat+=(e-this.combat)*.08,!this.ctx||!this.tensionG)return;let t=this.ctx.currentTime;this.tensionG.gain.setTargetAtTime(this.combat*.07,t,.4),this.music?.gain.setTargetAtTime(.18+this.combat*.06,t,.4),this.filter&&this.filter.frequency.setTargetAtTime(160+this.combat*220,t,.5)}applyVolume(){let e=this.muted?0:this.volume*this.volume,t=this.ctx?.currentTime??0;this.master?.gain.setTargetAtTime(e,t,.03),this.sfx?.gain.setTargetAtTime(.95,t,.03),this.music?.gain.setTargetAtTime(.2,t,.05)}buildReverb(){if(!(!this.ctx||!this.verb))for(let e of[.037,.053,.079]){let t=this.ctx.createDelay(.2);t.delayTime.value=e;let n=this.ctx.createGain();n.gain.value=.28;let r=this.ctx.createBiquadFilter();r.type=`lowpass`,r.frequency.value=2400,this.verb.connect(t),t.connect(r),r.connect(n),n.connect(t),r.connect(this.master)}}startDrone(){if(!this.ctx||!this.music||this.drone)return;let e=this.ctx.createBiquadFilter();e.type=`lowpass`,e.frequency.value=180,e.Q.value=.7,e.connect(this.music),this.filter=e;let t=this.ctx.createOscillator(),n=this.ctx.createOscillator(),r=this.ctx.createGain();r.gain.value=.16,t.type=`sawtooth`,n.type=`sine`,t.frequency.value=46,n.frequency.value=92.3,t.connect(r),n.connect(r),r.connect(e),t.start(),n.start(),this.drone=t,this.drone2=n;let i=this.ctx.createOscillator();i.type=`triangle`,i.frequency.value=55;let a=this.ctx.createGain();a.gain.value=0,i.connect(a),a.connect(this.music),i.start(),this.tension=i,this.tensionG=a,this.windLoop()}windLoop(){if(!this.ctx||!this.music)return;let e=this.noiseBuf(2.4),t=this.ctx.createBufferSource();t.buffer=e,t.loop=!0;let n=this.ctx.createBiquadFilter();n.type=`bandpass`,n.frequency.value=380,n.Q.value=.5;let r=this.ctx.createGain();r.gain.value=.045,t.connect(n),n.connect(r),r.connect(this.music),t.start()}noiseBuf(e,t=`white`){let n=this.ctx.sampleRate,r=this.ctx.createBuffer(1,Math.max(1,Math.floor(n*e)),n),i=r.getChannelData(0),a=0,o=0,s=0;for(let e=0;e<i.length;e++){let n=Math.random()*2-1;t===`white`?i[e]=n:t===`pink`?(a=.99765*a+n*.099046,o=.963*o+n*.2965164,s=.57*s+n*1.052691,i[e]=(a+o+s+n*.1848)*.22):(a=(a+.02*n)/1.02,i[e]=a*3.5)}return r}out(e,t,n,r,i=!0){if(!this.ctx||!this.sfx||this.voices>=this.maxVoices)return null;this.voices++;let a=this.ctx.currentTime,o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),a+Math.max(.004,n)),o.gain.exponentialRampToValueAtTime(1e-4,a+r);let s=this.ctx.createStereoPanner();s.pan.value=this.pan;let c=this.ctx.createGain(),l=this.dist>2?Math.max(.18,1/(1+(this.dist-2)*.045)):1;if(c.gain.value=l,e.connect(o),o.connect(s),s.connect(c),c.connect(this.sfx),i&&this.verb){let e=this.ctx.createGain();e.gain.value=.35*l,c.connect(e),e.connect(this.verb)}return setTimeout(()=>{try{e.disconnect(),o.disconnect(),s.disconnect(),c.disconnect()}catch{}this.voices=Math.max(0,this.voices-1)},(r+.08)*1e3),{g:o,now:a,dur:r}}osc(e,t,n,r,i,a=.01){if(!this.ctx)return;let o=this.ctx.createOscillator();o.type=t,o.frequency.setValueAtTime(e,this.ctx.currentTime),i&&o.frequency.exponentialRampToValueAtTime(Math.max(20,e*i),this.ctx.currentTime+n),this.out(o,r,a,n),o.start(),o.stop(this.ctx.currentTime+n+.04)}noise(e,t,n,r=`bandpass`,i=1.2,a=`white`){if(!this.ctx)return;let o=this.ctx.createBufferSource();o.buffer=this.noiseBuf(Math.max(e,.05),a);let s=this.ctx.createBiquadFilter();s.type=r,s.frequency.value=n,s.Q.value=i,o.connect(s),this.out(s,t,.006,e),o.start(),o.stop(this.ctx.currentTime+e+.03)}click(e=2400,t=.28){this.noise(.018,t,e,`highpass`,.7)}thump(e=62,t=.34,n=.18){this.osc(e,`sine`,n,t,.45,.004)}formant(e,t,n,r,i=110){if(!this.ctx||!this.sfx)return;let a=this.ctx.createOscillator();a.type=`sawtooth`,a.frequency.value=i*(.94+Math.random()*.12);let o=this.ctx.createBiquadFilter();o.type=`bandpass`,o.frequency.value=e,o.Q.value=6;let s=this.ctx.createBiquadFilter();s.type=`bandpass`,s.frequency.value=t,s.Q.value=5,a.connect(o),a.connect(s),this.out(o,n,.02,r),this.out(s,n*.7,.025,r*1.05),a.start(),a.stop(this.ctx.currentTime+r+.05)}r(){return .92+Math.random()*.16}fire(e){this.fireKind(e%12,`hitscan`)}fireWeapon(e,t,n=!1){this.fireKind(e,t,n)}fireKind(e,t,n=!1){let r=this.r();if(t===`melee`){this.meleeSwing(e);return}if(t===`projectile`||e===1){this.casterFire(r);return}if(t===`beam`||e===3){this.beamFire(r);return}if(t===`rail`||e===5){this.railFire(r);return}if(e===4){this.sniperFire(r);return}if(e===2||n){this.smgFire(r);return}this.rifleFire(r)}rifleFire(e){this.click(3200*e,.42),this.noise(.07,.5,1800*e,`bandpass`,.9),this.thump(78*e,.38,.14),this.osc(210*e,`square`,.055,.1,.4),this.noise(.16,.12,420,`lowpass`,.6,`brown`)}smgFire(e){this.click(2800*e,.22),this.noise(.035,.32,2200*e,`bandpass`,1.4),this.thump(90*e,.16,.06),this.osc(340*e,`square`,.03,.06)}sniperFire(e){this.click(4200*e,.55),this.noise(.12,.62,1400*e,`bandpass`,.7),this.thump(48*e,.55,.32),this.osc(160*e,`sawtooth`,.18,.16,.35),this.noise(.4,.18,280,`lowpass`,.5,`pink`),this.osc(980*e,`sine`,.22,.08,1.6)}railFire(e){this.osc(80*e,`sawtooth`,.22,.22,3.2,.008),this.osc(640*e,`square`,.16,.14,.3),this.noise(.18,.36,2600*e,`highpass`,.8),this.thump(55,.28,.2)}beamFire(e){this.osc(90,`sawtooth`,.35,.28,4.5,.02),this.osc(520*e,`sine`,.4,.2,2.2),this.noise(.28,.3,1800*e,`bandpass`,.5),this.thump(40,.32,.28),this.osc(1480*e,`triangle`,.18,.1)}casterFire(e){this.osc(140*e,`sine`,.28,.24,.5,.03),this.osc(420*e,`triangle`,.22,.16,1.8),this.noise(.2,.22,480,`bandpass`,2.2,`pink`),this.osc(90,`sine`,.16,.12)}meleeSwing(e){let t=this.r();e===6?(this.noise(.14,.28,220*t,`bandpass`,.8,`pink`),this.osc(70,`sine`,.12,.1)):e===10?(this.noise(.16,.22,160,`lowpass`,.5,`brown`),this.thump(48,.18,.14)):e===8?(this.noise(.18,.26,900*t,`bandpass`,1.6,`pink`),this.osc(480*t,`triangle`,.14,.08,.4)):e===9?(this.noise(.1,.2,1400*t,`highpass`,.7),this.osc(240,`sine`,.08,.08)):e===11?this.noise(.06,.18,700,`bandpass`,1.1):(this.noise(.1,.24,1100*t,`bandpass`,1.2,`pink`),this.osc(880*t,`triangle`,.08,.07))}strike(e){let t=this.r();e===`heavy`?(this.thump(42,.5,.28),this.noise(.16,.4,180,`lowpass`,.6,`brown`),this.click(900,.18)):e===`crystal`?(this.click(3400*t,.4),this.osc(1480*t,`sine`,.22,.16,.7),this.osc(2200*t,`triangle`,.14,.1),this.noise(.08,.22,2800,`highpass`,.8)):e===`blade`?(this.noise(.07,.34,2400*t,`bandpass`,1.8),this.osc(1760*t,`triangle`,.12,.12,.55),this.thump(90,.16,.08)):(this.thump(70,.28,.12),this.noise(.08,.32,900*t,`bandpass`,1.1,`pink`),this.click(1600,.16))}empty(){this.click(1400,.12),this.osc(90,`square`,.06,.07)}reload(){this.noise(.05,.16,1800,`highpass`,.8),this.osc(190,`triangle`,.07,.1),setTimeout(()=>{this.osc(260,`triangle`,.09,.09),this.click(2100,.1)},90),setTimeout(()=>{this.thump(110,.1,.08),this.click(900,.08)},220)}hit(){let e=performance.now();e-this.lastHit<40||(this.lastHit=e,this.strike(`flesh`))}enemyHit(e){e===`construct`||e===`sentinel`?this.strike(`crystal`):e===`boss`?(this.strike(`crystal`),this.thump(38,.22,.16)):this.strike(`flesh`)}hurt(){this.playerHurt(14)}playerHurt(e){let t=performance.now();if(t-this.lastHurt<80)return;this.lastHurt=t;let n=Math.min(1,e/28);this.thump(52,.22+n*.22,.16+n*.08),this.noise(.16+n*.1,.28+n*.2,240,`lowpass`,.7,`pink`),this.formant(620+n*80,1180,.14+n*.12,.22+n*.12,95+Math.random()*30),n>.55&&this.formant(480,900,.12,.28,80)}playerDeath(){this.formant(400,780,.22,.7,70),this.osc(60,`sawtooth`,.8,.24,.3,.04),this.noise(.7,.28,180,`lowpass`,.5,`brown`),this.thump(36,.4,.5)}enemyDeath(e){this.atClearLater(),e===`wraith`?(this.formant(780,1600,.16,.45,180),this.osc(420,`sine`,.5,.14,.25),this.noise(.4,.22,700,`bandpass`,.8,`pink`)):e===`sentinel`?(this.osc(880,`square`,.22,.14,.2),this.noise(.3,.28,2200,`highpass`,.7),this.osc(140,`sawtooth`,.28,.12,.4)):e===`construct`?(this.thump(32,.5,.45),this.noise(.4,.4,140,`lowpass`,.5,`brown`),this.click(600,.2),this.osc(90,`sawtooth`,.3,.16,.4)):e===`shade`?(this.noise(.35,.24,320,`bandpass`,1.4,`pink`),this.osc(210,`sine`,.4,.12,.2),this.formant(900,1900,.1,.3,240)):(this.bossRoar(),this.thump(28,.6,.7),this.noise(.8,.45,90,`lowpass`,.4,`brown`),this.osc(55,`sawtooth`,.9,.28,.25))}enemyAttack(e){e===`wraith`?(this.noise(.08,.22,1100,`bandpass`,1.2,`pink`),this.formant(700,1400,.1,.16,160)):e===`sentinel`?(this.osc(540,`square`,.08,.14),this.noise(.07,.22,1900,`bandpass`,1),this.click(2600,.16)):e===`construct`?(this.thump(40,.42,.22),this.noise(.14,.3,200,`lowpass`,.6,`brown`)):e===`shade`?(this.noise(.09,.2,1600,`highpass`,.8,`pink`),this.osc(880,`sine`,.1,.08,.5)):this.bossRoar()}bossRoar(){this.formant(320,640,.22,.7,55),this.osc(48,`sawtooth`,.8,.28,.7,.05),this.noise(.7,.3,180,`lowpass`,.5,`brown`)}explode(){this.thump(38,.55,.42),this.noise(.38,.5,180,`lowpass`,.55,`brown`),this.noise(.18,.28,1400,`highpass`,.7),this.osc(70,`sawtooth`,.3,.16,.4),this.duck(.12,.18)}step(){let e=performance.now();if(e-this.lastStep<90)return;this.lastStep=e;let t=this.r();this.noise(.045,.07+Math.random()*.03,170*t,`lowpass`,.8,`brown`),this.click(900+Math.random()*400,.04)}jump(){this.thump(90,.12,.08),this.noise(.08,.1,400,`bandpass`,.8,`pink`)}land(e=.5){this.thump(58,.12+e*.28,.12+e*.1),this.noise(.08+e*.08,.1+e*.18,220,`lowpass`,.6,`brown`),e>.6&&this.click(700,.08)}pickup(){this.pickupKind(`ammo`)}pickupKind(e){e===`health`?(this.osc(392,`sine`,.16,.14),this.osc(523,`sine`,.22,.12),this.osc(659,`triangle`,.28,.1)):(this.osc(520,`sine`,.1,.12),this.osc(780,`sine`,.16,.1),this.click(2400,.08))}rune(){this.osc(196,`sine`,.4,.16),this.osc(247,`sine`,.5,.12),this.osc(392,`triangle`,.62,.1),this.osc(523,`sine`,.7,.08),this.noise(.5,.1,480,`bandpass`,2,`pink`)}thunder(){this.thump(28,.4,.7),this.noise(.9,.32,90,`lowpass`,.4,`brown`),this.noise(.25,.16,1800,`highpass`,.5)}ui(e){if(e===`deny`){this.osc(110,`square`,.1,.08),this.osc(90,`square`,.14,.06);return}if(e===`claim`){this.rune();return}if(e===`equip`){this.click(1800,.1),this.osc(240,`triangle`,.08,.08);return}if(e===`bag`||e===`open`){this.noise(.12,.12,280,`bandpass`,.8,`pink`),this.osc(160,`sine`,.1,.06);return}if(e===`close`){this.click(900,.07);return}this.osc(e===`map`?330:196,`sine`,.14,.08),this.osc(e===`tree`?262:392,`triangle`,.18,.06)}skill(e,t=``){let n=t||e;e===`fortitude`||n.includes(`fortitude`)?this.skillFortitude():e===`carapace`||n.includes(`carapace`)?this.skillCarapace():e===`surge`||n.includes(`surge`)?this.skillSurge(n.includes(`dual`)):e===`lunge`||n.includes(`lunge`)||n.includes(`dash`)?this.skillLunge():e===`tide`||n.includes(`tide`)?this.skillTide():e===`coil`||n.includes(`coil`)?this.skillCoil():e===`whisper`||n.includes(`whisper`)?this.skillWhisper(n.includes(`final`)):e===`ritual`||n.includes(`rite`)||n.includes(`ritual`)?this.skillRitual():this.rune()}skillFortitude(){this.thump(48,.32,.4),this.osc(98,`sawtooth`,.5,.16,1.4,.04),this.noise(.4,.18,220,`lowpass`,.7,`brown`),this.osc(196,`sine`,.6,.1)}skillCarapace(){this.click(2200,.22),this.osc(880,`triangle`,.28,.14),this.osc(1320,`sine`,.22,.1),this.thump(70,.2,.18),this.noise(.2,.16,2600,`highpass`,.8)}skillSurge(e){this.noise(.16,.32,600,`bandpass`,.7,`pink`),this.osc(80,`sawtooth`,.22,.2,2.4),this.thump(55,.28,.18),e&&(this.noise(.12,.22,1400,`highpass`,.7),this.osc(240,`sine`,.16,.12,.4))}skillLunge(){this.noise(.14,.28,900,`bandpass`,.9,`pink`),this.osc(180,`sine`,.18,.14,.35),this.click(1900,.12)}skillTide(){this.noise(.5,.28,180,`lowpass`,.5,`pink`),this.osc(110,`sine`,.55,.16,.7,.06),this.osc(220,`triangle`,.45,.1,1.3),this.osc(330,`sine`,.4,.08)}skillCoil(){this.osc(740,`square`,.12,.12),this.osc(1480,`sine`,.22,.14,1.8),this.click(3200,.16),this.noise(.1,.12,2400,`bandpass`,2)}skillWhisper(e){this.formant(e?280:420,e?560:880,.18,.7,e?48:70),this.osc(e?36:52,`sine`,.8,.16,.6,.08),this.noise(.7,.16,240,`bandpass`,.8,`pink`),e&&this.osc(98,`sawtooth`,.9,.12,.4)}skillRitual(){this.osc(65,`sawtooth`,.7,.24,.5,.06),this.osc(130,`sine`,.8,.16),this.osc(196,`triangle`,.9,.1),this.osc(392,`sine`,1,.08),this.thump(32,.4,.5),this.noise(.6,.22,140,`lowpass`,.5,`brown`),this.thunder()}skillFail(){this.ui(`deny`)}chargeHum(e){if(!this.ctx||!this.sfx)return;if(e<=.02){this.chargeOn&&this.chargeG&&(this.chargeG.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.04),this.chargeOn=!1);return}if(!this.chargeOsc){let e=this.ctx.createOscillator();e.type=`sawtooth`,e.frequency.value=70;let t=this.ctx.createGain();t.gain.value=1e-4;let n=this.ctx.createBiquadFilter();n.type=`lowpass`,n.frequency.value=800,e.connect(n),n.connect(t),t.connect(this.sfx),e.start(),this.chargeOsc=e,this.chargeG=t}this.chargeOn=!0;let t=this.ctx.currentTime;this.chargeOsc.frequency.setTargetAtTime(70+e*220,t,.05),this.chargeG?.gain.setTargetAtTime(.04+e*.14,t,.05)}resume(){this.ctx?.state===`suspended`&&this.ctx.resume()}dispose(){try{this.drone?.stop(),this.drone2?.stop(),this.tension?.stop(),this.chargeOsc?.stop()}catch{}this.ctx?.close(),this.ctx=null,this.drone=null,this.drone2=null,this.tension=null,this.chargeOsc=null,this.chargeOn=!1}duck(e,t){if(!this.music||!this.ctx)return;let n=this.ctx.currentTime;this.music.gain.setTargetAtTime(Math.max(.04,.2-e),n,.02),this.music.gain.setTargetAtTime(.2,n+t,.12)}atClearLater(){setTimeout(()=>this.clearAt(),80)}},ha=class{cell;map=new Map;all=[];constructor(e=8){this.cell=e}clear(){this.map.clear(),this.all=[]}insert(e){this.all.push(e);let t=this.cell,n=Math.floor(e.minX/t),r=Math.floor(e.maxX/t),i=Math.floor(e.minZ/t),a=Math.floor(e.maxZ/t);for(let t=n;t<=r;t++)for(let n=i;n<=a;n++){let r=`${t},${n}`,i=this.map.get(r);i||(i=[],this.map.set(r,i)),i.push(e)}}rebuild(e){this.map.clear(),this.all=[];for(let t of e)this.insert(t)}query(e,t,n){let r=this.cell,i=Math.floor((e-n)/r),a=Math.floor((e+n)/r),o=Math.floor((t-n)/r),s=Math.floor((t+n)/r),c=new Set,l=[];for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=this.map.get(`${e},${t}`);if(n)for(let e of n)c.has(e)||(c.add(e),l.push(e))}return l}querySegment(e,t,n,r,i){let a=(e+n)*.5,o=(t+r)*.5,s=Math.max(Math.abs(n-e),Math.abs(r-t))*.5+i;return this.query(a,o,s)}};function ga(e,t,n,r){let i=Math.max(r.minX,Math.min(e,r.maxX)),a=Math.max(r.minZ,Math.min(t,r.maxZ)),o=e-i,s=t-a;return o*o+s*s<n*n}function _a(e,t,n,r,i,a,o,s){let c=s.minX-o,l=s.maxX+o,u=s.minY-o,d=s.maxY+o,f=s.minZ-o,p=s.maxZ+o,m=r-e,h=i-t,g=a-n,_=0,v=1,y=[[c,l,e,m],[u,d,t,h],[f,p,n,g]];for(let[e,t,n,r]of y){if(Math.abs(r)<1e-8){if(n<e||n>t)return null;continue}let i=(e-n)/r,a=(t-n)/r;if(i>a){let e=i;i=a,a=e}if(_=Math.max(_,i),v=Math.min(v,a),_>v)return null}return _}function va(e,t,n,r,i,a,o,s,c){let l=1;for(let u of s){if(c?.(u))continue;let s=_a(e,t,n,r,i,a,o,u);s!=null&&(s<.002||s<l&&(l=Math.max(0,s-.002)))}return l}function ya(e,t,n,r,i){let a=e,o=t;for(let e of r){if(i?.(e)||!ga(a,o,n,e))continue;let t=Math.max(e.minX,Math.min(a,e.maxX)),r=Math.max(e.minZ,Math.min(o,e.maxZ)),s=a-t,c=o-r,l=Math.hypot(s,c);if(l<1e-6){let t=a-(e.minX-n),r=e.maxX+n-a,i=e.minZ-n-o,s=e.maxZ+n-o,c=Math.min(t,r,Math.abs(i),s);c===t?a=e.minX-n:c===r?a=e.maxX+n:o=c===Math.abs(i)?e.minZ-n:e.maxZ+n;continue}let u=n-l+.002;a+=s/l*u,o+=c/l*u}return{x:a,z:o}}function ba(e){return e.id!==`ground`&&e.maxY-e.minY>.72}function xa(e,t=1,n=0){return ht(e,t,n).map(e=>new y(e.x,e.y))}function Sa(e,t){let n=e.getAttribute(`position`),r=new Float32Array(n.count*2),i=Math.max(1e-4,t*2);for(let e=0;e<n.count;e++)r[e*2]=(n.getX(e)+t)/i,r[e*2+1]=(n.getY(e)+t)/i;e.setAttribute(`uv`,new xe(r,2))}function Ca(e,t,n,r=!0){let i=new p(xa(e,t)),a=new C(i,{depth:n,bevelEnabled:r,bevelThickness:Math.min(.07,n*.045),bevelSize:Math.min(.05,t*.06),bevelSegments:1,curveSegments:Math.max(e,5)});return a.rotateX(-Math.PI/2),a.computeVertexNormals(),Sa(a,t),a}function wa(e,t){let n=new p(xa(e,t)),r=new u(n);return Sa(r,t),r.rotateX(-Math.PI/2),r.computeVertexNormals(),r}var Ta=class{scene;mapRatio;mapper;shapes=new Map;autoUpdate=!0;shapeNumbers={};boxes=[];constructor(e,t=1){this.scene=e,this.mapRatio=new Te(t),this.mapper=new v(t)}colliders(){return this.boxes}registerCollider(e,t,n,r,i){if(!i)return;let a=t.position;this.boxes=this.boxes.filter(t=>t.id!==e),this.boxes.push({id:e,minX:a.x-n,maxX:a.x+n,minY:a.y,maxY:a.y+r,minZ:a.z-n,maxZ:a.z+n})}createSolidPolygon(e,t,n,r=16720452,i=0,a){return this.spawn(e,`disc`,t,n,.04,r,i,!1,a)}createExtrudedPolygon(e,t,n,r,i=13373747){return this.spawn(e,`extrude`,t,n,r,i,0,!0)}createHoloPolygon(e,t,n,r,i=16720452,a=!0){return this.spawn(e,`holo`,t,n,r,i,0,a)}createTexturedShape(e,t,n,r,i,a=100,o=0,s=0){let c=this.mapper.pictureToWorldRadius(n,r,a,o);return i.wrapS=Pt,i.wrapT=Pt,i.minFilter=Ct,i.magFilter=He,i.generateMipmaps=!0,i.colorSpace=me,this.spawn(e,`disc`,t,c,.04,16777215,s,!1,i)}spawn(e,t,n,r,i,a,o,s,c){this.remove(e);let l=k(n),u=t===`disc`||t===`solid`?wa(n,r):Ca(n,r,i),d=c?new Ue({map:c,side:2,roughness:.4,metalness:.2}):t===`holo`||t===`disc`?x(a,{opacity:t===`disc`?.88:.94,emissive:t===`disc`?.55:.8}):x(a),f=new U(u,d);return f.position.y=o,f.castShadow=!1,f.receiveShadow=!1,f.userData={id:e,sides:n,math:l,radius:r,height:i,kind:t,collide:s},this.shapes.set(e,f),this.shapeNumbers[e]=n,this.scene.add(f),this.registerCollider(e,f,r,Math.max(i,.08),s),f}syncCollider(e){let t=this.shapes.get(e);if(!t)return;let{radius:n,height:r,collide:i}=t.userData;this.registerCollider(e,t,n,r,i)}updateAllGraphics(e){if(!this.autoUpdate)return;let t=performance.now()*.001;for(let[n,r]of this.shapes){let i=this.shapeNumbers[n]??4,a=k(i),o=r.userData.kind;(o===`disc`||o===`solid`)&&(r.rotation.y+=a.interiorAngleDeg/14e3*e);let s=r.material;s&&`emissiveIntensity`in s&&(s.emissiveIntensity=.55+Math.sin(t*2.1+i)*.18+a.triangles/40)}}setShapeNumber(e,t){let n=this.shapes.get(e);if(!n){this.shapeNumbers[e]=Math.max(3,Math.floor(t));return}let r=n.userData,i=n.material.color?.getHex?.()??16720452,{x:a,y:o,z:s}=n.position;this.spawn(e,r.kind,t,r.radius,r.height,i,o,r.collide).position.set(a,o,s),this.syncCollider(e)}placeOnMap(e,t,n,r=100,i=0,a=0){let o=this.shapes.get(e);o&&(o.position.x=this.mapRatio.transform(t,r,i),o.position.z=this.mapRatio.transform(n,r,a),this.syncCollider(e))}drawSolidShapeOnCanvas(e,t,n,r,i,a,o=0){let s=xa(t,i,o);e.beginPath(),e.moveTo(n+s[0].x,r+s[0].y);for(let t=1;t<s.length;t++)e.lineTo(n+s[t].x,r+s[t].y);e.closePath(),e.fillStyle=a,e.fill(),e.strokeStyle=`rgba(125,249,255,0.4)`,e.lineWidth=1.5,e.stroke()}setAutoUpdate(e){this.autoUpdate=e}getShape(e){return this.shapes.get(e)}getAllShapeNumbers(){return{...this.shapeNumbers}}remove(e){let t=this.shapes.get(e);if(!t)return;this.scene.remove(t),t.geometry.dispose();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n.dispose(),this.shapes.delete(e),this.boxes=this.boxes.filter(t=>t.id!==e)}dispose(){for(let e of[...this.shapes.keys()])this.remove(e)}dressPalace(e,t){for(let t=0;t<8;t++){let n=t/8*Math.PI*2;this.createHoloPolygon(`nave-${t}`,7,1.15,2.4,e,!0).position.set(Math.sin(n)*18,0,-12+Math.cos(n)*18),this.syncCollider(`nave-${t}`)}for(let t=0;t<5;t++)this.createSolidPolygon(`rune-disc-${t}`,5+t%3,1.6+t*.15,e,.04).position.set((t-2)*11,.04,42);this.createHoloPolygon(`throne-knot`,8,2.8,1.1,11145506,!0).position.set(0,0,-10),this.syncCollider(`throne-knot`);for(let n of t){let t=n.id===`threshold`?1.8:0;this.createHoloPolygon(`crystal-${n.id}`,6,.42,1.8,e,!0).position.set(n.x+t,0,n.z),this.syncCollider(`crystal-${n.id}`);let r=new s(e,1.4,9,1.6);r.position.set(n.x+t,1.8,n.z),this.scene.add(r);let i=new U(new Ie(.55,.72,24),a(e,.55));i.rotation.x=-Math.PI/2,i.position.set(n.x+t,.06,n.z),this.scene.add(i)}}};function Ea(e,t,n,r,i,a,o){return{minX:e-r/2,maxX:e+r/2,minY:t,maxY:t+i,minZ:n-a/2,maxZ:n+a/2,id:o}}var Da=class{mats;profile;group=new O;colliders=[];hitMeshes=[];pickups=[];spawns=[];guardians=[];gateCollider=null;gateMesh=null;gateOpen=!1;energyMats=[];bobbers=[];rng;swarms=[];swarmMat=null;skyPts=null;galaxyPts=null;emberField=null;wellField=null;domeHint=null;floatInst=null;moon=null;bolts=[];boltT=0;holoGroup=null;holoScan=null;tide=1;emberOn=!1;skySpin=1;constructor(t,n){this.mats=t,this.profile=n,this.rng=Me(e(n.code,`world`))}build(){return this.ground(),this.outerRing(),this.plaza(),this.grandStair(),this.thresholdRift(),this.pathVeins(),this.palace(),this.silhouette(),this.horizonArt(),this.floatRunes(),this.vaelithCourt(),this.rynaraArchive(),this.sanguaraCanals(),this.nyxaraRise(),this.kaelithForge(),this.vesperaHollow(),this.ankhSpire(),this.holoTable(),this.pickupsAndSpawns(),this.skyVeins(),this.milkyWay(),this.bloodMoon(),this.lightningBolts(),this}box(e,t,n,r,i,a,o,s=!0,c){let l=new U(new B(i,a,o),e);return l.position.set(t,n+a/2,r),l.castShadow=!1,l.receiveShadow=!0,this.group.add(l),s&&(this.colliders.push(Ea(t,n,r,i,a,o,c)),this.hitMeshes.push(l)),l}cyl(e,t,n,r,i,a,o,s=8){let c=new U(new K(i,a,o,s),e);return c.position.set(t,n+o/2,r),this.group.add(c),this.colliders.push(Ea(t,n,r,a*1.7,o,a*1.7)),this.hitMeshes.push(c),c}ground(){let e=new L(280,280,48,48),t=e.attributes.position;if(t){for(let e=0;e<t.count;e++)t.setZ(e,Math.sin(t.getX(e)*.03)*.12+Math.sin(t.getY(e)*.03)*.08);t.needsUpdate=!0,e.computeVertexNormals()}let n=new U(e,this.mats.floor);n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.group.add(n)}outerRing(){this.box(this.mats.wall,0,0,-118,236,18,4),this.box(this.mats.wall,0,0,118,236,18,4),this.box(this.mats.wall,-118,0,0,4,18,236),this.box(this.mats.wall,118,0,0,4,18,236)}plaza(){let e=this.mats.column,t=new Fe,n=new K(.85,1.05,9,8),r=new z(n,e,28),i=0,a=[[-14,68],[14,68],[-22,78],[22,78],[-8,88],[8,88],[-32,58],[32,58],[-40,72],[40,72],[-18,48],[18,48]];for(let[e,n]of a)t.position.set(e,4.5,n),t.updateMatrix(),r.setMatrixAt(i++,t.matrix),this.colliders.push(Ea(e,0,n,2.1,9,2.1));r.count=i,this.group.add(r);for(let[e,t]of a.slice(0,6)){let n=new U(new nt(.35,8,6),new q({color:16729122,toneMapped:!1}));n.position.set(e,9.2,t),this.group.add(n);let r=new s(16724753,3.4,22,2);r.position.set(e,8.6,t),this.group.add(r)}for(let[e,t]of[[-14,68],[14,68]]){let n=new U(new K(.9,1.1,9,8),new q({color:3809308,toneMapped:!1}));n.position.set(e,4.5,t),this.group.add(n)}for(let[e,t]of[[-6,72],[6,72],[0,62]])this.runeCircle(e,t,3.2);this.energyRiver(0,88,0,24,2.2),this.energyRiver(-88,8,-24,16,1.8),this.energyRiver(88,8,24,16,1.8),this.energyRiver(0,-22,0,-70,1.8),this.energyRiver(-70,8,-52,-40,1.4)}thresholdRift(){let e=this.box(this.mats.body,0,0,96,40,16,3.2);e.visible=!1;let t=new U(new N(6.5,.22,8,32),this.mats.energy);t.position.set(0,4.2,88),this.group.add(t);let n=new U(new l(6.2,24),new q({color:G.arterial,transparent:!0,opacity:.35,blending:2,depthWrite:!1,side:2}));n.position.set(0,4.2,88),this.group.add(n);let r=new s(G.crimson,7,28,2);r.position.set(0,5,86),this.group.add(r)}pathVeins(){this.energyRiver(0,68,-70,8,1.15),this.energyRiver(0,68,70,8,1.15),this.energyRiver(0,68,-40,-18,.9),this.box(this.mats.wall,-34,0,28,18,2.4,4.5),this.box(this.mats.wall,-38,0,12,10,3.2,8);let e=new U(new L(3.6,90),new q({color:16716083,transparent:!0,opacity:.42,blending:2,depthWrite:!1,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.position.set(0,.08,28),this.group.add(e)}grandStair(){let e=this.mats.wall,t=this.mats.energy;this.box(e,0,0,72,22,.35,22);for(let[n,r,i]of[[62,.35,18],[52,.8,16],[42,1.35,15],[32,1.9,14]])this.box(e,0,r,n,i,.42,10),this.box(t,0,r+.42,n,1.4,.06,10,!1);for(let t of[-9,9])this.box(e,t,0,48,1.2,1.6,40,!1);let n=new s(G.ember,8,36,2);n.position.set(0,8,50),this.group.add(n);let r=new s(G.ember,5,28,2);r.position.set(0,6,36),this.group.add(r)}horizonArt(){let e=this.mats.cardApproach??this.mats.cardStairs;if(e){let t=new U(new L(110,52),e);t.position.set(0,20,-42),this.group.add(t)}if(this.mats.cardStairs){let e=new U(new L(42,26),this.mats.cardStairs);e.position.set(0,13,-28),this.group.add(e)}if(this.mats.portraitAnkh){let e=new U(new L(6,8),this.mats.portraitAnkh);e.position.set(-11,8,20.6),this.group.add(e);let t=e.clone();t.position.set(11,8,20.6),this.group.add(t)}}runeCircle(e,t,n){let r=new U(new N(n,.08,8,32),this.mats.energy);r.rotation.x=Math.PI/2,r.position.set(e,.08,t),this.group.add(r)}energyRiver(e,t,n,r,i){let a=n-e,o=r-t,s=new U(new L(i,Math.hypot(a,o)),this.mats.energy);s.rotation.x=-Math.PI/2,s.rotation.z=Math.atan2(a,o),s.position.set((e+n)/2,.06,(t+r)/2),this.group.add(s),this.mats.energy instanceof q&&this.energyMats.push(this.mats.energy)}palace(){let e=this.mats.wall,t=this.mats.column,n=this.mats.energy,r=3.2;this.box(e,-18,0,1,r,16,46),this.box(e,18,0,1,r,16,46),this.box(e,0,0,-20,39,16,r),this.box(e,-12.5,0,22,14,16,r),this.box(e,12.5,0,22,14,16,r);let i=this.box(n,0,0,22,8.5,11,.6,!0,`gate`);this.gateMesh=i,this.gateCollider=this.colliders[this.colliders.length-1]??null;let a=new U(new L(10,14),new q({color:G.arterial,transparent:!0,opacity:.55,blending:2,depthWrite:!1,side:2}));a.position.set(0,7,22.4),this.group.add(a);for(let[e,n]of[[-18,22],[18,22],[-18,-20],[18,-20]]){this.cyl(t,e,0,n,1.6,2,22,8);let r=new U(new d(3.2,6,8),this.mats.ember);r.position.set(e,25,n),this.group.add(r)}this.box(e,0,0,22.4,9.4,1.2,2.4,!1);let o=new U(new N(5.2,.45,8,18,Math.PI),this.mats.ember);o.position.set(0,10.4,22),o.rotation.z=Math.PI,this.group.add(o);for(let e of[-10,0,10])this.cyl(t,e,0,-4,.7,.85,12,8);this.box(t,0,0,-16.5,7,1.1,4.2),this.box(t,0,1.1,-17.6,4.4,3.4,1.2),this.runeCircle(0,-14,4.5),this.billboard(`cardThrone`,0,8,-19.2,12,10,0),this.billboard(`portraitOrigin`,-8,6.2,-18.4,4.2,6.2,0);let c=new s(G.crimson,5.5,42,2);c.position.set(0,7,-8),this.group.add(c);let l=new s(G.arterial,7,48,2);l.position.set(0,8,22),this.group.add(l)}silhouette(){let e=this.profile.spireCount,t=this.mats.body;for(let n=0;n<e;n++){let r=14+this.rng()*24,i=5+Math.floor(this.rng()*3),a=n/e*Math.PI*2+this.rng()*.4,o=20+this.rng()*16,s=Math.cos(a)*o,c=-42+Math.sin(a)*o*.28-this.rng()*10,l=new U(new K(.5+this.rng()*.8,1.3+this.rng()*1.3,r,i),t);l.position.set(s,r/2,c),l.rotation.y=this.rng()*Math.PI,this.group.add(l)}let n=new s(G.arterial,3.8+this.profile.glow,90,2);n.position.set(0,22,-28),this.group.add(n)}floatRunes(){let e=new Fe,t=this.profile.floatRunes,n=new kt(.35,0),r=new z(n,this.mats.ember,t);for(let n=0;n<t;n++){let i=n/t*Math.PI*2+this.rng(),a=20+this.rng()*48;e.position.set(Math.cos(i)*a,4+this.rng()*14,Math.sin(i)*a*.7+8),e.rotation.set(this.rng()*.6,this.rng()*Math.PI,this.rng()*.4),e.scale.setScalar(.5+this.rng()*this.profile.runeScale),e.updateMatrix(),r.setMatrixAt(n,e.matrix)}r.instanceMatrix.setUsage(Ht),this.group.add(r),this.floatInst=r}vaelithCourt(){let e=this.mats.ember;for(let[t,n,r]of[[0,-82,14],[12,-74,9],[-14,-76,10],[18,-90,8],[-16,-92,11],[8,-96,7],[-6,-70,8],[22,-82,9]]){this.cyl(e,t,0,n,.45,1.1,r,6);let i=new s(G.ember,2.2,16,2);i.position.set(t,r*.7,n),this.group.add(i)}this.runeCircle(0,-82,6);let t=new s(G.ember,6,28,2);t.position.set(0,4,-82),this.group.add(t);let n=new q({color:G.ember,transparent:!0,opacity:.42,blending:2,depthWrite:!1});this.emberField=new U(new L(34,34),n),this.emberField.rotation.x=-Math.PI/2,this.emberField.position.set(0,.14,-82),this.emberField.visible=!1,this.group.add(this.emberField),this.billboard(`cardVaelith`,0,10,-96,16,10,0),this.billboard(`portraitVaelith`,6,4.2,-80,3.2,5.4,0);for(let[e,t]of[[8,-68],[-10,-64],[16,-86],[-20,-78]])this.box(this.mats.column,e,0,t,2.4,1.1,3.2)}rynaraArchive(){for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=11+e%3*3,r=-78+Math.cos(t)*n,i=Math.sin(t)*n,a=7+e%4*2.4;this.box(this.mats.column,r,0,i,2,a,2);let o=new U(new L(1.3,a*.7),this.mats.energy);o.position.set(r+1.1,a*.45,i),o.rotation.y=t+Math.PI/2,this.group.add(o)}this.box(this.mats.body,-78,1.4,0,3.6,2.2,3.6,!1),this.runeCircle(-78,0,5);let e=new s(G.crimson,3.4,24,2);e.position.set(-78,5,0),this.group.add(e),this.billboard(`cardRynara`,-96,9,0,14,10,Math.PI/2),this.billboard(`portraitRynara`,-76,4.4,8,3.2,5.4,Math.PI/2)}sanguaraCanals(){this.energyRiver(52,-18,96,-18,4.2),this.energyRiver(52,18,96,18,4.2),this.energyRiver(74,-22,74,26,3.4),this.energyRiver(58,0,92,0,3);let e=new U(new L(48,48),this.mats.water);e.rotation.x=-Math.PI/2,e.position.set(76,.04,2),this.group.add(e);for(let e of[-18,18,0])this.box(this.mats.wall,64,0,e,16,.5,1.4,!1);this.box(this.mats.body,80,0,4,8,.55,8),this.box(this.mats.wall,72,.2,-8,10,.35,1.6),this.box(this.mats.wall,88,.2,14,10,.35,1.6);for(let[e,t]of[[68,-10],[90,16],[70,14]])this.cyl(this.mats.ember,e,0,t,.18,.35,2.4,4);this.runeCircle(80,4,5);let t=new s(14834250,4,26,2);t.position.set(80,4,4),this.group.add(t),this.billboard(`cardSanguara`,98,8,4,14,10,-Math.PI/2),this.billboard(`portraitSanguara`,78,4.2,12,3.2,5.4,-Math.PI/2)}nyxaraRise(){for(let[e,t,n,r]of[[-40,1.2,-18,8],[-48,3.4,-30,7],[-58,5.8,-40,7],[-52,8.4,-52,9],[-42,6.6,-44,6],[-62,7.2,-28,5]])this.box(this.mats.wall,e,t,n,r,.5,r),this.runeCircle(e,n,r*.35);for(let[e,t,n,r,i,a]of[[-40,1.7,-18,-48,3.9,-30],[-48,3.9,-30,-58,6.3,-40],[-58,6.3,-40,-52,8.9,-52],[-52,8.9,-52,-42,7.1,-44]]){let o=r-e,s=a-n,c=Math.hypot(o,s),l=new U(new B(1.4,.18,c),this.mats.energy);l.position.set((e+r)/2,(t+i)/2,(n+a)/2),l.rotation.y=Math.atan2(o,s),l.rotation.x=Math.atan2(i-t,c)*.4,this.group.add(l),this.colliders.push(Ea((e+r)/2,(t+i)/2-.2,(n+a)/2,1.6,.5,c))}let e=new s(8930559,3.6,22,2);e.position.set(-52,12,-52),this.group.add(e);let t=new q({color:6689279,transparent:!0,opacity:.28,blending:2,depthWrite:!1,side:2});this.wellField=new U(new l(7,24),t),this.wellField.rotation.x=-Math.PI/2,this.wellField.position.set(-52,8.95,-52),this.wellField.visible=!1,this.group.add(this.wellField),this.billboard(`cardNyxara`,-52,14,-62,14,10,0),this.billboard(`portraitNyxara`,-48,11.2,-50,3,5.2,0),this.billboard(`portraitNyxStand`,-62,10.4,-36,3.2,5.4,Math.PI/3)}kaelithForge(){let e=this.mats.ember;for(let[t,n,r]of[[78,68,9],[88,62,7],[70,76,8],[86,78,6],[68,60,7]]){this.cyl(e,t,0,n,.4,1,r,6);let i=new s(G.ember,2,14,2);i.position.set(t,r*.65,n),this.group.add(i)}this.box(this.mats.column,78,0,68,5.4,1.1,4.2),this.box(this.mats.wall,78,1.1,68,3.2,.7,1.6),this.runeCircle(78,68,5.5),this.energyRiver(40,68,70,68,1.3),this.energyRiver(78,40,78,62,1.1);let t=new s(G.ember,5.2,24,2);t.position.set(78,5,68),this.group.add(t)}vesperaHollow(){for(let e=0;e<7;e++){let t=e/7*Math.PI*2,n=8+e%2*3,r=-78+Math.cos(t)*n,i=68+Math.sin(t)*n;this.box(this.mats.body,r,0,i,1.6,4.4+e%3,1.6)}this.runeCircle(-78,68,6);let e=new U(new l(5.2,20),new q({color:2228275,transparent:!0,opacity:.55,blending:2,depthWrite:!1,side:2}));e.rotation.x=-Math.PI/2,e.position.set(-78,.12,68),this.group.add(e),this.energyRiver(-40,68,-70,68,1.2),this.energyRiver(-78,40,-78,60,1);let t=new s(6693546,3.4,20,2);t.position.set(-78,4.2,68),this.group.add(t)}ankhSpire(){for(let[e,t,n,r]of[[72,.4,-64,8],[78,2.2,-70,7],[84,4.4,-76,6],[78,6.8,-82,7]])this.box(this.mats.wall,e,t,n,r,.45,r);this.cyl(this.mats.ember,78,7.2,-82,.35,.7,8,6);let e=new U(new N(1.8,.18,8,20),this.mats.energy);e.position.set(78,16.4,-82),this.group.add(e),this.box(this.mats.energy,78,12.4,-82,.35,3.6,.35,!1),this.box(this.mats.energy,78,13.6,-82,2.6,.22,.22,!1),this.runeCircle(78,-72,5),this.energyRiver(50,-72,70,-72,1.2);let t=new s(G.ankh,4.2,22,2);t.position.set(78,14,-82),this.group.add(t)}holoTable(){let e=new O;e.position.set(10,0,58);let t=new U(new K(2.4,2.8,.7,12),this.mats.column);t.position.y=.35,e.add(t);let n=new U(new l(2.1,32),a(16716100,.38));n.rotation.x=-Math.PI/2,n.position.y=1.15,e.add(n),this.holoScan=n;let r=new U(new N(2.05,.05,8,32),this.mats.energy);r.rotation.x=Math.PI/2,r.position.y=1.16,e.add(r);let i=[[0,0,.55,7],[0,-.9,.35,5],[-.85,0,.3,6],[.85,0,.3,6],[.85,.75,.28,8],[-.85,.75,.28,5],[.85,-.8,.4,6]],o=x(16729190,{opacity:.82,emissive:.9});for(let[t,n,r,a]of i){let i=new p(xa(a,.11)),s=new C(i,{depth:r,bevelEnabled:!1});s.rotateX(-Math.PI/2);let c=new U(s,o);c.position.set(t,1.16,n),e.add(c)}let c=new s(G.arterial,2.4,12,2);c.position.set(0,1.8,0),e.add(c),this.group.add(e),this.holoGroup=e,this.colliders.push(Ea(10,0,58,4.4,.8,4.4,`holo`))}billboard(e,t,n,r,i,a,o=Math.PI){let s=this.mats[e];if(!s)return;let c=new U(new L(i,a),s);c.position.set(t,n,r),c.rotation.y=o,this.group.add(c)}pickupsAndSpawns(){this.addRune(`vaelith`,0,1.15,-82),this.addRune(`rynara`,-78,1.15,0),this.addRune(`sanguara`,80,1.15,4),this.addRune(`nyxara`,-52,9.6,-52),this.addRune(`eryndra`,0,2.3,-15.2),this.guardians=[{name:`vaelith`,x:6,y:0,z:-78},{name:`rynara`,x:-72,y:0,z:8},{name:`sanguara`,x:74,y:0,z:10},{name:`nyxara`,x:-46,y:8.4,z:-48},{name:`eryndra`,x:0,y:0,z:-10},{name:`aelith`,x:0,y:0,z:-8}];for(let[e,t,n]of[[10,.5,70],[-12,.5,64],[40,.5,10],[-44,.5,-8],[6,.5,-50],[24,.5,-30],[-48,4,-30],[64,.5,-18],[12,.5,-90],[-16,.5,-90],[90,.5,-16],[8,1.4,52],[-8,1.4,42],[-70,.5,8],[78,1.6,68],[88,.5,62],[-78,.5,68],[-70,.5,74],[78,7.4,-82],[72,1,-64]])this.addCrate(`ammo`,e,t,n);for(let[e,t,n]of[[0,.5,62],[-30,.5,20],[28,.5,-12],[0,1.6,-12],[-52,9,-52],[80,1.1,4],[0,.5,-82],[-78,.5,4],[78,1.2,74],[-78,.5,62],[84,4.9,-76]])this.addCrate(`health`,e,t,n);let e=(e,t,n,r,i)=>{for(let a=0;a<r;a++){let o=a/r*Math.PI*2+.4;this.spawns.push({x:e+Math.cos(o)*n+(this.rng()-.5)*3.2,z:t+Math.sin(o)*n+(this.rng()-.5)*3.2,kind:i})}};e(0,12,14,3,`wraith`),e(0,-82,14,5,`wraith`),e(-78,0,12,4,`sentinel`),e(80,4,12,4,`sentinel`),e(-10,-40,6,2,`shade`),e(-52,-48,8,3,`shade`),e(0,-6,8,3,`construct`),e(0,48,10,2,`shade`),e(78,68,8,3,`construct`),e(-78,68,8,3,`shade`),e(78,-74,7,2,`sentinel`),this.spawns.push({x:18,z:68,kind:`shade`},{x:-20,z:66,kind:`shade`}),this.spawns.push({x:8,z:36,kind:`wraith`},{x:-8,z:36,kind:`wraith`});for(let e=0;e<this.profile.extraWraiths;e++){let e=this.rng()*Math.PI*2,t=16+this.rng()*22;this.spawns.push({x:Math.cos(e)*t,z:8+Math.sin(e)*t*.5,kind:`wraith`})}for(let e=0;e<this.profile.extraShades;e++){let e=this.rng()*Math.PI*2;this.spawns.push({x:Math.cos(e)*22,z:Math.sin(e)*18,kind:`shade`})}}addRune(e,t,n,r){let i=Math.hypot(t,r)||1;this.livingPillar(t+t/i*2.15,r+r/i*2.15,Math.max(0,n-1.15),e);let a=new O,o=this.profile.runeScale,c=new U(new kt(.55*o,0),this.mats.ember),l=new U(new N(.8*o,.06,6,20),this.mats.energy);l.rotation.x=Math.PI/2,a.add(c,l),a.position.set(t,n,r),this.group.add(a);let u=new s(wt[e]??G.crimson,1.6+this.profile.glow,10,2);a.add(u),this.bobbers.push({o:a,y:n,p:this.rng()*Math.PI*2}),this.pickups.push({id:`rune-${e}`,kind:`rune`,name:e,mesh:a,taken:!1,light:u}),this.emberSwarm(t,n,r,`rune-${e}`,96+Math.floor(this.profile.glow*55))}livingPillar(e,t,n,r){let i=7.6+this.rng()*1.4,a=new U(new B(1.85,i,1.85),this.mats.body);a.position.set(e,n+i/2,t),this.group.add(a),this.hitMeshes.push(a),this.colliders.push(Ea(e,n,t,1.9,i,1.9));let o=`portrait${r[0].toUpperCase()}${r.slice(1)}`,c=this.mats[o]??this.mats.energy,l=new U(new L(1.45,i*.78),c);l.position.set(e,n+i*.48,t+.96),this.group.add(l);let u=new s(wt[r]??G.arterial,1.4+this.profile.glow*.6,14,2);u.position.set(e,n+i*.6,t),this.group.add(u),this.bobbers.push({o:a,y:n+i/2,p:this.rng()*Math.PI*2}),this.bobbers.push({o:l,y:n+i*.48,p:this.rng()*Math.PI*2})}addCrate(e,t,n,r){let i=e===`ammo`?this.mats.ember:this.mats.column,a=new U(new B(.7,.45,.7),i);a.position.set(t,n,r),this.group.add(a),this.bobbers.push({o:a,y:n,p:this.rng()*6}),this.pickups.push({id:`${e}-${t}-${r}`,kind:e,mesh:a,taken:!1})}emberSwarm(e,t,n,r,i){this.swarmMat||=new _e({color:G.arterial,size:.18+this.profile.glow*.08,transparent:!0,opacity:.88,blending:2,depthWrite:!1,sizeAttenuation:!0});let a=new Float32Array(i*3),o=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=(this.rng()-.5)*4.6,a[e*3+1]=this.rng()*11,a[e*3+2]=(this.rng()-.5)*4.6,o[e*3]=(this.rng()-.5)*.42,o[e*3+1]=.62+this.rng()*.9,o[e*3+2]=(this.rng()-.5)*.42;let s=new zt;s.setAttribute(`position`,new At(a,3));let c=new Mt(s,this.swarmMat);c.position.set(e,t-.4,n),this.group.add(c),this.swarms.push({pts:c,vel:o,origin:new A(e,t,n),alive:!0,id:r})}skyVeins(){let e=new Float32Array(720);for(let t=0;t<240;t++)e[t*3]=(this.rng()-.5)*180,e[t*3+1]=18+this.rng()*55,e[t*3+2]=(this.rng()-.5)*180-20;let t=new zt;t.setAttribute(`position`,new At(e,3)),this.skyPts=new Mt(t,new _e({color:G.ankh,size:.32,transparent:!0,opacity:.55,blending:2,depthWrite:!1,sizeAttenuation:!0})),this.group.add(this.skyPts)}bloodMoon(){let e=new q({color:16720452,fog:!1,toneMapped:!1}),t=new U(new nt(32,28,18),e);t.position.set(-48,58,-72),this.group.add(t);let n=new U(new nt(36,16,12),new q({color:16711731,transparent:!0,opacity:.18,blending:2,depthWrite:!1,fog:!1,side:1}));n.position.copy(t.position),this.group.add(n),this.moon=t}lightningBolts(){this.bolts=[];for(let e=0;e<3;e++){let t=new L(1.4,48),n=new q({color:16737928,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1,side:2}),r=new U(t,n);r.position.set((e-1)*28,36,-70-e*18),r.rotation.z=(e-1)*.12,this.group.add(r),this.bolts.push(r)}}flashLightning(e){if(this.boltT-=1/60,this.boltT<=0&&Math.random()<.012){this.boltT=.12+Math.random()*.1;let e=this.bolts[Math.floor(Math.random()*this.bolts.length)];e&&(e.position.x=(Math.random()-.5)*90,e.position.z=-40-Math.random()*80,e.rotation.y=Math.random()*.4,e.material.opacity=.85)}for(let e of this.bolts){let t=e.material;t.opacity>0&&(t.opacity=Math.max(0,t.opacity-.08))}if(this.moon){let t=1+Math.sin(e*.35)*.03;this.moon.scale.setScalar(t)}}milkyWay(){let e=this.profile.galaxyCount,t=new Float32Array(e*3),n=new Float32Array(e*3);for(let r=0;r<e;r++){let e=90+this.rng()*240,i=this.rng()*Math.PI*2+Math.floor(this.rng()*3)*2.1+e*.012,a=(this.rng()-.5)*.55;t[r*3]=Math.cos(i)*e*Math.cos(a),t[r*3+1]=72+Math.sin(a)*e*.28+this.rng()*40,t[r*3+2]=Math.sin(i)*e*Math.cos(a)-40;let o=this.rng();n[r*3]=1,n[r*3+1]=o<.7?.02+o*.12:.55,n[r*3+2]=o<.7?.14+o*.12:.04}let r=new zt;r.setAttribute(`position`,new At(t,3)),r.setAttribute(`color`,new At(n,3)),this.galaxyPts=new Mt(r,new _e({vertexColors:!0,size:Math.min(.38,this.profile.galaxySize*.45),transparent:!0,opacity:.42,blending:2,depthWrite:!1,sizeAttenuation:!0})),this.group.add(this.galaxyPts)}quenchRune(e){let t=`rune-${e}`;for(let e of this.swarms)e.id===t&&(e.alive=!1)}gift(e,t,n,r=.5){this.addCrate(e,t,r,n)}setDetail(e){this.skyPts&&(this.skyPts.visible=e),this.galaxyPts&&(this.galaxyPts.visible=e)}syncMoment(e){this.emberOn=e.ember,this.tide=e.tide>0?-1.8:1,this.emberField&&(this.emberField.visible=e.ember),this.wellField&&(this.wellField.visible=e.jump>1.4),this.domeHint&&(this.domeHint.visible=e.resist>0);let t=this.mats.energy;t instanceof q&&(t.opacity=e.night>1.8?.45:.92)}setGateOpen(e){this.gateOpen=e,this.gateMesh&&(this.gateMesh.visible=!e),this.gateCollider&&(this.gateCollider.maxY=e?-1:11)}getZone(e,t,n){return t>4&&e<-32&&n<-18?{id:`nyxara`,name:`The Night Ascendant`}:Math.abs(e)<20&&n>-22&&n<24?{id:`eryndra`,name:`The Eternal Throne`}:e>52&&n<-55?{id:`ankh-spire`,name:`Ankh Spire`}:e>52&&n>48?{id:`kaelith`,name:`Kaelith Forge`}:e<-52&&n>48?{id:`vespera`,name:`Vespera Hollow`}:n<-60?{id:`vaelith`,name:`Court of the First Flame`}:e<-58?{id:`rynara`,name:`The Rune Archive`}:e>58?{id:`sanguara`,name:`Blood Canals`}:n>50?{id:`plaza`,name:`The Threshold`}:n>22?{id:`stair`,name:`Grand Staircase`}:{id:`approach`,name:`Palace Approach`}}update(e){for(let t of this.bobbers)t.o.position.y=t.y+Math.sin(e*1.6+t.p)*.16,t.o.rotation.y=e*.7+t.p;let t=this.mats.energy;if(t instanceof q&&t.map&&(t.map.offset.y=e*.12*this.tide%1),this.emberField){let t=this.emberField.material;t.opacity=.28+Math.sin(e*6)*.14}if(this.wellField){this.wellField.rotation.z=e*.7;let t=this.wellField.material;t.opacity=.18+Math.sin(e*2.2)*.1}if(this.floatInst&&(this.floatInst.rotation.y=e*.04*this.skySpin),this.skyPts){this.skyPts.rotation.y=e*.012;let t=this.skyPts.material;t.opacity=.4+Math.sin(e*1.3)*.18}if(this.galaxyPts&&(this.galaxyPts.rotation.y=e*.008*this.skySpin),this.holoGroup&&(this.holoGroup.rotation.y=e*.28),this.holoScan){let t=this.holoScan.material;t.opacity=.22+Math.sin(e*4.2)*.1}let n=1/60;for(let t of this.swarms){let r=t.pts.geometry.getAttribute(`position`),i=r.array,a=t.pts.material;if(!t.alive){a.opacity=Math.max(0,a.opacity-.02),t.pts.visible=a.opacity>.02;continue}for(let a=0;a<r.count;a++){let r=a*3;i[r]=(i[r]??0)+(t.vel[r]??0)*n+Math.sin(e*2+a)*.008,i[r+1]=(i[r+1]??0)+(t.vel[r+1]??0)*n,i[r+2]=(i[r+2]??0)+(t.vel[r+2]??0)*n+Math.cos(e*1.7+a)*.008,(i[r+1]??0)>12&&(i[r]=(this.rng()-.5)*4.6,i[r+1]=0,i[r+2]=(this.rng()-.5)*4.6)}r.needsUpdate=!0}}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose()})}},Oa={value:0},ka={value:4},Aa={floor:{color:13153448,crack:16718362,glow:1.55,scale:2.6,displace:0,metal:.18,rough:.68,emis:.38},wall:{color:12100764,crack:16720435,glow:1.35,scale:3.4,displace:0,metal:.22,rough:.58,emis:.32},column:{color:13678768,crack:16724804,glow:1.65,scale:4.2,displace:.004,metal:.28,rough:.48,emis:.4},armor:{color:2758684,crack:16718378,glow:1.9,scale:6.4,displace:.006,metal:.78,rough:.28,emis:.55},blade:{color:3803664,crack:16711731,glow:2.6,scale:8.2,displace:.003,metal:.84,rough:.18,emis:1.05},ember:{color:16729088,crack:16737826,glow:2.8,scale:5.4,displace:.005,metal:.22,rough:.28,emis:1.5}},ja=`
uniform float uTime;
uniform float uCrackScale;
uniform float uOctaves;
uniform vec3 uCrackColor;
uniform float uGlowIntensity;
varying vec3 vCrystalPos;

float hashCr(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123); }
float noiseCr(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hashCr(i), hashCr(i + vec3(1,0,0)), f.x),
                 mix(hashCr(i + vec3(0,1,0)), hashCr(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hashCr(i + vec3(0,0,1)), hashCr(i + vec3(1,0,1)), f.x),
                 mix(hashCr(i + vec3(0,1,1)), hashCr(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbmCr(vec3 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 5; i++) {
    if (float(i) >= uOctaves) break;
    v += a * noiseCr(p); p = p * 2.11 + 1.7; a *= 0.5;
  }
  return v;
}
`;function Ma(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);if(!n)return t;let r=e===`armor`||e===`blade`?`#14080a`:e===`ember`?`#3a0c08`:`#2a1614`,i=e===`armor`||e===`blade`?`#1c0c10`:`#4a2a24`;n.fillStyle=r,n.fillRect(0,0,256,256);for(let e=0;e<48;e++){let t=e*47%256,r=e*89%256;n.fillStyle=i,n.globalAlpha=.18+e%5*.04,n.fillRect(t,r,18+e%12,10+e%8)}n.globalAlpha=1,n.strokeStyle=e===`ember`?`#ff6622`:`#ff1a2a`,n.lineWidth=e===`blade`?1.4:2.2,n.globalCompositeOperation=`lighter`;for(let e=0;e<14;e++){n.beginPath();let t=e*37%256,r=0;for(n.moveTo(t,r);r<256;)t+=Math.sin((e+1)*1.7+r*.04)*18,r+=18,n.lineTo(t,r);n.stroke()}n.globalCompositeOperation=`source-over`,n.globalAlpha=.35,n.fillStyle=`#0a0406`;for(let e=0;e<30;e++)n.fillRect(e*53%256,e*97%256,6,6);return t}function Na(e){let t=Aa[e.kind],n=new Ue({color:e.color??t.color,map:e.map??null,roughness:t.rough,metalness:t.metal,emissive:new R(e.crack??t.crack),emissiveIntensity:t.emis,envMapIntensity:.7,fog:!0}),r=new R(e.crack??t.crack),i=e.glow??t.glow,a=e.scale??t.scale,o=e.displace??t.displace;return n.onBeforeCompile=e=>{e.uniforms.uTime=Oa,e.uniforms.uCrackScale={value:a},e.uniforms.uOctaves=ka,e.uniforms.uCrackColor={value:r},e.uniforms.uGlowIntensity={value:i},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform float uTime;
      varying vec3 vCrystalPos;`),e.vertexShader.includes(`#include <begin_vertex>`)&&(e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed += objectNormal * (sin(position.x * 11.0 + position.y * 7.0 + uTime * 0.45) * ${o.toFixed(5)});
        vec4 crystalWorld = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          crystalWorld = batchingMatrix * crystalWorld;
        #endif
        #ifdef USE_INSTANCING
          crystalWorld = instanceMatrix * crystalWorld;
        #endif
        vCrystalPos = (modelMatrix * crystalWorld).xyz;`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      ${ja}`),e.fragmentShader.includes(`#include <opaque_fragment>`)&&(e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
        vec3 crPos = vCrystalPos * uCrackScale;
        float warp = fbmCr(crPos * 0.55 + uTime * 0.05);
        float crN = fbmCr(crPos + warp * 1.8 + vec3(0.0, uTime * 0.07, 0.0));
        float cracks = pow(smoothstep(0.40, 0.62, crN), 2.4);
        float pulse = 0.62 + 0.38 * sin(uTime * 2.6);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uCrackColor, cracks * 0.45);
        gl_FragColor.rgb += uCrackColor * cracks * uGlowIntensity * pulse * 0.38;`))},n.customProgramCacheKey=()=>`crystal-v3-${e.kind}-${o}`,n}function Pa(e,t){Oa.value=e}function Fa(e){ka.value=e>=1080?3:e>=720?2:1}function Ia(e){return Na({kind:`armor`,color:2758684,crack:e?.ember??16718362,glow:e?.glow??1.8})}function La(e=16718362){return Na({kind:`blade`,crack:e,glow:2.5})}function Ra(){Oa.value=0}var za=new Map;function Ba(e){return{plate:Ia({ember:e,glow:1.7}),dark:Ia({ember:2228232,glow:.8}),glow:La(e),gold:new Ue({color:11569738,metalness:.88,roughness:.28,emissive:3807240,emissiveIntensity:.45}),visorGlow:new Ue({color:e,emissive:e,emissiveIntensity:1.8,roughness:.22,metalness:.4}),cloth:new Ue({color:1705224,roughness:.72,metalness:.08,emissive:e,emissiveIntensity:.22})}}function Va(e){let t=String(e>>>0),n=za.get(t);return n||(n=Ba(e),za.set(t,n)),n}function Ha(e){return e===`vaelith`||e===`wraith`?16729088:e===`rynara`?13934615:e===`sanguara`?9109504:e===`nyxara`||e===`shade`?6697898:e===`eryndra`?12852794:e===`aelith`||e===`boss`?16716100:e===`construct`?8930372:16718362}function Ua(e,t){return e.castShadow=!1,e.receiveShadow=!0,t.add(e),e}function Wa(e={}){let t=e.ember??Ha(e.kind),n=e.detail??`high`,r=n===`high`?8:5,i=new O;i.scale.setScalar(e.scale??1);let{plate:a,dark:o,glow:s,gold:c,visorGlow:u,cloth:f}=Va(t),p=new O;p.position.y=.92,i.add(p),Ua(new U(new B(.38,.22,.22),a),p).position.y=.02,Ua(new U(new B(.46,.08,.26),c),p).position.y=.14;let m=new U(new B(.5,.42,.18),f);m.position.set(0,-.28,-.04),p.add(m);let h=new O;if(h.position.y=1.28,i.add(h),Ua(new U(new B(.46,.48,.28),a),h),Ua(new U(new B(.18,.34,.06),s),h).position.set(0,.02,.16),Ua(new U(new B(.52,.08,.3),c),h).position.y=.22,n===`high`){Ua(new U(new B(.12,.2,.08),a),h).position.set(-.16,-.02,.14),Ua(new U(new B(.12,.2,.08),a),h).position.set(.16,-.02,.14),Ua(new U(new B(.5,.06,.32),a),h).position.y=-.22;let e=new U(new B(.06,.36,.04),u);e.position.set(0,.02,.17),h.add(e)}let g=e=>{let t=new O;t.position.set(e*.3,1.42,0);let n=new U(new nt(.13,r,6,0,Math.PI*2,0,Math.PI*.7),a);n.scale.set(1.15,.7,1.05),n.position.set(e*.04,.02,0),t.add(n);let o=new U(new K(.055,.07,.32,r),a);o.position.y=-.2,t.add(o);let s=new O;s.position.y=-.36;let c=new U(new K(.045,.055,.3,r),a);return c.position.y=-.14,s.add(c),t.add(s),i.add(t),{g:t,lower:s}},_=g(-1),v=g(1),y=new Fe;y.position.set(0,-.3,-.02),v.lower.add(y);let b=e=>{let t=new O;t.position.set(e*.12,.78,0);let n=new U(new K(.07,.08,.38,r),a);n.position.y=-.18,t.add(n);let s=new O;s.position.y=-.38;let c=new U(new K(.055,.07,.4,r),a);c.position.y=-.18,s.add(c);let l=new U(new B(.12,.08,.22),o);return l.position.set(0,-.4,.04),s.add(l),t.add(s),i.add(t),{g:t,shin:s}},x=b(-1),S=b(1),C=new O;C.position.y=1.62,i.add(C),Ua(new U(new nt(.145,r+2,r),a),C);let w=new U(new nt(.16,r+2,8,0,Math.PI*2,0,Math.PI*.58),a);w.position.y=.02,C.add(w);let T=new O;T.position.set(0,0,.12),C.add(T),Ua(new U(new B(.2,.07,.04),u),T);let E=new U(new B(.22,.03,.02),new q({color:t,toneMapped:!1}));E.position.set(0,0,.03),T.add(E);let D=new q({map:e.face??null,color:e.face?16777215:t,toneMapped:!1,transparent:!0,opacity:e.face?.92:.35});e.face&&(e.face.colorSpace=me,e.face.wrapS=e.face.wrapT=Pt,e.face.anisotropy=8);let k=new U(new l(.07,16),D);if(k.position.set(0,.01,.03),T.add(k),e.crown!==!1&&n===`high`){for(let e=0;e<7;e++){let t=new U(new d(.016,.14+(e===3?.12:e%2?.04:0),5),s),n=e/6*1-.5;t.position.set(Math.sin(n)*.11,.16,Math.cos(n)*.09),t.rotation.z=-n*.55,C.add(t)}let e=new U(new N(.13,.018,6,12),u);e.rotation.x=Math.PI/2,e.position.y=.08,C.add(e)}let A=[];if(e.cape!==!1&&n===`high`)for(let e=0;e<6;e++){let t=new U(new B(.14-e*.008,.92,.028),f);t.position.set((e-2.5)*.07,1.02,-.2),t.userData.baseY=t.position.y,i.add(t),A.push(t)}let j=e.weapon??`greatsword`;if(j===`greatsword`){let e=new U(new B(.045,.05,1.12),s);e.position.set(0,0,-.58),y.add(e);let n=new U(new B(.018,.018,1.08),new q({color:t,toneMapped:!1}));n.position.set(0,.03,-.58),y.add(n);let r=new U(new K(.022,.028,.18,6),c);r.rotation.x=Math.PI/2,r.position.set(0,0,.06),y.add(r);let i=new U(new B(.26,.04,.045),c);i.position.set(0,0,-.04),y.add(i)}else if(j===`hammer`){let e=new U(new K(.02,.024,.7,6),o);e.rotation.x=Math.PI/2,e.position.z=-.28,y.add(e);let t=new U(new B(.22,.22,.16),s);t.position.set(0,.02,-.62),y.add(t)}else if(j===`staff`){let e=new U(new K(.018,.022,1.05,6),c);e.rotation.x=Math.PI/2,e.position.z=-.4,y.add(e),y.add(new U(new kt(.09,0),s)).position.set(0,.02,-.88)}else if(j===`scythe`){let e=new U(new K(.016,.02,1.05,6),o);e.rotation.x=Math.PI/2,e.position.z=-.4,y.add(e);let t=new U(new B(.42,.04,.1),s);t.position.set(.16,.08,-.88),t.rotation.y=.4,y.add(t)}else if(j===`rifle`){let e=new U(new B(.08,.1,.48),o);e.position.z=-.22,y.add(e);let t=new U(new K(.02,.024,.4,6),a);t.rotation.x=Math.PI/2,t.position.z=-.52,y.add(t)}return{root:i,head:C,chest:h,hips:p,leftArm:_.g,rightArm:v.g,leftLeg:x.g,rightLeg:S.g,hand:y,visor:T,cape:A,worldGuns:[],faceMat:D,armor:[a,o,s,u,f,c]}}function Ga(e,t,n){return Wa({face:e,ember:n,weapon:`greatsword`,cape:!0,crown:!0,detail:`high`,kind:`nave`})}function Ka(e,t){return Wa({...{wraith:{weapon:`none`,cape:!0,crown:!1,detail:`low`,scale:.95},sentinel:{weapon:`rifle`,cape:!1,crown:!0,detail:`low`,scale:1.12},construct:{weapon:`hammer`,cape:!1,crown:!1,detail:`low`,scale:1.35},shade:{weapon:`none`,cape:!0,crown:!1,detail:`low`,scale:.88},boss:{weapon:`greatsword`,cape:!0,crown:!0,detail:`high`,scale:1.85},nave:{weapon:`greatsword`,cape:!0,crown:!0,detail:`high`,scale:1.08},vaelith:{weapon:`hammer`,cape:!0,crown:!0,detail:`high`},rynara:{weapon:`staff`,cape:!0,crown:!0,detail:`high`},sanguara:{weapon:`scythe`,cape:!0,crown:!0,detail:`high`},nyxara:{weapon:`rifle`,cape:!0,crown:!0,detail:`high`},eryndra:{weapon:`staff`,cape:!0,crown:!0,detail:`high`},aelith:{weapon:`greatsword`,cape:!0,crown:!0,detail:`high`,scale:1.2}}[e]??{weapon:`greatsword`,detail:`low`},face:t??null,ember:Ha(e),kind:e})}function qa(e,t,n,r,i,a,o=t,s=0){let c=Math.min(1,r/6.5),l=1-c,u=Math.sin(o*2.15)*.018*(.45+l),d=Math.sin(o*.85)*.03*l;e.chest&&(e.chest.position.y=1.28+u,e.chest.scale.set(1,1+u*1.4,1)),e.hips&&(e.hips.rotation.z=d,e.hips.position.y=.92+Math.abs(d)*.1);let f=Math.sin(t)*c*.55;if(e.leftArm.rotation.x=f+u*.4,e.rightArm.rotation.x=-f*.55-.35+u*.2,e.leftArm.rotation.z=.12+d,e.rightArm.rotation.z=-.12+d,e.leftLeg.rotation.x=n?-f:-.45,e.rightLeg.rotation.x=n?f:.28,e.head.rotation.x=Re.clamp(i*.28+u*.4,-.5,.5),e.head.rotation.y=Re.damp(e.head.rotation.y,Re.clamp(s,-.55,.55),6,.016),e.visor){let t=.7+.3*Math.sin(o*3.1);e.visor.scale.set(1,.85+t*.15,1)}if(e.cape)for(let t=0;t<e.cape.length;t++){let n=e.cape[t];if(!n)continue;let r=Math.sin(o*(1.6+t*.35)+t)*(.08+c*.22);n.rotation.x=.18+c*.35+r,n.rotation.z=(t-2.5)*.035+d*.4}if(e.worldGuns)for(let t=0;t<e.worldGuns.length;t++)e.worldGuns[t].visible=t===a}var Ja=[`emberFloor`,`slowEnemies`,`jumpBoost`,`sentinelHaste`,`nightfall`,`spawnShades`,`spawnConstructs`,`healPulse`,`infiniteSpark`,`confuseAi`,`pulseDouble`,`ankhHaste`,`stagger`,`healthBloom`,`runeEcho`,`spawnWraiths`,`infinitePulse`,`sparkExplode`,`playerDome`,`chainBeam`,`gatePulse`,`heartbeat`,`pullLance`,`skySpin`],Ya=[`Vaelith`,`Rynara`,`Sanguara`,`Nyxara`,`Eryndra`,`Aelith`,`Palace`,`Threshold`,`Ember Court`,`Law Archive`,`Blood Canal`,`Sky Stair`,`Gate`,`Core`,`Spire`,`Rift`],Xa=`Storm.Surge.Collapse.Awakening.Pulse.Cascade.Frenzy.Rift.Bloom.Silence.Inferno.Flood.Vortex.Siege.Echo.Fracture.Overdrive.Singularity.Tide.Quake.Breath.Veil.Howl.Crown.Hymn.Ash.Orbit.Mirror.Lance.Dirge`.split(`.`),Za=[`under the galactic arms`,`across the Threshold`,`between the black spires`,`while the palace breathes`,`along the living canals`,`on the sky stairs`,`at the still point of the throne`,`as the first flame remembers`,`through rewritten law`,`in the red dark`],Qa=[[1,`Vaelith Ember Storm`,`Pylons erupt. The north floor burns.`,25],[2,`Rynara Script Collapse`,`Monoliths rewrite the air. Enemies drag.`,20],[3,`Sanguara Tide Surge`,`Rivers reverse. Shades leap from the canals.`,18],[4,`Nyxara Gravity Well`,`Jump height triples while the stairs tilt.`,20],[5,`Palace Breath`,`Red tendrils spin the floating runes.`,30],[6,`Sentinel Overcharge`,`Sentinels fire faster for a short storm.`,15],[7,`Rune Echo`,`The last claimed Name echoes as a floating gift.`,40],[8,`Nightfall Pulse`,`The grounds go black. Only runes remain.`,25],[9,`Construct Awakening`,`Sleeping constructs rise near the gate.`,0],[10,`Aelith Whisper`,`A verse plays. Vital returns.`,8],[11,`Spark Cascade`,`Spark Rifle drinks infinite coil.`,20],[12,`Law Rewrite`,`Enemy pathing fractures. They wander.`,10],[13,`Blood Rain`,`Sanguine Pulse deals double.`,18],[14,`Ankh Resonance`,`The Ankh charges twice as fast.`,25],[15,`Threshold Quake`,`The plaza staggers every living thing.`,0],[16,`Spire Realignment`,`Distant spires turn. The sky writes cover.`,35],[17,`Shade Swarm`,`Twelve shades claw out of the canals.`,0],[18,`Vital Bloom`,`Health orbs double their gift.`,30],[19,`Rune Storm`,`Temporary runes rain across the grounds.`,22],[20,`Palace Heartbeat`,`The map pulses. Enemies reel.`,12],[21,`Ember Cascade`,`Vaelith pylons throw fire across the north.`,18],[22,`Hieroglyph Flood`,`Rynara scripts slow every hunter.`,15],[23,`Crimson Undertow`,`Canals pull bodies toward the east.`,20],[24,`Eclipse Fracture`,`Zero-gravity pockets open in the sky stairs.`,22],[25,`Tendril Grasp`,`Red energy flings the nearest shade.`,8],[26,`Sentinel Cascade`,`Sentinels overcharge until they burst.`,0],[27,`Echo Cascade`,`Claimed Names echo as floating orbs.`,35],[28,`Absolute Dark`,`Total blackout. Rune glow only.`,25],[29,`Gate Pulse`,`The palace gate flashes and bites nearby constructs.`,6],[30,`Verse Regen`,`Aelith’s verse restores you once.`,5],[31,`Spark Overload`,`Spark rounds detonate on impact.`,20],[32,`Path Inversion`,`Hunters reverse and hunt each other.`,12],[33,`Pulse Frenzy`,`Sanguine Pulse triples its rate.`,15],[34,`Beam Singularity`,`The Ankh lance pulls what it touches.`,20],[35,`North Rift`,`A new gift appears beyond Vaelith.`,0],[36,`Spire Collapse`,`A distant spire falls into cover.`,0],[37,`Canal Breach`,`Shades erupt from the east canals.`,0],[38,`Orb Storm`,`Health orbs rain across the Threshold.`,25],[39,`Temporary Name`,`A sixth rune appears, then vanishes.`,40],[40,`Heartbeat Slam`,`A map-wide pulse staggers everyone.`,4],[41,`Ember Bridge`,`Fire walks between the northern pylons.`,30],[42,`Law Cage`,`Monoliths trap nearby hunters.`,15],[43,`Blood Mirror`,`A dome turns their fire aside.`,18],[44,`Ascendant Lift`,`Nyxara jump becomes flight.`,25],[45,`Breath Wall`,`Red energy walls the east canal.`,20],[46,`Overcharge Chain`,`A sentinel death wakes two more.`,0],[47,`Rune Magnet`,`Unclaimed runes drift toward you.`,30],[48,`Starless Night`,`Darkness. Shade spawn rises.`,40],[49,`Construct March`,`Sleeping constructs walk the gate.`,0],[50,`Whisper Barrage`,`Five verses. Slow vital return.`,12],[51,`Infinite Coil`,`Spark Rifle never reloads.`,30],[52,`AI Fracture`,`Enemies strike each other.`,8],[53,`Double Pulse`,`Sanguine Pulse splits its stream.`,18],[54,`Charged Lance`,`The Ankh begins already hungry.`,25],[55,`Quake Path`,`The north floor cracks and burns.`,0],[56,`Bridge Network`,`Sky runes spin into bridges.`,40],[57,`Shade Tide`,`Waves of shades from the canals.`,0],[58,`Vital Overflow`,`The next health gift triples.`,20],[59,`Sky Runes`,`Falling runes bless the arms.`,25],[60,`Pulse Silence`,`The heartbeat stuns the hunt.`,15],[61,`Vaelith Inferno`,`The entire north court is fire.`,22],[62,`Script Barricade`,`Law slows everything that walks.`,0],[63,`Reverse Current`,`Canals boil. Shades climb.`,18],[64,`Gravity Spike`,`Jump ×5, then the drop.`,12],[65,`Tendril Highway`,`Floating runes race the grounds.`,35],[66,`Sentinel Rain`,`Sentinels fall already overcharged.`,0],[67,`Echo Legion`,`Copies of the last Name appear.`,30],[68,`Rune Vision Only`,`Everything but runes and hunters goes black.`,20],[69,`Awakened Horde`,`Every construct on the map stands.`,0],[70,`Full Verse`,`The Six Names poem. Full heal.`,10],[71,`Explosive Spark`,`Spark rounds explode on impact.`,20],[72,`Enemy Confusion`,`They forget you and wander.`,15],[73,`Blood Overflow`,`Sanguine Pulse never empties.`,25],[74,`Instant Beam`,`The Ankh charges in a breath.`,20],[75,`Rift Gate`,`A gift tears open near the gate.`,15],[76,`Spire Dance`,`Spires rotate. Cover moves.`,40],[77,`Canal Eruption`,`Water explodes. Shades launch.`,0],[78,`Health Rain`,`Vital rainfall across the plaza.`,45],[79,`Name Cascade`,`Temporary runes fall at once.`,20],[80,`Heartbeat Frenzy`,`Pulses stun the hunt.`,18],[81,`Ember Vortex`,`Northern pylons become a fire storm.`,25],[82,`Law Storm`,`Hieroglyphs slow every hunter.`,20],[83,`Crimson Flood`,`East canals overflow with shades.`,30],[84,`Night Platform`,`Darkness. The stairs lift you.`,35],[85,`Breath Cage`,`A red dome around you.`,15],[86,`Chain Reaction`,`Killing a sentinel detonates others.`,0],[87,`Rune Orbit`,`Claimed Names bless the arms.`,40],[88,`Total Eclipse`,`Long night. The hunt sees you.`,60],[89,`Construct Siege`,`Constructs wall the gate.`,0],[90,`Divine Regen`,`Slow vital return.`,30],[91,`Spark Nova`,`Spark becomes an area blast.`,25],[92,`Path Chaos`,`Enemy pathing randomizes.`,12],[93,`Pulse Overdrive`,`Sanguine Pulse explodes.`,20],[94,`Beam Chain`,`The Ankh chains to nearby hunters.`,25],[95,`Threshold Split`,`The plaza splits and burns.`,0],[96,`Sky Network`,`Floating runes lock into a sky net.`,0],[97,`Shade Apocalypse`,`The canals empty their dead.`,0],[98,`Orb Singularity`,`Health orbs pull toward you.`,20],[99,`Rune Apocalypse`,`Temporary runes with wild gifts.`,25],[100,`Palace Awakening`,`The house shifts and reconfigures.`,0]],$a=`emberFloor.slowEnemies.spawnShades.jumpBoost.skySpin.sentinelHaste.runeEcho.nightfall.spawnConstructs.healPulse.infiniteSpark.confuseAi.pulseDouble.ankhHaste.stagger.skySpin.spawnShades.healthBloom.runeEcho.heartbeat.emberFloor.slowEnemies.spawnShades.jumpBoost.stagger.sentinelHaste.runeEcho.nightfall.gatePulse.healPulse.sparkExplode.confuseAi.pulseDouble.pullLance.runeEcho.skySpin.spawnShades.healthBloom.runeEcho.heartbeat.emberFloor.slowEnemies.playerDome.jumpBoost.playerDome.spawnConstructs.runeEcho.nightfall.spawnConstructs.healPulse.infiniteSpark.confuseAi.pulseDouble.ankhHaste.emberFloor.skySpin.spawnShades.healthBloom.infiniteSpark.heartbeat.emberFloor.slowEnemies.spawnShades.jumpBoost.skySpin.spawnWraiths.runeEcho.nightfall.spawnConstructs.healPulse.sparkExplode.confuseAi.infinitePulse.ankhHaste.healthBloom.skySpin.spawnShades.healthBloom.runeEcho.heartbeat.emberFloor.slowEnemies.spawnShades.jumpBoost.playerDome.gatePulse.ankhHaste.nightfall.spawnConstructs.healPulse.sparkExplode.confuseAi.pulseDouble.chainBeam.emberFloor.skySpin.spawnShades.healthBloom.runeEcho.skySpin`.split(`.`),eo=1e4;function to(e){let t=((Math.floor(e)-1)%eo+eo)%eo+1;if(t<=100){let e=Qa[t-1];return{id:t,name:e[1],description:e[2],duration:e[3],fx:$a[t-1]}}let n=Ya[t%Ya.length],r=Xa[t*7%Xa.length],i=Ja[t*13%Ja.length];return{id:t,name:`${n} ${r}`,description:`${no(i)} ${Za[t%Za.length]}.`,duration:8+t%40,fx:i}}function no(e){return{emberFloor:`the north court burns`,slowEnemies:`hunters drag through law`,jumpBoost:`the stairs lift you`,sentinelHaste:`sentinels overcharge`,nightfall:`the grounds go black`,spawnShades:`shades leap from water`,spawnConstructs:`constructs awaken`,healPulse:`vital returns`,infiniteSpark:`Spark drinks infinite coil`,confuseAi:`the hunt forgets its path`,pulseDouble:`Sanguine Pulse doubles`,ankhHaste:`the Ankh hungers faster`,stagger:`a heartbeat staggers the map`,healthBloom:`health gifts overflow`,runeEcho:`a Name echoes as a gift`,spawnWraiths:`wraiths tear the fog`,infinitePulse:`Sanguine never empties`,sparkExplode:`Spark rounds detonate`,playerDome:`a red dome holds you`,chainBeam:`the Ankh chains its prey`,gatePulse:`the gate bites the courtyard`,heartbeat:`the palace pulse stuns`,pullLance:`the lance pulls what it touches`,skySpin:`floating runes race the sky`}[e]}function ro(e){return e.toString().padStart(4,`0`)}function io(){return{jumpMul:1,emberFloor:!1,night:1,sentinelCd:1,sparkInfinite:!1,pulseDmg:1,pulseRate:1,pulseInfinite:!1,ankhMul:1,confuse:!1,slow:1,healthMul:1,resist:0,sparkExplode:!1,chainBeam:!1,pullLance:!1,skySpin:1,regen:0,magnet:!1,bloodPull:0,chainDeath:!1}}var ao=[{ember:1},{slow:.55},{spawn:[`shade`,70,0,5],tide:4},{jump:3},{sky:7},{sent:.42},{gifts:2},{night:2.5},{spawn:[`construct`,0,-20,3]},{heal:28},{sparkInf:1},{confuse:1},{pulseDmg:2},{ankhMul:2},{stagger:1},{sky:5},{spawn:[`shade`,80,4,6]},{hpMul:2},{gifts:3,sky:4},{stagger:1},{ember:1},{slow:.5},{spawn:[`shade`,70,-16,4],tide:5},{jump:3,night:1.7},{shove:1},{sent:.35,spawn:[`sentinel`,8,-40,2]},{gifts:4},{night:3},{bite:1},{heal:32},{sparkX:1},{confuse:1},{pulseRate:3},{pull:1},{gifts:2},{stagger:1,sky:5},{spawn:[`shade`,80,16,5]},{gifts:4,hpMul:2},{magnet:1,gifts:2},{stagger:1},{ember:1,sky:4},{slow:.4},{resist:.55},{jump:3.6},{resist:.5,sky:3},{spawn:[`construct`,4,-18,3],chainDeath:1},{magnet:1},{night:2.8,spawn:[`shade`,70,0,4]},{spawn:[`construct`,0,-22,4]},{heal:20,regen:2},{sparkInf:1},{confuse:1},{pulseDmg:2},{ankhMul:2,ankh:.75},{ember:1,stagger:1},{sky:8},{spawn:[`shade`,80,4,6]},{hpMul:3},{sparkInf:1,sky:5},{stagger:1},{ember:1},{slow:.45},{spawn:[`shade`,70,0,5],tide:6},{jump:5},{sky:9},{spawn:[`wraith`,0,-82,4]},{gifts:3},{night:3.2},{spawn:[`construct`,0,-16,5]},{heal:100},{sparkX:1},{confuse:1},{pulseInf:1},{ankhMul:4},{gifts:2},{sky:7},{spawn:[`shade`,80,0,6]},{gifts:4,hpMul:2},{magnet:1,gifts:3},{stagger:1},{ember:1},{slow:.5},{spawn:[`shade`,78,4,6],tide:5},{jump:3,night:2.2},{resist:.6},{bite:1,chainDeath:1},{ankhMul:2,gifts:2},{night:3.2},{spawn:[`construct`,0,-20,4]},{regen:2.4},{sparkX:1},{confuse:1},{pulseDmg:2,pulseRate:2},{chain:1},{ember:1,stagger:1},{sky:8},{spawn:[`shade`,76,8,8]},{magnet:1,hpMul:2},{magnet:1,gifts:4},{sky:8,stagger:1,night:1.5}];if(ao.length!==100)throw Error(`Named moment specs must be 100, got ${ao.length}`);var oo=class t{host;static Instance=null;flags=io();current=null;remain=0;tickAt=48;spawned=0;rng;constructor(n,r){this.host=r,t.Instance=this,this.rng=Me(e(n,`owm`))}TriggerMoment(e){this.current&&this.remain>0&&this.clearFlags();let t=to(e);this.current=t,this.remain=t.duration>0?t.duration:3.2,this.flags=io(),t.id<=100?this.applySpec(ao[t.id-1]??{},t):this.applyFx(t.fx,t),this.host.announce(t)}TriggerRandomMoment(){let e=1+Math.floor(this.rng()*1e4);this.TriggerMoment(e)}TickOpenWorld(){this.rng()<.35&&this.TriggerRandomMoment()}update(e){this.tickAt-=e,this.tickAt<=0&&(this.TickOpenWorld(),this.tickAt=30),this.current&&(this.remain-=e,this.remain<=0&&this.end())}banner(){return this.current?{id:ro(this.current.id),name:this.current.name,desc:this.current.description}:null}dispose(){t.Instance===this&&(t.Instance=null)}end(){this.clearFlags(),this.current=null,this.remain=0,this.spawned=0}clearFlags(){this.flags=io()}applySpec(e,t){e.ember&&(this.flags.emberFloor=!0),e.jump&&(this.flags.jumpMul=e.jump),e.night&&(this.flags.night=e.night),e.sent&&(this.flags.sentinelCd=e.sent),e.sparkInf&&(this.flags.sparkInfinite=!0),e.pulseDmg&&(this.flags.pulseDmg=e.pulseDmg),e.pulseRate&&(this.flags.pulseRate=e.pulseRate),e.pulseInf&&(this.flags.pulseInfinite=!0),e.ankhMul&&(this.flags.ankhMul=e.ankhMul),e.confuse&&(this.flags.confuse=!0),e.slow&&(this.flags.slow=e.slow),e.hpMul&&(this.flags.healthMul=e.hpMul),e.resist&&(this.flags.resist=e.resist),e.sparkX&&(this.flags.sparkExplode=!0),e.chain&&(this.flags.chainBeam=!0),e.pull&&(this.flags.pullLance=!0),e.sky&&(this.flags.skySpin=e.sky),e.regen&&(this.flags.regen=e.regen),e.magnet&&(this.flags.magnet=!0),e.tide&&(this.flags.bloodPull=e.tide),e.chainDeath&&(this.flags.chainDeath=!0),e.spawn&&this.burst(e.spawn[0],e.spawn[1],e.spawn[2],e.spawn[3]),e.gifts&&this.rainGifts(e.gifts),e.heal&&this.host.heal(e.heal),e.stagger&&this.host.stagger(),e.ankh&&this.host.chargeAnkh(e.ankh),e.bite&&this.host.gateBite(),e.shove&&this.host.shove()}applyFx(e,t){let n=this.host.pos();switch(e){case`emberFloor`:this.flags.emberFloor=!0;break;case`slowEnemies`:this.flags.slow=.6;break;case`jumpBoost`:this.flags.jumpMul=3;break;case`sentinelHaste`:this.flags.sentinelCd=.45;break;case`nightfall`:this.flags.night=2.5;break;case`spawnShades`:this.burst(`shade`,80,4,5);break;case`spawnConstructs`:this.burst(`construct`,0,-18,3);break;case`spawnWraiths`:this.burst(`wraith`,0,-82,4);break;case`healPulse`:this.host.heal(28),this.flags.regen=t.duration>10?2.2:0;break;case`infiniteSpark`:this.flags.sparkInfinite=!0;break;case`confuseAi`:this.flags.confuse=!0;break;case`pulseDouble`:this.flags.pulseDmg=2;break;case`ankhHaste`:this.flags.ankhMul=2;break;case`stagger`:case`heartbeat`:this.host.stagger();break;case`healthBloom`:this.flags.healthMul=2,this.rainGifts(3);break;case`runeEcho`:this.host.gift(`health`,n.x+2,n.z-1),this.host.gift(`ammo`,n.x-2,n.z+1);break;case`infinitePulse`:this.flags.pulseInfinite=!0;break;case`sparkExplode`:this.flags.sparkExplode=!0;break;case`playerDome`:this.flags.resist=.55;break;case`chainBeam`:this.flags.chainBeam=!0;break;case`pullLance`:this.flags.pullLance=!0;break;case`gatePulse`:this.host.gateBite();break;case`skySpin`:this.flags.skySpin=6}}rainGifts(e){let t=this.host.pos();for(let n=0;n<e;n++){let r=n/e*Math.PI*2,i=n%2==0?`health`:`ammo`;this.host.gift(i,t.x+Math.cos(r)*5,t.z+Math.sin(r)*5)}}burst(e,t,n,r){let i=Math.min(r,12-this.spawned);for(let r=0;r<i;r++){let a=r/Math.max(1,i)*Math.PI*2;this.host.spawn(e,t+Math.cos(a)*6,n+Math.sin(a)*6),this.spawned+=1}}},so={nave:[`I am the Nave Knight. The visor wakes when blood is near.`,`The palace drinks names. Offer yours, or be unwritten.`,`Hold the oath. The crimson crown still remembers the first cut.`],sentinel:[`The nave holds. Speak, and we will hear.`,`Cathedral steel does not sleep. The visor is already watching.`,`Walk the Threshold. The Six Names still hunger.`],vaelith:[`The first flame remembers every oath, child of ash.`,`Draw near. I will teach the void how light is found.`,`Spark still lives in the pylons. Take it, and burn true.`],rynara:[`Law is a living script. I write while you still breathe.`,`The stones orbit because I asked them to. Hear the clause.`,`A name claimed without law is a wound that never closes.`],sanguara:[`The canals are silent until you listen with the blood.`,`I cut eternity so the rivers could learn pulse.`,`Drink, or drown. The tide does not negotiate.`],nyxara:[`Night is not empty. It is thicker than the storm.`,`Climb. The stairs appear only for those who look correctly.`,`I drink the light so the visor may wake.`],eryndra:[`I do not rise. I do not fall. Sit, if you dare the still point.`,`The throne is a wound that learned to be a seat.`,`Time slows here because I asked it to wait.`],aelith:[`All names lead to one. You already know the last syllable.`,`Unmake me, or be written into the runes.`,`The crown is cracked because it was born that way.`]},co=[{id:`nave`,kind:`nave`,name:`Nave Knight`,epithet:`Oath of the Threshold`,x:3.8,y:0,z:54,weapon:`greatsword`,lines:so.nave??[],scale:1.12},{id:`oath-left`,kind:`sentinel`,name:`Oathbound`,epithet:`Cathedral Knight`,x:-7.2,y:0,z:58,weapon:`rifle`,lines:so.sentinel??[],scale:1.08},{id:`oath-right`,kind:`sentinel`,name:`Oathbound`,epithet:`Blood-Crown Guard`,x:8.4,y:0,z:50,weapon:`greatsword`,lines:so.sentinel??[],scale:1.05},{id:`vaelith-oath`,kind:`vaelith`,name:`Vaelith`,epithet:`The First Flame`,x:6,y:0,z:-78,weapon:`hammer`,lines:so.vaelith??[]},{id:`rynara-oath`,kind:`rynara`,name:`Rynara`,epithet:`Weaver of Runes`,x:-72,y:0,z:8,weapon:`staff`,lines:so.rynara??[]},{id:`sanguara-oath`,kind:`sanguara`,name:`Sanguara`,epithet:`Blood of the Cosmos`,x:74,y:0,z:10,weapon:`scythe`,lines:so.sanguara??[]},{id:`nyxara-oath`,kind:`nyxara`,name:`Nyxara`,epithet:`Night Ascendant`,x:-46,y:8.4,z:-48,weapon:`rifle`,lines:so.nyxara??[]},{id:`eryndra-oath`,kind:`eryndra`,name:`Eryndra`,epithet:`Eternal Throne`,x:4.2,y:0,z:-10,weapon:`staff`,lines:so.eryndra??[]}],lo=36,uo=.22,fo=.16,po=.08,mo={[I.rifle]:{pitch:1,yaw:.38,roll:.22,first:1.18,ads:.48,camStiff:92,vmStiff:78,snap:.42,idle:.28,heat:.16,heatDecay:1.35,spreadHeat:.85,vmZ:.055,vmY:.018,vmPitch:.11,vmRoll:.07,fov:2.4,vertHold:.22,yawFreq:.72,yawAmp:.72},[I.smg]:{pitch:.72,yaw:.92,roll:.34,first:.92,ads:.62,camStiff:118,vmStiff:108,snap:.55,idle:.16,heat:.11,heatDecay:2.1,spreadHeat:1.15,vmZ:.038,vmY:.012,vmPitch:.08,vmRoll:.1,fov:1.6,vertHold:.12,yawFreq:1.15,yawAmp:1},[I.sniper]:{pitch:1.85,yaw:.16,roll:.12,first:1.05,ads:.28,camStiff:52,vmStiff:46,snap:.28,idle:.55,heat:.55,heatDecay:.7,spreadHeat:.35,vmZ:.1,vmY:.04,vmPitch:.2,vmRoll:.05,fov:5.2,vertHold:.55,yawFreq:.4,yawAmp:.28},[I.rail]:{pitch:1.35,yaw:.28,roll:.2,first:1.1,ads:.42,camStiff:74,vmStiff:64,snap:.38,idle:.34,heat:.28,heatDecay:1.05,spreadHeat:.55,vmZ:.072,vmY:.022,vmPitch:.14,vmRoll:.06,fov:3.4,vertHold:.3,yawFreq:.55,yawAmp:.5},[I.beam]:{pitch:1.55,yaw:.22,roll:.16,first:1,ads:.4,camStiff:58,vmStiff:52,snap:.3,idle:.48,heat:.4,heatDecay:.85,spreadHeat:.2,vmZ:.09,vmY:.03,vmPitch:.16,vmRoll:.05,fov:4.4,vertHold:.4,yawFreq:.35,yawAmp:.32},[I.caster]:{pitch:1.42,yaw:.44,roll:.28,first:1.08,ads:.55,camStiff:64,vmStiff:58,snap:.34,idle:.4,heat:.32,heatDecay:.95,spreadHeat:.4,vmZ:.08,vmY:.028,vmPitch:.15,vmRoll:.08,fov:3.8,vertHold:.35,yawFreq:.5,yawAmp:.62},[I.axe]:{pitch:.7,yaw:.55,roll:.45,first:1,ads:1,camStiff:70,vmStiff:62,snap:.36,idle:.32,heat:.2,heatDecay:1.6,spreadHeat:0,vmZ:.06,vmY:.04,vmX:.08,vmPitch:.28,vmYaw:.22,vmRoll:.32,fov:2.2,melee:!0,vertHold:.15,yawAmp:.8},[I.sword]:{pitch:.45,yaw:.4,roll:.38,first:1,ads:1,camStiff:88,vmStiff:84,snap:.5,idle:.2,heat:.12,heatDecay:2.2,spreadHeat:0,vmZ:.035,vmY:.02,vmX:.07,vmPitch:.18,vmYaw:.28,vmRoll:.24,fov:1.4,melee:!0,yawAmp:.7},[I.scythe]:{pitch:.55,yaw:.62,roll:.5,first:1,ads:1,camStiff:66,vmStiff:58,snap:.34,idle:.3,heat:.18,heatDecay:1.5,spreadHeat:0,vmZ:.05,vmY:.03,vmX:.1,vmPitch:.22,vmYaw:.32,vmRoll:.38,fov:2,melee:!0,yawAmp:.9},[I.lance]:{pitch:.78,yaw:.18,roll:.14,first:1,ads:1,camStiff:80,vmStiff:72,snap:.4,idle:.26,heat:.16,heatDecay:1.7,spreadHeat:0,vmZ:.11,vmY:.01,vmX:.02,vmPitch:.12,vmYaw:.06,vmRoll:.08,fov:1.8,melee:!0,yawAmp:.25},[I.hammer]:{pitch:1.05,yaw:.32,roll:.28,first:1,ads:1,camStiff:48,vmStiff:42,snap:.26,idle:.42,heat:.3,heatDecay:1.1,spreadHeat:0,vmZ:.09,vmY:.05,vmX:.04,vmPitch:.32,vmYaw:.12,vmRoll:.18,fov:3.2,melee:!0,yawAmp:.45},[I.fist]:{pitch:.38,yaw:.42,roll:.3,first:1,ads:1,camStiff:110,vmStiff:120,snap:.62,idle:.14,heat:.1,heatDecay:2.6,spreadHeat:0,vmZ:.07,vmY:.015,vmX:.05,vmPitch:.1,vmYaw:.16,vmRoll:.14,fov:1.1,melee:!0,yawAmp:.55}},ho={pitch:1,yaw:.4,roll:.22,first:1.1,ads:.5,camStiff:86,vmStiff:74,snap:.4,idle:.28,heat:.18,heatDecay:1.4,spreadHeat:.7,vmZ:.05,vmY:.016,vmX:.012,vmPitch:.1,vmYaw:.05,vmRoll:.07,fov:2.2,melee:!1,vertHold:.2,yawFreq:.7,yawAmp:.7},go=new Map;function _o(e,t){return 2*Math.sqrt(Math.max(1,e))*(t?.58:.78)}function vo(t,n){return Me(e(t+n*7919>>>0,`recoil-j`))()}function yo(t,n){let r=Me(e(t,`recoil-pattern`)),i=n.yawFreq*(.75+r()*.55),a=.17+r()*.28,o=r()*Math.PI*2,s=(r()-.5)*.42,c=.07+r()*.1,l=new Float32Array(72);for(let e=0;e<lo;e++){let r=1-e/35*(1-n.vertHold),u=Math.min(1,e/5.5),d=Math.sin(e*i+o)*n.yawAmp*u+Math.sin(e*a*2.1+o*.4)*n.yawAmp*.35*u+s*u+(vo(t,e)-.5)*c*u;l[e*2]=r,l[e*2+1]=Math.max(-1.35,Math.min(1.35,d))}return l}function bo(e){let t=go.get(e.id);if(t)return t;let n={...ho,...mo[e.view]??{}};e.fire===`melee`&&(n.melee=!0),e.automatic&&!n.melee&&(n.camStiff*=1.08,n.heat*=.85,n.idle*=.85);let r=Math.max(.006,e.recoil),i={id:e.id,pattern:yo(e.id,n),kickPitch:r*1.85*n.pitch,kickYaw:r*1.15*n.yaw,kickRoll:r*.95*n.roll,firstShot:n.first,ads:n.ads,camStiff:n.camStiff,camDamp:_o(n.camStiff,!1),vmStiff:n.vmStiff,vmDamp:_o(n.vmStiff,!0),snap:n.snap,idleReset:n.idle,heatPerShot:n.heat,heatDecay:n.heatDecay,spreadHeat:n.spreadHeat,vmKickZ:n.vmZ*(.7+r*12),vmKickY:n.vmY*(.7+r*10),vmKickX:n.vmX*(.7+r*10),vmPitch:n.vmPitch*(.75+r*8),vmYaw:n.vmYaw*(.75+r*8),vmRoll:n.vmRoll*(.75+r*8),fovPunch:n.fov*(.6+r*8),melee:n.melee};return go.set(e.id,i),i}function xo(e,t,n,r,i){return t+=(-n*e-r*t)*i,e+=t*i,Math.abs(e)<1e-5&&Math.abs(t)<1e-4?[0,0]:[e,t]}var So=class{camPitch=0;camYaw=0;camRoll=0;vPitch=0;vYaw=0;vRoll=0;vmX=0;vmY=0;vmZ=0;vmVX=0;vmVY=0;vmVZ=0;vmPitch=0;vmYaw=0;vmRoll=0;vmVPitch=0;vmVYaw=0;vmVRoll=0;fov=0;vFov=0;trX=0;trY=0;trPitch=0;camTr=0;shot=0;idle=0;heat=0;weaponId=-1;_p=null;profile(e){return e&&(!this._p||this._p.id!==e.id)&&(this._p=bo(e)),this._p}fire(e,t={}){let n=this.profile(e);this.weaponId!==e.id&&(this.reset(),this.weaponId=e.id),this.idle>n.idleReset&&(this.shot=0);let r=this.shot%lo,i=n.pattern[r*2]??1,a=n.pattern[r*2+1]??0,o=this.shot===0?n.firstShot:1,s=t.ads&&!n.melee?n.ads:1,c=t.charge??0,l=c>0?.62+c*.7:1,u=t.shake===!1?.55:1,d=(t.mul??1)*o*s*l,f=n.kickPitch*i*d,p=n.kickYaw*a*d,m=n.kickRoll*-a*d*u,h=n.snap;this.camPitch+=f*h,this.camYaw+=p*h,this.camRoll+=m*h,this.vPitch+=f*(12+(1-h)*10),this.vYaw+=p*(10+(1-h)*8),this.vRoll+=m*(14+(1-h)*8);let g=a===0?this.shot%2==0?1:-1:Math.sign(a)||1;this.vmZ+=n.vmKickZ*d*.35,this.vmVZ+=n.vmKickZ*d*18,this.vmY+=n.vmKickY*d*.3,this.vmVY+=n.vmKickY*d*16,this.vmX+=n.vmKickX*g*d*.35,this.vmVX+=n.vmKickX*g*d*14,this.vmPitch+=n.vmPitch*i*d*.4,this.vmVPitch+=n.vmPitch*i*d*16,this.vmYaw+=n.vmYaw*g*d*.35,this.vmVYaw+=n.vmYaw*g*d*14,this.vmRoll+=n.vmRoll*-g*d*.4,this.vmVRoll+=n.vmRoll*-g*d*16,this.fov+=n.fovPunch*d*.25,this.vFov+=n.fovPunch*d*10,this.shot+=1,this.idle=0,this.heat=Math.min(1,this.heat+n.heatPerShot*(.65+s*.35))}tick(e,t,n){let r=this.profile(t),i=r?.camStiff??86,a=r?.camDamp??_o(86,!1),o=r?.vmStiff??74,s=r?.vmDamp??_o(74,!0),c=r?.heatDecay??1.4;this.idle+=e,r&&this.idle>r.idleReset&&this.shot>0&&Math.abs(this.vPitch)<.05&&(this.shot=0),this.heat=Math.max(0,this.heat-e*c*(this.idle>.08?1:.35));let l,u;[l,u]=xo(this.camPitch,this.vPitch,i,a,e),this.camPitch=l,this.vPitch=u,[l,u]=xo(this.camYaw,this.vYaw,i,a,e),this.camYaw=l,this.vYaw=u,[l,u]=xo(this.camRoll,this.vRoll,i*1.15,a,e),this.camRoll=l,this.vRoll=u,[l,u]=xo(this.vmX,this.vmVX,o,s,e),this.vmX=l,this.vmVX=u,[l,u]=xo(this.vmY,this.vmVY,o,s,e),this.vmY=l,this.vmVY=u,[l,u]=xo(this.vmZ,this.vmVZ,o,s,e),this.vmZ=l,this.vmVZ=u,[l,u]=xo(this.vmPitch,this.vmVPitch,o,s,e),this.vmPitch=l,this.vmVPitch=u,[l,u]=xo(this.vmYaw,this.vmVYaw,o,s,e),this.vmYaw=l,this.vmVYaw=u,[l,u]=xo(this.vmRoll,this.vmVRoll,o,s,e),this.vmRoll=l,this.vmVRoll=u,[l,u]=xo(this.fov,this.vFov,70,_o(70,!1),e),this.fov=l,this.vFov=u,this.camPitch=Co(this.camPitch,-.22,uo),this.camYaw=Co(this.camYaw,-.16,fo),this.camRoll=Co(this.camRoll,-.08,po);let d=n?.charge??0;if(d>.04){let e=(n?.time??0)*36,t=d*d;this.trX=Math.sin(e*1.73)*.01*t,this.trY=Math.sin(e*2.21)*.008*t,this.trPitch=Math.sin(e*1.11)*.018*t,this.camTr=Math.sin(e*.9)*.004*t}else this.trX=0,this.trY=0,this.trPitch=0,this.camTr=0}spreadMul(){let e=this._p,t=this.heat,n=Math.min(1,this.shot/10);return 1+t*(e?.spreadHeat??.7)+n*.12}heat01(){return Math.max(this.heat,Math.min(1,Math.abs(this.camPitch)*6+Math.abs(this.vmZ)*8))}reset(){this.camPitch=this.camYaw=this.camRoll=0,this.vPitch=this.vYaw=this.vRoll=0,this.vmX=this.vmY=this.vmZ=0,this.vmVX=this.vmVY=this.vmVZ=0,this.vmPitch=this.vmYaw=this.vmRoll=0,this.vmVPitch=this.vmVYaw=this.vmVRoll=0,this.fov=this.vFov=0,this.trX=this.trY=this.trPitch=this.camTr=0,this.shot=0,this.idle=0,this.heat=0}dump(){return{shot:this.shot,heat:+this.heat.toFixed(3),cam:[+this.camPitch.toFixed(4),+this.camYaw.toFixed(4),+this.camRoll.toFixed(4)],vm:[+this.vmX.toFixed(3),+this.vmY.toFixed(3),+this.vmZ.toFixed(3)]}}};function Co(e,t,n){return e<t?t:e>n?n:e}var wo=4,To=-128,Eo=64;function Do(e){return Math.max(0,Math.min(63,Math.floor((e-To)/wo)))}function Oo(e){return Math.max(0,Math.min(63,Math.floor((e-To)/wo)))}function ko(e,t){return t*Eo+e}var Ao=class{blocked=new Uint8Array(4096);dist=new Int16Array(4096);dirX=new Float32Array(4096);dirZ=new Float32Array(4096);dirty=!0;lastPx=9999;lastPz=9999;cool=0;rebuild(e){this.blocked.fill(0);for(let t of e){if(t.maxY<.8||t.minY>2.2)continue;let e=Do(t.minX),n=Do(t.maxX),r=Oo(t.minZ),i=Oo(t.maxZ);for(let t=r;t<=i;t++)for(let r=e;r<=n;r++)this.blocked[ko(r,t)]=1}this.dirty=!0}tick(e,t,n){this.cool-=e,!(this.cool>0&&Math.hypot(t-this.lastPx,n-this.lastPz)<3&&!this.dirty)&&(this.cool=.45,this.lastPx=t,this.lastPz=n,this.dirty=!1,this.bake(t,n))}bake(e,t){let n=this.dist;n.fill(32767);let r=Do(e),i=Oo(t),a=new Int32Array(4096),o=0,s=0,c=ko(r,i);n[c]=0,a[s++]=c;let l=this.blocked;for(;o<s;){let e=a[o++],t=n[e]+1,r=e%Eo,i=e/Eo|0;for(let e=0;e<8;e++){let o=e===0||e===4||e===5?-1:+(e===1||e===6||e===7),u=e===2||e===4||e===7?-1:+(e===3||e===5||e===6),d=r+o,f=i+u;if(d<0||f<0||d>=Eo||f>=Eo||o!==0&&u!==0&&(l[ko(r+o,i)]||l[ko(r,i+u)]))continue;let p=ko(d,f);l[p]&&p!==c||n[p]<=t||(n[p]=t,a[s++]=p)}}let u=this.dirX,d=this.dirZ;u.fill(0),d.fill(0);for(let e=0;e<Eo;e++)for(let t=0;t<Eo;t++){let r=ko(t,e);if(l[r])continue;let i=n[r],a=0,o=0;for(let r=0;r<8;r++){let s=r===0||r===4||r===5?-1:+(r===1||r===6||r===7),c=r===2||r===4||r===7?-1:+(r===3||r===5||r===6),l=t+s,u=e+c;if(l<0||u<0||l>=Eo||u>=Eo)continue;let d=n[ko(l,u)];d<i&&(i=d,a=s,o=c)}let s=Math.hypot(a,o)||1;u[r]=a/s,d[r]=o/s}}dir(e,t){let n=ko(Do(e),Oo(t));return{x:this.dirX[n]??0,z:this.dirZ[n]??0}}blockedAt(e,t){return this.blocked[ko(Do(e),Oo(t))]===1}},jo={wraith:[{kind:`ammo`,chance:.42},{kind:`health`,chance:.18},{kind:`stone`,chance:.04,pityId:`stone-common`,pityAt:18}],shade:[{kind:`ammo`,chance:.35},{kind:`health`,chance:.22},{kind:`stone`,chance:.06,pityId:`stone-common`,pityAt:16}],sentinel:[{kind:`ammo`,chance:.55},{kind:`health`,chance:.28},{kind:`stone`,chance:.1,pityId:`stone-elite`,pityAt:8}],construct:[{kind:`ammo`,chance:.7},{kind:`health`,chance:.45},{kind:`stone`,chance:.18,pityId:`stone-elite`,pityAt:6}],boss:[{kind:`health`,chance:1},{kind:`stone`,chance:1,pityId:`stone-boss`,pityAt:1}]},Mo={ammo:`Reserves of the Blood Crown`,health:`Vital ichor`,stone:`A Sovereign Stone`};function No(e,t,n=Math.random){let r=jo[e]??jo.wraith??[],i=[];for(let e of r){let r=n()<e.chance;if(e.pityId){let n=(t[e.pityId]??0)+1;e.pityAt&&n>=e.pityAt&&(r=!0),t[e.pityId]=r?0:n}r&&i.push({kind:e.kind,label:Mo[e.kind]})}return i}var Po=1.58,Fo=.38,Io=1.72,Lo=1;function Ro(e,t,n=1){let r=t.includes(`wall`)?`wall`:t.includes(`column`)?`column`:t.includes(`energy`)?`ember`:`floor`,i=new It(Ma(r));return i.colorSpace=me,i.wrapS=i.wrapT=Ze,i.repeat.set(n,n),i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=Ct,i.magFilter=He,e.load(t,e=>{e?.image&&(i.image=e.image,i.needsUpdate=!0,e.dispose())}),i}var zo=class{canvas;renderer;scene=new Nt;camera;weaponCam;yawObj=new Fe;input=new pa;audio=new ma;world;profile;timer=new ie;acc=0;running=!0;disposed=!1;_cleaned=!1;_probe=null;paused=!1;simReady=!1;_booted=!1;hash=new ha(8);recoilSim=new So;nav=new Ao;shapes=null;checkpoint=Ye[0];pity={};flipT=0;flipYaw=0;wpBeam=null;flipPitch0=0;saveAcc=0;jumpWasHeld=!1;engine=7;yaw=0;pitch=0;px=0;py=0;pz=48;vx=0;vy=0;vz=0;grounded=!0;coyote=0;jumpBuf=0;freeze=0;health=100;weapon=0;mag=Bt.map(e=>e.mag);reserve=Bt.map(e=>e.reserve);lastShot=Bt.map(()=>0);reloadT=0;charge=0;runes=new Set;kills=0;time=0;bob=0;trauma=0;hitmarker=0;dmgFlash=0;msg=``;msgT=0;stepT=0;viewmodel=new O;weapons=[];muzzle;muzzleT=0;swayX=0;swayY=0;_vmRest={x:.3,y:-.28,z:-.58};enemies=[];nextId=1;projectiles=[];projPool=[];particles=[];partPool=[];partGeo=new nt(1,6,6);partMat=new q({color:16724821,transparent:!0,opacity:1});ray=new We;ndc=new y(0,0);_f=new A;_r=new A;_up=new A(0,1,0);_q=new f;_origin=new A;_dir=new A;hudAcc=0;boss=null;ended=!1;mats={};textures=[];locked=!1;fill;lance;lanceMat;lanceT=0;chargeGlow;moments=[];momentT=0;currentMoment=null;npcs=[];npcLine=0;constructor(e){this.canvas=e,this.renderer=new aa({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!0,failIfMajorPerformanceCaveat:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,window.matchMedia(`(pointer: coarse)`).matches?1.25:2)),this.renderer.setSize(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight,!1),this.renderer.outputColorSpace=me,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.35,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.setClearColor(1705996,1),this.renderer.debug.checkShaderErrors=!0,this.renderer.debug.onShaderError=(e,t,n,r)=>{let i=e.getShaderInfoLog(n)||``,a=e.getShaderInfoLog(r)||``,o=e.getProgramInfoLog(t)||``;this.lastErr=`${i} ${a} ${o}`.trim().slice(0,280),console.warn(`[crimson shader]`,this.lastErr)},this.camera=new H(78,1,.08,900),this.weaponCam=new H(68,1,.04,4),this.weaponCam.layers.set(Lo),this.camera.layers.enable(0),this.yawObj.add(this.camera),this.scene.add(this.yawObj),this.muzzle=new s(16737860,0,6,2),this.muzzle.layers.enable(0),this.muzzle.layers.enable(Lo),this.camera.add(this.muzzle),this.fill=new s(16763060,.55,3,2),this.fill.position.set(.1,.1,.2),this.fill.layers.enable(0),this.fill.layers.enable(Lo),this.camera.add(this.fill),this.chargeGlow=new s(16729190,0,8,2),this.chargeGlow.position.set(.2,-.1,-.6),this.chargeGlow.layers.enable(0),this.chargeGlow.layers.enable(Lo),this.camera.add(this.chargeGlow),this.viewmodel.layers.set(Lo),this.camera.add(this.viewmodel),this.lanceMat=new q({color:16733559,transparent:!0,opacity:0,blending:2,depthWrite:!1});let t=new K(.05,.16,1,8);this.lance=new U(t,this.lanceMat),this.lance.visible=!1,this.scene.add(this.lance),this.resize()}async start(){if(this.disposed)return;this.profile=E(P.getState().seed),this.input.attach(this.canvas),this.audio.unlock();let e=P.getState().settings;if(this.audio.setVolume(e.volume),this.audio.setMuted(e.muted),this.audio.setDrone(this.profile.droneHz),this._unlockAudio=()=>this.audio.unlock(),window.addEventListener(`pointerdown`,this._unlockAudio),window.addEventListener(`keydown`,this._unlockAudio),window.addEventListener(`touchend`,this._unlockAudio),this.bootVisual(),this.resize(),this.render(),this.timer.reset(),this.timer.update(),this.renderer.setAnimationLoop(()=>this.frame()),this.exposeControls(),window.__crimsonInput={fire:e=>this.input.ui.fire(e),ads:e=>this.input.ui.ads(e),jump:()=>this.input.ui.jump(),reload:()=>this.input.ui.reload(),nextWeapon:()=>this.input.ui.cycle(1),prevWeapon:()=>this.input.ui.cycle(-1),sprint:e=>this.input.ui.sprint(e),interact:()=>this.input.ui.interact(),pause:()=>this.input.ui.pause(),arm:e=>this.input.ui.arm(e),camera:()=>this.cycleCam(),bag:()=>this.input.ui.bag(),map:()=>this.input.ui.map(),skill:()=>this.input.ui.skill(),tree:()=>this.input.ui.tree(),move:(e,t)=>this.input.ui.move?.(e,t),buySkill:e=>this.buySkill(e),bindSkill:e=>this.bindSkill(e),gyro:e=>{this.input.setGyroAllowed?.(e),e&&this.input.enableGyro?.()},pairDualSense:()=>this.input.pairDualSense?.(),status:()=>this.input.status?.()},await new Promise(e=>requestAnimationFrame(()=>e(null))),!this.disposed){try{this.loadWorld()}catch(e){console.warn(`loadWorld`,e),this.lastErr=String(e?.message||e)}if(!this.disposed){if(this.setQuality(e.quality),this.buildWeapons(),this.spawnEnemies(),this.bindLock(),this.onResize=()=>this.resize(),window.addEventListener(`resize`,this.onResize),document.addEventListener(`visibilitychange`,this.onVis),this.owm=new oo(this.profile.code,{announce:e=>{this.msg=`${e.name} — ${e.description}`,this.msgT=4.4,this.audio.thunder()},spawn:(e,t,n)=>this.makeEnemy(e,t,0,n,!1),gift:(e,t,n)=>this.world.gift(e,t,n),heal:e=>{this.health=Math.min(this.maxHealth||100,this.health+e)},stagger:()=>{this.staggerT=1.15,this.trauma=1},chargeAnkh:e=>{this.charge=Math.max(this.charge,e)},gateBite:()=>{this.trauma=.6},shove:()=>{this.vx+=(Math.random()-.5)*8,this.vz+=(Math.random()-.5)*8,this.trauma=.8},pos:()=>({x:this.px,z:this.pz})}),this.disposed){this.renderer.setAnimationLoop(null);return}this.simReady=!0,this.tell(`You stand on the Threshold under the arms of the galaxy. The runes are watching. Claim the Six Names.`),this.pushHud()}}}bootVisual(){if(this._booted)return;this._booted=!0,this.scene.background=new R(1312780),this.scene.fog=new b(1312780,70,340);let e=new ke(16763056,2754576,1.15),t=new pe(16765096,1.45);t.position.set(-18,90,36);let n=new s(16720452,4.8,120,1.4);n.position.set(0,16,28);let r=new s(16724821,6.5,180,1.2);r.position.set(-48,58,-70),e.layers.enable(0),e.layers.enable(Lo),t.layers.enable(0),t.layers.enable(Lo),this.scene.add(e,t,n,r);let i=new q({color:4855842,side:1,depthWrite:!1,fog:!1,toneMapped:!1}),a=new U(new nt(620,24,16),i);a.renderOrder=-10,a.name=`boot-sky`,this.scene.add(a),this.bootSkyMat=i;let o=new U(new L(280,280),new q({color:4857880,toneMapped:!1,fog:!0}));o.rotation.x=-Math.PI/2,o.position.y=-.04,o.name=`boot-floor`,this.scene.add(o),this.px=0,this.py=.35,this.pz=68,this.yaw=0,this.pitch=-.08,this.yawObj.rotation.y=0,this.camera.rotation.set(-.08,0,0),this.yawObj.position.set(0,Po,68)}onResize=()=>{};onVis=()=>{this.audio.resume(),document.hidden&&this.input.keys.clear()};loadWorld(){let e=new tt;e.setCrossOrigin(`anonymous`);let t=Ro(e,`/textures/floor.jpg`,28),n=Ro(e,`/textures/wall.jpg`,3),r=Ro(e,`/textures/column.jpg`,2),i=Ro(e,`/textures/energy.jpg`,2),a=Ro(e,`/textures/water.jpg`,18);this.textures.push(t,n,r,i,a),this.mats.floor=Na({kind:`floor`,map:t,color:13153456,glow:1.55,scale:3.1}),this.mats.wall=Na({kind:`wall`,map:n,color:12101796,glow:1.35,scale:4.2}),this.mats.column=Na({kind:`column`,map:r,color:12890282,glow:1.7,scale:5}),this.mats.energy=new q({map:i,color:16720452,transparent:!0,opacity:.95,blending:2,depthWrite:!1,toneMapped:!1}),this.mats.water=new Ue({map:a,color:G.blood,roughness:.28,metalness:.45,emissive:G.blood,emissiveIntensity:.55,transparent:!0,opacity:.92}),this.mats.ember=Na({kind:`ember`,color:G.ember,crack:dt(G.ember,this.profile.code,.04),glow:2.4+this.profile.glow*.35,scale:6.2}),this.mats.body=Na({kind:`armor`,color:G.void,glow:1.6,scale:7.4});let o=(t,n=!0)=>{let r=new It(Ma(`wall`));return r.colorSpace=me,r.wrapS=r.wrapT=Pt,r.anisotropy=8,this.textures.push(r),e.load(t,e=>{e?.image&&(r.image=e.image,r.needsUpdate=!0,e.dispose())}),new q({map:r,fog:n,side:2,toneMapped:!1,color:16777215})};this.mats.cardStairs=o(`/lore/palace-stairs.jpg`,!1),this.mats.cardVaelith=o(`/lore/vaelith-field.jpg`,!1),this.mats.cardRynara=o(`/lore/rynara-basin.jpg`,!1),this.mats.cardSanguara=o(`/lore/sanguara-pool.jpg`,!1),this.mats.cardNyxara=o(`/lore/nyxara-isles.jpg`,!1),this.mats.cardThrone=o(`/lore/throne-hall.jpg`),this.mats.cardApproach=o(`/lore/palace-approach.jpg`,!1),this.mats.portraitSentinel=o(`/lore/sentinel.jpg`),this.mats.portraitShade=o(`/lore/shade.jpg`),this.mats.portraitConstruct=o(`/lore/construct.jpg`),this.mats.portraitHood=o(`/lore/hunter-hood.jpg`),this.mats.portraitVaelith=o(`/lore/vaelith.jpg`),this.mats.portraitRynara=o(`/lore/rynara.jpg`),this.mats.portraitSanguara=o(`/lore/sanguara.jpg`),this.mats.portraitNyxara=o(`/lore/nyxara.jpg`),this.mats.portraitEryndra=o(`/lore/eryndra.jpg`),this.mats.portraitAelith=o(`/lore/aelith.jpg`),this.mats.portraitBoss=o(`/lore/aelith-boss.jpg`),this.mats.portraitKnight=o(`/lore/knight.jpg`),this.mats.portraitTitan=o(`/lore/construct-titan.jpg`),this.mats.portraitAnkh=o(`/lore/aelith-ankh.jpg`),this.mats.portraitNyxStand=o(`/lore/nyxara-stand.jpg`),this.mats.portraitOrigin=o(`/lore/aelith-origin.png`),this.mats.portraitWarden=o(`/lore/char-warden.jpg`),this.mats.portraitReaver=o(`/lore/char-reaver.jpg`),this.mats.portraitGunner=o(`/lore/char-gunner.jpg`),this.mats.portraitWeaver=o(`/lore/char-weaver.jpg`),e.load(`/textures/sky.jpg`,e=>{e?.image&&(e.colorSpace=me,e.mapping=303,this.bootSkyMat&&(this.bootSkyMat.map=e,this.bootSkyMat.color.set(16777215),this.bootSkyMat.needsUpdate=!0),this.textures.push(e),this.scene.environment=e)}),this.world=new Da(this.mats,this.profile),this.world.build(),this.world.setGateOpen(!1),this.scene.add(this.world.group),this.rebuildHash(),this.px=0,this.py=.35,this.pz=68,this.yaw=0,this.pitch=-.08,this.yawObj.rotation.y=0,this.camera.rotation.set(-.08,0,0),this.yawObj.position.set(0,Po,68),this.owned=new Set([`ember-fortitude`]),this.skillPts=2,this.activeSkill=`ember-fortitude`,this.treeOpen=!1,this.bagOpen=!1,this.atlasOpen=!1,this.fortitudeT=0,this.coilT=0,this.skillCd=0,this.skillCastT=0,this.skillCast=null,this.grace=.45,this.maxHealth=100,this.staggerT=0,this.nearPrompt=``,this.nearKey=`F`;let s=M.find(e=>e.id===P.getState().settings.character)||M[0],c=e.load(s.portrait);c.colorSpace=me;let l=e.load(`/lore/hunter-body.jpg`);l.colorSpace=me,this.textures.push(c,l),this.hunter=Ga(c,l,this.profile.ember),this.hunter.root.visible=!1,this.scene.add(this.hunter.root),this.charId=s.id,this.spawnNpcs(),this.applyCloudSave(),this.dressPalace(),this.rebuildHash(),this.nav.rebuild(this.world.colliders);let u=Pe();u?.checkpoint&&(this.checkpoint=u.checkpoint),u?.pity&&(this.pity=u.pity),this.yawObj.position.set(this.px,this.py+Po,this.pz),this.render()}dressPalace(){this.shapes=new Ta(this.scene,1);let e=this.profile?.ember??16720452;this.shapes.dressPalace(e,Ye)}rebuildHash(){if(!this.world)return;let e=this.shapes?.colliders?.()??[];this.hash.rebuild([...this.world.colliders,...e]),this.nav.rebuild(this.hash.all)}nearBoxes(e,t,n){return this.hash.all.length?this.hash.query(e,t,n):this.world?.colliders||[]}buildWeapons(){let e=e=>{let t=new O;e(t),t.traverse(e=>e.layers.set(Lo)),t.visible=!1,this.viewmodel.add(t),this.weapons.push(t)},t=Ia({ember:2228232,glow:.9}),n=La(this.profile.ember),r=new Ue({color:11569738,metalness:.85,roughness:.28,emissive:3809800,emissiveIntensity:.25});e(e=>{e.add($(new B(.08,.12,.42),t,0,-.02,0));let r=new K(.03,.035,.55,8);r.rotateX(Math.PI/2),e.add($(r,t,0,.02,-.38)),e.add($(new B(.06,.14,.08),t,.02,-.12,.06)),e.add($(new B(.04,.04,.08),n,0,.04,-.62))}),e(e=>{let i=new K(.025,.03,.7,8);i.rotateX(Math.PI/2),e.add($(i,t,.02,-.04,-.2)),e.add($(new kt(.09,0),n,.02,.02,-.58)),e.add($(new N(.13,.015,6,16),r,.02,.02,-.58))}),e(e=>{e.add($(new B(.14,.14,.32),t,0,-.02,-.1));let r=new K(.02,.022,.28,6);r.rotateX(Math.PI/2),e.add($(r,t,-.04,.02,-.32)),e.add($(r.clone(),t,.04,.02,-.32)),e.add($(new B(.1,.16,.08),n,0,-.08,.02))}),e(e=>{e.add($(new B(.06,.22,.06),r,0,0,-.2)),e.add($(new N(.1,.018,8,16),r,0,.16,-.2)),e.add($(new B(.18,.05,.05),r,0,-.02,-.2));let t=new K(.02,.035,.4,8);t.rotateX(Math.PI/2),e.add($(t,n,0,.04,-.48))}),this.weapons[0].visible=!0,this.viewmodel.position.set(.3,-.28,-.58);let i=e=>{let t=new O;e(t),t.traverse(e=>e.layers.set(Lo)),t.visible=!1,this.viewmodel.add(t),this.weapons.push(t)};i(e=>{let n=new K(.018,.022,.95,8);n.rotateX(Math.PI/2),e.add($(n,t,.02,.02,-.52)),e.add($(new B(.07,.11,.28),t,.02,-.04,.04))}),i(e=>{e.add($(new B(.12,.1,.36),t,0,-.02,-.08));let r=new K(.012,.012,.62,6);r.rotateX(Math.PI/2),e.add($(r,n,-.035,.03,-.42)),e.add($(r.clone(),n,.035,.03,-.42))}),i(e=>{e.add($(new K(.018,.022,.72,8),t,.12,-.08,-.22)),e.add($(new B(.42,.08,.04),n,.12,.22,-.22))}),i(e=>{e.add($(new B(.04,.08,.62),n,.14,-.02,-.28)),e.add($(new B(.05,.12,.1),t,.14,-.06,.08))}),i(e=>{e.add($(new K(.016,.02,.85,8),t,.1,-.12,-.18)),e.add($(new N(.16,.02,6,14,Math.PI*1.2),n,.1,.28,-.18))}),i(e=>{let r=new K(.016,.02,.95,8);r.rotateX(Math.PI/2),e.add($(r,t,.08,-.04,-.28)),e.add($(new d(.05,.18,8),n,.08,-.02,-.78))}),i(e=>{e.add($(new K(.02,.024,.7,8),t,.14,-.1,-.18)),e.add($(new B(.22,.22,.14),n,.14,.28,-.18))}),i(e=>{e.add($(new B(.08,.08,.18),n,.16,-.08,-.22)),e.add($(new B(.08,.08,.18),n,-.08,-.08,-.18))})}spawnEnemies(){for(let e of this.world.spawns)e.kind===`construct`&&!this.world.gateOpen?this.makeEnemy(e.kind,e.x,0,e.z,!0):this.makeEnemy(e.kind,e.x,0,e.z,!1)}makeEnemy(e,t,n,r,i){let a={wraith:{hp:42,speed:4.6,range:2.1,cd:.85,dmg:9,r:.45,h:1.8},sentinel:{hp:70,speed:2.4,range:18,cd:1.35,dmg:12,r:.55,h:1.9},construct:{hp:150,speed:1.7,range:2.6,cd:1.2,dmg:16,r:.7,h:2.4},shade:{hp:48,speed:5.4,range:2,cd:.7,dmg:11,r:.4,h:1.6},boss:{hp:720,speed:3.2,range:22,cd:.9,dmg:18,r:1.1,h:4.4}}[e],o=e===`boss`?1+(this.profile.enemyHpMul-1)*.5:this.profile.enemyHpMul,s=new O;s.position.set(t,n,r);let c=this.enemyMesh(e);s.add(c),c.userData.kind=e===`boss`?`boss`:`enemy`,c.userData.eid=this.nextId,this.scene.add(s);let l={id:this.nextId++,kind:e,root:s,hp:Math.round(a.hp*o),max:Math.round(a.hp*o),speed:a.speed*this.profile.enemySpdMul,range:a.range,cooldown:a.cd,cd:Math.random()*a.cd,damage:a.dmg,radius:a.r,height:a.h,alive:!i,flash:0,hit:c,homeX:t,homeZ:r,aware:!1,state:`idle`,stateT:Math.random()*2,windup:0,lastX:t,lastZ:r,chargeT:0,strafe:Math.random()<.5?1:-1,level:Math.max(1,Math.round((this.profile.bossLevel||1)*(e===`boss`?1:.08+Math.random()*.12)))};return s.traverse(e=>{e.userData.eid=l.id,e.userData.kind=l.kind===`boss`?`boss`:`enemy`}),i&&(s.visible=!1),this.enemies.push(l),l}enemyMesh(e){let t=new O,n={wraith:this.mats.portraitHood||this.mats.portraitShade,sentinel:this.mats.portraitKnight||this.mats.portraitSentinel,construct:this.mats.portraitTitan||this.mats.portraitConstruct,shade:this.mats.portraitShade,boss:this.mats.portraitBoss||this.mats.portraitAelith}[e],r=Ka(e,n&&n.map?n.map:null);t.add(r.root),t.userData.rig=r;let i=e===`boss`?5.6:e===`construct`?3.4:e===`sentinel`?2.8:2.35,a=new U(new he(e===`boss`?.7:.38,i*.55,4,8),new q({visible:!1}));a.position.y=i*.42,t.add(a);let o=new U(new l(.42,12),new q({color:0,transparent:!0,opacity:.5,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.03,t.add(o),t}spawnBoss(){this.boss||(this.boss=this.makeEnemy(`boss`,0,0,-8,!1),this.queueMoment({title:ne[5].title,epithet:ne[5].epithet,verse:ne[5].verse.slice(0,2),body:`Aelith the Crimson takes form. Unmake her — or be written into her runes.`}),this.audio.bossRoar(),this.audio.explode(),this.trauma=Math.min(1,this.trauma+.7))}bindLock(){let e=()=>{this.locked=document.pointerLockElement===this.canvas};document.addEventListener(`pointerlockchange`,e),this.canvas.addEventListener(`click`,()=>{if(P.getState().screen!==`playing`||this.overlayOpen()||(this.audio.unlock(),this.locked=!0,this.input.isCoarse))return;let e=this.canvas.requestPointerLock({unadjustedMovement:!0});e&&typeof e.catch==`function`&&e.catch(()=>this.canvas.requestPointerLock())}),this._lockOff=()=>document.removeEventListener(`pointerlockchange`,e)}_lockOff=()=>{};_unlockAudio=()=>{};setPaused(e){this.paused=e,e||this.audio.unlock(),e&&document.pointerLockElement&&document.exitPointerLock()}frame(){if(!this.running||this.disposed)return;this.timer.update();let e=Math.min(this.timer.getDelta(),.08);if(P.getState().screen===`playing`&&!this.paused&&!this.ended){if((this.input.hasActivity()||this.input.padConnected||this.input.firePressed)&&(this.locked=!0),this.simReady){this.acc+=e;let t=1/60,n=0;for(;this.acc>=t&&n++<6;)this.fixed(t),this.acc-=t}this.visual(e)}else this.acc=0,this.input.poll(),this.paused&&this.input.pausePressed&&P.getState().screen===`paused`&&(P.getState().setScreen(`playing`),this.setPaused(!1)),this.visual(e);this.render(),this.hudAcc+=e,this.hudAcc>.08&&(this.hudAcc=0,this.simReady&&this.pushHud()),this.input.endFrame()}fixed(e){if(this.time+=e,this.input.poll(),this.grace>0&&(this.grace=Math.max(0,this.grace-e)),this.fortitudeT>0&&(this.fortitudeT=Math.max(0,this.fortitudeT-e)),this.coilT>0&&(this.coilT=Math.max(0,this.coilT-e)),this.skillCd>0&&(this.skillCd=Math.max(0,this.skillCd-e)),this.skillCastT>0&&(this.skillCastT=Math.max(0,this.skillCastT-e),this.skillCastT<=0&&(this.skillCast=null)),this.staggerT>0&&(this.staggerT=Math.max(0,this.staggerT-e)),this.owm&&this.owm.update(e),this.applyWorldMoments(e),this.input.pausePressed&&P.getState().screen===`playing`&&(this.grace||0)<=0&&(P.getState().setScreen(`paused`),this.setPaused(!0)),this.input.bagPressed&&this.toggleBag(),this.input.mapPressed&&this.toggleAtlas(),this.input.treePressed&&this.toggleTree(),this.input.cameraPressed&&this.cycleCam(),this.input.skillPressed&&this.triggerSkill(),this.momentT>0&&(this.momentT-=e,this.momentT<=0&&this.showNextMoment()),this.freeze>0){this.freeze-=e,this.look(e),this.visualJuice(e);return}this.look(e),this.move(e),this.weaponsTick(e),this.pickups(),this.touchCheckpoints(),this.nav.tick(e,this.px,this.pz),this.enemiesTick(e),this.projectilesTick(e),this.particlesTick(e),this.world.update(this.time),this.msgT>0&&(this.msgT-=e),this.hitmarker=Math.max(0,this.hitmarker-e*4),this.dmgFlash=Math.max(0,this.dmgFlash-e*2.2),this.trauma=Math.max(0,this.trauma-e*1.6),this.muzzleT=Math.max(0,this.muzzleT-e),this.muzzle.intensity=this.muzzleT>0?8:0,this.lanceT=Math.max(0,this.lanceT-e),this.health<=0&&!this.ended&&(this.ended=!0,this.audio.playerDeath(),P.getState().setScreen(`dead`),document.pointerLockElement&&document.exitPointerLock())}visualJuice(e){this.muzzleT=Math.max(0,this.muzzleT-e),this.muzzle.intensity=this.muzzleT>0?8:0,this.lanceT=Math.max(0,this.lanceT-e)}overlayOpen(){return this.bagOpen||this.atlasOpen||this.treeOpen}spawnNpcs(){this.npcs=[];for(let e of co){let t=Ka(e.kind);t.root.position.set(e.x,e.y,e.z),t.root.rotation.y=Math.atan2(this.px-e.x,this.pz-e.z),this.scene.add(t.root),this.npcs.push({spec:e,rig:t,line:0}),qa(t,0,!0,0,0,0,.4,0)}}applyCloudSave(){let e=P.getState().cloudSave;if(e){this.owned=new Set(e.skills.length?e.skills:[`ember-fortitude`]),this.skillPts=e.skillPts??2,e.characterId&&this.applyCharacter(e.characterId),e.pity&&(this.pity={...e.pity}),e.checkpoint&&(this.checkpoint=e.checkpoint),typeof e.kills==`number`&&(this.kills=e.kills);for(let t of e.runes||[]){this.runes.add(t);let e=this.world.pickups.find(e=>e.kind===`rune`&&e.name===t);e&&(e.taken=!0,e.mesh.visible=!1),this.world.quenchRune?.(t)}[...this.runes].filter(e=>e!==`eryndra`&&e!==`aelith`).length>=4&&(this.world.setGateOpen(!0),this.rebuildHash(),this.tell(`The gate remembers your oath.`))}}hearNpcs(){let e=null,t=2.6;for(let n of this.npcs){let r=n.rig.root.position.x-this.px,i=n.rig.root.position.z-this.pz,a=Math.hypot(r,i);a<t&&(t=a,e=n);let o=Math.atan2(this.px-n.rig.root.position.x,this.pz-n.rig.root.position.z);n.rig.root.rotation.y=o,qa(n.rig,this.time*1.4,!0,0,0,0,this.time,0)}if(e&&(this.nearPrompt=`Hear ${e.spec.name}`,this.nearKey=this.input.interactGlyph?.()||`F`,this.input.interactPressed)){let t=e.spec.lines||so[e.spec.kind]||[],n=t[e.line%Math.max(1,t.length)]||`${e.spec.name} keeps the silence.`;e.line+=1,this.tell(n),this.audio.ui?.(`equip`),this.queueMoment({title:e.spec.name,epithet:e.spec.epithet,verse:[n],body:n})}}applyWorldMoments(e){let t=this.owm?.flags;if(!(!t||!this.world)){if(this.world.syncMoment({ember:!!t.emberFloor,jump:t.jumpMul||1,night:t.night||1,tide:t.bloodPull||0,resist:t.resist||0}),this.world.skySpin=t.skySpin||1,this.scene.fog&&this.scene.fog.isFog){let e=Math.max(1,t.night||1);this.scene.fog.near=48/e,this.scene.fog.far=220/Math.sqrt(e),this.scene.fog.color.setHex(G.void),this.scene.background=new R(G.void)}if(t.regen>0&&(this.health=Math.min(this.maxHealth||100,this.health+t.regen*e)),t.magnet)for(let t of this.world.pickups){if(t.taken||t.kind===`rune`)continue;let n=this.px-t.mesh.position.x,r=this.pz-t.mesh.position.z,i=Math.hypot(n,r);i<14&&i>.2&&(t.mesh.position.x+=n/i*9*e,t.mesh.position.z+=r/i*9*e)}t.emberFloor&&this.grounded&&!P.getState().settings.immortal&&(this.health=Math.max(1,this.health-4*e))}}toggleBag(){this.atlasOpen=!1,this.treeOpen=!1,this.bagOpen=!this.bagOpen,this.bagOpen?(document.pointerLockElement&&document.exitPointerLock(),this.audio.ui(`bag`),this.tell(`The crimson bag opens. Choose an arm.`)):(this.audio.ui(`close`),this.canvas.requestPointerLock(),this.locked=!0)}toggleAtlas(){this.bagOpen=!1,this.treeOpen=!1,this.atlasOpen=!this.atlasOpen,this.atlasOpen?(document.pointerLockElement&&document.exitPointerLock(),this.audio.ui(`map`),this.tell(`The Pulse map unfolds.`)):(this.audio.ui(`close`),this.canvas.requestPointerLock(),this.locked=!0)}toggleTree(){this.bagOpen=!1,this.atlasOpen=!1,this.treeOpen=!this.treeOpen,this.treeOpen?(document.pointerLockElement&&document.exitPointerLock(),this.audio.ui(`tree`),this.tell(`The four branches open. Strength. Magic. Attack. Minerals.`)):(this.audio.ui(`close`),this.canvas.requestPointerLock(),this.locked=!0)}cycleCam(){let e=[`fps`,`tps`,`spec`],t=P.getState().settings.cam||`fps`,n=e[(e.indexOf(t)+1)%3];P.getState().patchSettings({cam:n}),this.tell(n===`fps`?`View · First eye`:n===`tps`?`View · Over shoulder`:`View · Spectator`),this.pushHud()}mods(){return jt([...this.owned||[]])}bindSkill(e){let t=ge(e);!t?.active||!this.owned?.has(e)||(this.activeSkill=e,this.tell(`${t.name} bound to Q.`))}buySkill(e){let t=ge(e);if(t){if(this.owned?.has(e)){t.active&&this.bindSkill(e);return}if(t.requires&&!this.owned.has(t.requires)){this.audio.ui(`deny`),this.tell(`A deeper Name is required.`);return}if((this.skillPts??0)<t.cost){this.audio.ui(`deny`),this.tell(`The tree is hungry. Claim Names. Spill blood.`);return}this.skillPts-=t.cost,this.owned.add(e),this.maxHealth=100+this.mods().life,this.health=Math.min(this.maxHealth,this.health+(t.life||0)),t.active&&(this.activeSkill=e),this.tell(`${t.name} takes root.`),this.audio.skill(t.active||`fortitude`,t.id)}}triggerSkill(){if(this.overlayOpen()||this.ended)return;if((this.skillCd||0)>0){this.audio.skillFail(),this.tell(`The branch is still cooling.`);return}let e=ge(this.activeSkill||`ember-fortitude`),t=e?.active||`fortitude`,n=this.yawObj.position.clone().add(new A(0,1.1,0));if(t===`fortitude`){if(this.fortitudeT>0){this.audio.skillFail();return}this.fortitudeT=8,this.tell(`Ember Fortitude — in crimson flame, we endure.`)}else if(t===`surge`){if(this.fortitudeT=5,e?.id===`dual-surge`){let e=-Math.sin(this.yaw),t=-Math.cos(this.yaw);this.dashToward(e,t,6),this.melee?.(48,4.4),this.tell(`Crimson Surge + Shadow Lunge.`)}else this.tell(`Crimson Surge.`)}else if(t===`lunge`){let e=-Math.sin(this.yaw),t=-Math.cos(this.yaw);this.dashToward(e,t,6),this.melee?.(40,4),this.tell(`Shadow Lunge.`)}else if(t===`tide`)this.health=Math.min(this.maxHealth||100,this.health+28),this.tell(`Tide Invocation.`);else if(t===`carapace`)this.fortitudeT=10,this.tell(`Night Carapace.`);else if(t===`coil`)this.coilT=6,this.tell(`Precision Coil.`);else if(t===`whisper`){for(let t of this.enemies)t.alive&&Math.hypot(t.root.position.x-this.px,t.root.position.z-this.pz)<18&&(t.cd=Math.max(t.cd,e?.id===`final-whisper`?2.6:1.6));this.tell(e?.id===`final-whisper`?`Final Form Whisper.`:`Void Whisper.`)}else t===`ritual`&&(this.blast(n,9,42),this.tell(`Circle of Four.`),this.trauma=.5);this.skillCd=t===`ritual`||t===`whisper`?8:5,this.skillCastT=1.55,this.skillCast=e?{id:e.id,name:e.name,art:e.art||e.icon,kind:t}:null,this.spark(n,t===`ritual`?3.2:2),this.audio.skill(t,e?.id||``),this.trauma=Math.min(1,this.trauma+.25)}dashToward(e,t,n){let r=Math.hypot(e,t)||1,i=e/r,a=t/r,o=n/10;for(let e=0;e<10;e++){let e=this.px+i*o,t=this.pz+a*o,n=Math.max(this.py,this.stepFloor(e,t,this.py,.65));if(this.solidAt(e,n,t))break;this.px=e,this.pz=t,this.py=n}}remain(){this.ended=!1,this.health=Math.max(this.health,(this.maxHealth||100)*.55),this.setPaused(!1),this.grace=Math.max(this.grace,1.2),this.persistRun(),this.tell(`The palace grows quiet. You may walk the grounds again.`)}persistRun(){let e={version:4,code:String(this.profile?.padded||this.profile?.code||`63821`),runes:[...this.runes],skills:[...this.owned||[]],skillPts:this.skillPts||0,characterId:this.charId||`warden`,checkpoint:this.checkpoint||Ye[0],pity:this.pity||{},kills:this.kills||0};Lt(e),P.getState().setCloudSave({code:e.code,runes:e.runes,skills:e.skills,skillPts:e.skillPts,characterId:e.characterId,checkpoint:e.checkpoint,pity:e.pity,kills:e.kills})}touchCheckpoints(){let e=Ot(this.px,this.pz,4.6);e&&(this.checkpoint?.id!==e.id&&(this.checkpoint=e,this.persistRun(),this.tell(`Crystal binds — ${e.name}`),this.audio.rune()),this.nearPrompt||(this.nearPrompt=`Bound · ${e.name}`,this.nearKey=this.input.interactGlyph?.()||`F`))}riseAtCheckpoint(){let e=this.checkpoint||Ye[0];this.ended=!1,this.health=this.maxHealth||100,this.px=e.x,this.py=e.y||0,this.pz=e.z,this.yaw=e.yaw||0,this.pitch=-.08,this.vx=0,this.vy=0,this.vz=0,this.grounded=!0,this.coyote=.1,this.flipT=0,this.grace=1.8,this.trauma=0,this.dmgFlash=0,this.freeze=0,this.yawObj.rotation.y=this.yaw,this.yawObj.position.set(this.px,this.py+Po,this.pz),this.setPaused(!1),this.persistRun(),this.tell(`Rise — ${e.name}`),this.audio.rune(),this.pushHud()}setQuality(e){this.quality=e||1080;let t=window.devicePixelRatio||1,n=window.matchMedia(`(pointer: coarse)`).matches,r=this.quality>=1080?Math.min(n?1.5:2,t):this.quality>=720?Math.min(1.25,t):.7;this.renderer.setPixelRatio(r),this.renderer.toneMapping=this.quality>=720?4:0,this.renderer.toneMappingExposure=this.quality>=1080?1.38:1.22;let i=this.quality>=1080?8:this.quality>=720?4:1;for(let e of this.textures)!e||!e.image||(e.anisotropy=i,e.needsUpdate=!0);this.world?.setDetail&&this.world.setDetail(this.quality>=720),Fa(this.quality),this.resize()}look(e){if(this.overlayOpen()){this.input.consumeLook(),this.yawObj.rotation.y=this.yaw,this.camera.rotation.set(this.pitch+this.recoilSim.camPitch+this.recoilSim.camTr,this.recoilSim.camYaw,this.recoilSim.camRoll);return}let t=P.getState().settings,n=this.input.consumeLook(),r=this.ads()?.55:1,i=t.sensitivity*r;if(this.yaw-=n.x*i,this.pitch-=n.y*i*(t.invertY?-1:1),this.yaw-=this.input.lookStickX*2.6*e*r,this.pitch-=this.input.lookStickY*2.2*e*r*(t.invertY?-1:1),this.flipT>0){let e=1-this.flipT/.72;this.pitch=(this.flipPitch0||0)+e*Math.PI*2}else{let e=Math.PI/2-.02;this.pitch>e&&(this.pitch=e),this.pitch<-e&&(this.pitch=-e)}this.yawObj.rotation.y=this.yaw,this.camera.rotation.set(this.pitch+this.recoilSim.camPitch+this.recoilSim.camTr,this.recoilSim.camYaw,this.recoilSim.camRoll)}ads(){let e=Bt[this.weapon];return!e||e.fire===`melee`||e.view===I.smg||e.view===I.fist?!1:this.input.adsHeld}move(e){let t=-Math.sin(this.yaw),n=-Math.cos(this.yaw),r=Math.cos(this.yaw),i=-Math.sin(this.yaw),a=this.input.moveX,o=this.input.moveY,s=r*a+t*o,c=i*a+n*o,l=Math.hypot(s,c);l>1&&(s/=l,c/=l);let u=this.input.sprintHeld&&l>.1&&this.grounded,d=(u?10.4:6.3)*(this.mods().speed||1);if(this.staggerT>0&&(d*=.38),this.grounded&&this.flipT<=0&&this.input.jumpPressed&&(o<-.4||this.input.keys.has(`ControlLeft`)||this.input.keys.has(`ControlRight`))&&(this.flipT=.72,this.flipYaw=this.yaw,this.flipPitch0=this.pitch,this.vy=6.4,this.grounded=!1,this.coyote=0,this.jumpBuf=0,this.jumpWasHeld=!1,this.vx=-t*5.2,this.vz=-n*5.2,this.grace=Math.max(this.grace||0,.72),this.audio.jump(),this.tell(`Standing backflip.`)),this.flipT>0)this.flipT=Math.max(0,this.flipT-e),this.flipT<=0&&(this.pitch=this.flipPitch0||-.08);else{let t=s*d,n=c*d,r=this.grounded?16:3.6,i=1-Math.exp(-r*e);this.vx+=(t-this.vx)*i,this.vz+=(n-this.vz)*i}this.jumpBuf=this.input.jumpPressed?.12:Math.max(0,this.jumpBuf-e);let f=this.grounded,p=this.vy;if(this.flipT<=0&&this.jumpBuf>0&&(this.grounded||this.coyote>0)){let e=this.owm?.flags?.jumpMul||1;this.vy=8.1*e,this.grounded=!1,this.coyote=0,this.jumpBuf=0,this.jumpWasHeld=!!this.input.jumpHeld,this.audio.jump()}this.input.jumpHeld&&(this.jumpWasHeld=!0),this.jumpWasHeld&&!this.input.jumpHeld&&this.vy>2.4&&!this.grounded&&(this.vy*=.45,this.jumpWasHeld=!1);let m=Math.hypot(this.vx,this.vz)*e+Math.abs(this.vy)*e,h=Math.max(1,Math.min(6,Math.ceil(m/.28))),g=e/h;for(let e=0;e<h;e++)this.slide(g);!f&&this.grounded&&(this.audio.land(Math.min(1,Math.abs(p)/14)),p<-18&&!P.getState().settings.immortal&&this.hurtPlayer(Math.min(36,(-p-18)*3.5))),this.grounded?(this.coyote=.11,this.jumpWasHeld=!1):this.coyote=Math.max(0,this.coyote-e),this.resolveBodies();let _=Math.hypot(this.vx,this.vz);this.grounded&&_>2.2&&(this.bob+=_*e*1.7,this.stepT-=e,this.stepT<=0&&(this.audio.step(),this.stepT=u?.28:.42)),this._f.set(t,0,n),this._r.set(r,0,i)}resolveBodies(){for(let e of this.enemies){if(!e.alive)continue;let t=this.px-e.root.position.x,n=this.pz-e.root.position.z,r=Math.hypot(t,n),i=Fo+e.radius*.82;if(r>=i||r<.001)continue;let a=t/r,o=n/r,s=(i-r)*.7,c=this.px+a*s,l=this.pz+o*s;this.solidAt(c,this.py,l)||(this.px=c,this.pz=l)}}slide(e){let t=.65,n=Math.max(this.py,this.stepFloor(this.px,this.pz,this.py,t)),r=this.px+this.vx*e,i=this.pz+this.vz*e,a=n+Io*.45,o=e=>!ba(e),s=Fo+Math.abs(this.vx*e)+Math.abs(this.vz*e)+.6,c=va(this.px,a,this.pz,r,a,this.pz,Fo,this.nearBoxes((this.px+r)*.5,this.pz,s),o);c<1&&(r=this.px+(r-this.px)*c,this.vx=0);let l=va(r,a,this.pz,r,a,i,Fo,this.nearBoxes(r,(this.pz+i)*.5,s),o);l<1&&(i=this.pz+(i-this.pz)*l,this.vz=0);let u=(e,r,i)=>{let a=Math.max(n,this.stepFloor(e,r,n,t));return this.solidAt(e,a,r)?this.solidAt(e,n+t,r)?(i===`x`?this.vx=0:this.vz=0,null):{x:e,z:r,y:this.stepFloor(e,r,n+t,.08)}:{x:e,z:r,y:a}},d=u(r,this.pz,`x`);d?(r=d.x,n=d.y):r=this.px;let f=u(r,i,`z`);f?(i=f.z,n=f.y):i=this.pz,this.vy-=22*e,this.vy<-28&&(this.vy=-28);let p=n+this.vy*e;this.vy>0&&this.solidAt(r,p,i)&&(this.vy=0,p=n),this.grounded=!1;let m=this.floorBelow(r,i,Math.max(p,n)+.04);this.vy<=0&&p<=m+.02&&(p=m,this.vy=0,this.grounded=!0),p<0&&(p=0,this.vy=0,this.grounded=!0);let h=ya(r,i,Fo,this.nearBoxes(r,i,.93),e=>!ba(e)||p+Io<=e.minY||p>=e.maxY);r=h.x,i=h.z,this.px=r,this.py=p,this.pz=i}solidAt(e,t,n){let r=t+.02,i=t+Io-.02;for(let t of this.nearBoxes(e,n,.5800000000000001))if(t.id!==`ground`&&!(t.maxY-t.minY<=.72)&&!(i<=t.minY||r>=t.maxY)&&ga(e,n,Fo,t))return!0;return!1}stepFloor(e,t,n,r){let i=n;for(let a of this.nearBoxes(e,t,.5800000000000001)){if(!ga(e,t,Fo*.92,a))continue;let o=a.maxY;o>n+r+.01||o<n-.02||(i=Math.max(i,o))}return i}floorBelow(e,t,n){let r=0;for(let i of this.nearBoxes(e,t,.5800000000000001))ga(e,t,Fo*.92,i)&&(i.maxY>n||(r=Math.max(r,i.maxY)));return r}weaponsTick(e){if(this.overlayOpen()){this.input.weaponSlot!==null&&this.equip(this.input.weaponSlot);return}if(this.input.weaponSlot!==null&&this.equip(this.input.weaponSlot),this.input.weaponDelta){let e=Bt.length,t=this.input.weaponDelta>0?1:e-1,n=this.weapon;for(let r=0;r<e&&(n=(n+t)%e,!this.canEquip(n));r++);this.equip(n)}if(this.reloadT>0){this.reloadT-=e,this.reloadT<=0&&this.finishReload();return}this.input.reloadPressed&&this.startReload();let t=Bt[this.weapon];t&&(this.input.setAnkhCharge(this.charge,t.fire===`beam`),t.fire===`beam`?this.input.fireHeld&&this.mag[this.weapon]>0?this.charge=Math.min(1,this.charge+e/.72):this.charge>.25&&this.mag[this.weapon]>0?(this.shoot(),this.charge=0):this.charge=Math.max(0,this.charge-e*1.4):(this.charge=0,(t.automatic?this.input.fireHeld:this.input.firePressed||t.automatic&&this.input.fireHeld)&&this.shoot()))}canEquip(e){let t=Bt[e];return!(!t||t.unlock===`eryndra`&&!this.runes.has(`eryndra`)||t.unlock===`aelith`&&!this.runes.has(`aelith`))}showView(e){for(let t=0;t<this.weapons.length;t++)this.weapons[t].visible=t===e}equip(e){let t=Bt.length,n=(e%t+t)%t;if(!this.canEquip(n)){this.audio.ui(`deny`),this.tell(`That arm waits on a Name.`);return}this.weapon!==n&&this.audio.ui(`equip`),this.weapon=n,this.showView(Bt[n].view??0),this.reloadT=0,this.charge=0,this.recoilSim.reset(),this.recoilSim.weaponId=n}magCap(e){let t=Bt[e];return t?t.fire===`melee`?t.mag:Math.max(1,Math.round(t.mag*(this.mods().mag||1))):1}startReload(){let e=Bt[this.weapon];this.mag[this.weapon]>=this.magCap(this.weapon)||this.reserve[this.weapon]<=0||(this.reloadT=e.reload,this.audio.reload())}finishReload(){let e=this.magCap(this.weapon)-this.mag[this.weapon],t=Math.min(e,this.reserve[this.weapon]);this.mag[this.weapon]+=t,this.reserve[this.weapon]-=t}shoot(){let e=Bt[this.weapon],t=e.cooldown*(e.fire===`hitscan`?Vo(1,this.profile.spreadMul,.15):1);if(this.owm?.flags?.pulseRate&&(e.view===I.smg||e.nameKey===`pulse`)&&(t/=this.owm.flags.pulseRate),this.time-this.lastShot[this.weapon]<t)return;if(this.mag[this.weapon]<=0){this.audio.empty(),this.startReload();return}this.lastShot[this.weapon]=this.time;let n=this.owm?.flags,r=n?.sparkInfinite&&(e.view===I.rifle||e.nameKey===`spark`)||n?.pulseInfinite&&(e.view===I.smg||e.nameKey===`pulse`);e.fire!==`melee`&&!r&&this.mag[this.weapon]--,this.audio.fireWeapon(e.view??0,e.fire,!!e.automatic);let i=this.ads(),a=P.getState().settings.shake;this.recoilSim.fire(e,{ads:i,mul:this.profile.recoilMul,charge:e.fire===`beam`?this.charge:0,shake:a}),this.trauma=Math.min(1,this.trauma+(a?e.recoil*4:0)),this.muzzleT=.05;let o=this.mods(),s=this.fortitudeT>0?1.35:1,c=this.coilT>0||Math.random()<o.crit?1.6:1,l=e.damage*this.profile.damageMul*o.dmg*s*c;if(n?.pulseDmg&&(e.view===I.smg||e.nameKey===`pulse`)&&(l*=n.pulseDmg),n?.ankhMul&&e.fire===`beam`&&(l*=n.ankhMul),e.fire===`melee`)this.melee(l,e.range);else if(e.fire===`projectile`)this.spawnProj(!1,22,l,.22,void 0,void 0,!0);else if(e.fire===`rail`)this.hitscan(l,e.spread*this.profile.spreadMul*this.recoilSim.spreadMul(),e.range),this.flashLance(e.range*.55);else{let t=e.spread*this.profile.spreadMul*this.recoilSim.spreadMul(),n=e.fire===`beam`?.7+this.charge*.8:1;this.hitscan(l*n,t,e.range),e.fire===`beam`&&this.flashLance(e.range*(.35+this.charge*.65))}e.fire!==`melee`&&this.mag[this.weapon]<=0&&this.startReload()}melee(e,t){this.camera.updateMatrixWorld(),this.camera.getWorldPosition(this._origin),this._dir.set(0,0,-1).applyQuaternion(this.camera.getWorldQuaternion(this._q)),this.flashLance(t*1.4);for(let n of this.enemies){if(!n.alive)continue;let r=n.root.position.x-this._origin.x,i=n.root.position.y+1.1-this._origin.y,a=n.root.position.z-this._origin.z,o=Math.hypot(r,i,a);o>t+n.radius||(r*this._dir.x+i*this._dir.y+a*this._dir.z)/(o||1)<.35||this.hurtEnemy(n.id,e,n.root.position)}}flashLance(e){this.camera.updateMatrixWorld(),this.camera.getWorldPosition(this._origin),this._dir.set(0,0,-1).applyQuaternion(this.camera.getWorldQuaternion(this._q));let t=Math.max(8,e*.45);this.lance.visible=!0,this.lance.quaternion.setFromUnitVectors(this._up,this._dir),this.lance.scale.set(1+this.charge*1.4,t,1+this.charge*1.4),this.lance.position.copy(this._origin).addScaledVector(this._dir,t*.5),this.lanceMat.opacity=.85,this.lanceT=.16}hitscan(e,t,n){this.camera.updateMatrixWorld(),this.ray.setFromCamera(this.ndc,this.camera),t>0&&(this.ray.ray.direction.x+=(Math.random()-.5)*t,this.ray.ray.direction.y+=(Math.random()-.5)*t,this.ray.ray.direction.normalize()),this.ray.far=n;let r=[];for(let e of this.enemies)e.alive&&r.push(e.hit);for(let e of this.world.hitMeshes)e.visible&&r.push(e);let i=this.ray.intersectObjects(r,!0);if(i.length===0){this.spark(this.ray.ray.at(40,this._origin),.4);return}let a=i[0];this.spark(a.point,1);let o=a.object;for(;o;){if(o.userData.eid){let t=a.point.y>(o.parent?.position?.y||0)+1.55;this.hurtEnemy(o.userData.eid,e*(t?1.35:1),a.point);return}o=o.parent}}spawnProj(e,t,n,r,i,a,o=!1){let s=this.projPool.pop();if(!s){let e=new U(new nt(.12,8,8),this.mats.ember||new q({color:16724753}));s={mesh:e,vx:0,vy:0,vz:0,life:0,dmg:0,fromEnemy:!1,radius:r,active:!1,grav:!1},this.scene.add(e)}let c=i??this.rayOrigin(),l=a??this.fwd();s.mesh.position.copy(c),s.mesh.visible=!0,s.vx=l.x*t,s.vy=l.y*t+(o?4.2:0),s.vz=l.z*t,s.life=o?2.8:2.4,s.dmg=n,s.fromEnemy=e,s.radius=r,s.active=!0,s.grav=o,this.projectiles.push(s)}rayOrigin(){return this.camera.getWorldPosition(this._origin),this._origin.clone()}fwd(){return this._dir.set(0,0,-1).applyQuaternion(this.camera.getWorldQuaternion(this._q)),this._dir.clone()}projectilesTick(e){for(let t=this.projectiles.length-1;t>=0;t--){let n=this.projectiles[t];n.grav&&(n.vy-=16*e);let r=n.mesh.position.x,i=n.mesh.position.y,a=n.mesh.position.z,o=r+n.vx*e,s=i+n.vy*e,c=a+n.vz*e;n.life-=e;let l=n.life<=0,u=null;if(!l){let e=this.hash.querySegment(r,a,o,c,n.radius+.4),t=1;for(let l of e){if(l.maxY<.2&&l.minY<-.5)continue;let e=_a(r,i,a,o,s,c,n.radius,l);e!=null&&e<t&&(t=e,u={x:Vo(r,o,e),y:Vo(i,s,e),z:Vo(a,c,e)})}u&&(n.grav&&!n.fromEnemy?this.blast(new A(u.x,u.y,u.z),3.6,n.dmg*.7):this.spark(new A(u.x,u.y,u.z),.8),l=!0)}if(l||(n.mesh.position.set(o,s,c),n.grav&&s<.12?(this.blast(n.mesh.position,3.6,n.dmg*.7),l=!0):s<0&&(l=!0)),!l&&!n.fromEnemy)for(let e of this.enemies){if(!e.alive)continue;let t=n.mesh.position.x-e.root.position.x,r=n.mesh.position.z-e.root.position.z,i=n.mesh.position.y-(e.root.position.y+e.height*.5);if(t*t+r*r<(e.radius+n.radius)**2&&Math.abs(i)<e.height){this.hurtEnemy(e.id,n.dmg,n.mesh.position),this.blast(e.root.position,3.2,n.dmg*.45),l=!0;break}}if(!l&&n.fromEnemy){let e=n.mesh.position.x-this.px,t=n.mesh.position.z-this.pz,r=n.mesh.position.y-(this.py+Po);e*e+t*t<(Fo+n.radius)**2&&Math.abs(r)<1.2&&(this.hurtPlayer(n.dmg),l=!0)}l&&(n.mesh.visible=!1,n.active=!1,this.projPool.push(n),this.projectiles.splice(t,1))}}blast(e,t,n){for(let r of this.enemies){if(!r.alive)continue;let i=r.root.position.distanceTo(e);i<t&&i>.2&&this.hurtEnemy(r.id,n*(1-i/t),e)}this.spark(e,2),this.audio.explode()}hurtEnemy(e,t,n){let r=this.enemies.find(t=>t.id===e);if(!r||!r.alive)return;r.hp-=t,r.flash=.12,this.hitmarker=1;let i=r.root.position.x-this.px,a=r.root.position.z-this.pz,o=Math.hypot(i,a)||1;if(r.root.position.x+=i/o*.42,r.root.position.z+=a/o*.42,this.audio.at(r.root.position.x,r.root.position.z),this.audio.enemyHit(r.kind),this.audio.clearAt(),this.spark(n,1.2),r.hp<=0){r.alive=!1,r.root.visible=!1,this.kills+=1,this.kills%5==0&&(this.skillPts=(this.skillPts||0)+1,this.tell(`A Sovereign Stone falls. The tree drinks.`));let e=No(r.kind===`boss`?`boss`:r.kind,this.pity);for(let t of e)t.kind===`stone`?(this.skillPts=(this.skillPts||0)+1,this.tell(t.label)):this.world?.gift&&(this.world.gift(t.kind,r.root.position.x+(Math.random()-.5)*1.2,r.root.position.z+(Math.random()-.5)*1.2,Math.max(.4,r.root.position.y+.4)),this.tell(t.label));this.persistRun(),this.spark(r.root.position.clone().add(new A(0,1,0)),3),this.audio.at(r.root.position.x,r.root.position.z),this.audio.enemyDeath(r.kind),this.audio.clearAt(),this.trauma=Math.min(1,this.trauma+.28),this.freeze=r.kind===`boss`?.09:.045,r.kind===`boss`&&(this.runes.add(`aelith`),this.ended=!0,this.queueMoment({title:h(`aelith`).title,epithet:h(`aelith`).epithet,verse:h(`aelith`).verse.slice(2),body:h(`aelith`).claim,portrait:h(`aelith`).portrait}),this.tell(`The six names are one.`),setTimeout(()=>P.getState().setScreen(`victory`),1600),document.pointerLockElement&&document.exitPointerLock())}}hurtPlayer(e){if((this.grace||0)>0||P.getState().settings.immortal)return;let t=Math.min(.8,(this.mods().resist||0)+(this.owm?.flags?.resist||0)),n=e*((this.fortitudeT>0?.55:1)*(1-t));this.health=Math.max(0,this.health-n),this.dmgFlash=1,this.trauma=Math.min(1,this.trauma+.45),this.audio.playerHurt(n)}enemiesTick(e){let t=0,n=this.owm?.flags?.slow||1,r=!!this.owm?.flags?.confuse,i=e*n;for(let n of this.enemies){if(!n.alive||n.kind===`construct`&&!this.world.gateOpen)continue;n.cd-=i*(n.kind===`sentinel`&&this.owm?.flags?.sentinelCd||1),n.flash=Math.max(0,n.flash-e),n.windup>0&&(n.windup=Math.max(0,n.windup-i)),n.chargeT>0&&(n.chargeT=Math.max(0,n.chargeT-i)),n.stateT=(n.stateT||0)+i;let a=this.px-n.root.position.x,o=this.pz-n.root.position.z;r&&(a=-a,o=-o);let s=Math.hypot(a,o)||.001,c=n.kind===`boss`?90:n.kind===`sentinel`?40:n.kind===`construct`?22:30,l=c*1.7;s<c?(n.aware=!0,n.lastX=this.px,n.lastZ=this.pz,s<22&&(t+=n.kind===`boss`?1:.35)):s>l&&(n.aware=!1),n.aware&&this.alertNeighbors(n),n.root.lookAt(this.px,n.root.position.y,this.pz);let u=n.hit?.userData?.rig;if(u&&s<42&&qa(u,this.time*(n.kind===`shade`?3:1.6)+n.id,!0,n.aware?n.speed:0,0,0,this.time,0),n.kind===`boss`){n.root.position.y=.4+Math.sin(this.time*1.4)*.35,this.bossAi(n,i,s,a,o);continue}if(!n.aware){this.enemyIdle(n,i);continue}n.kind===`sentinel`?this.enemySentinel(n,i,s,a,o):n.kind===`shade`?this.enemyShade(n,i,s,a,o):n.kind===`construct`?this.enemyConstruct(n,i,s,a,o):this.enemyWraith(n,i,s,a,o),n.root.position.y=n.kind===`shade`||n.kind===`sentinel`?.2+Math.sin(this.time*3+n.id)*.15:0}this.audio.setCombat(Math.min(1,t))}alertNeighbors(e){for(let t of this.enemies)t===e||!t.alive||t.aware||Math.hypot(t.root.position.x-e.root.position.x,t.root.position.z-e.root.position.z)<14&&(t.aware=!0,t.lastX=e.lastX,t.lastZ=e.lastZ)}enemyIdle(e,t){e.state=`idle`;let n=(e.homeX??e.root.position.x)-e.root.position.x,r=(e.homeZ??e.root.position.z)-e.root.position.z,i=Math.hypot(n,r);if(i>1.4)this.enemySteer(e,n/i,r/i,e.speed*.35,t);else{let n=this.time*.4+e.id;this.enemySteer(e,Math.cos(n),Math.sin(n),e.speed*.12,t)}e.root.position.y=e.kind===`shade`||e.kind===`sentinel`?.15:0}enemyWraith(e,t,n,r,i){let a=this.enemySep(e);n>e.range?this.enemySteer(e,r/n+a.x*.6,i/n+a.z*.6,e.speed,t):e.cd<=0?e.windup<=0&&e.state!==`strike`?(e.state=`strike`,e.windup=.22,this.audio.at(e.root.position.x,e.root.position.z),this.audio.enemyAttack(`wraith`),this.audio.clearAt()):e.windup<=0&&(e.cd=e.cooldown,e.state=`chase`,n<e.range+.5&&this.hurtPlayer(e.damage)):this.enemySteer(e,-i/n+a.x,r/n+a.z,e.speed*.4,t)}enemyShade(e,t,n,r,i){let a=e.strafe||1,o=r/n,s=i/n,c=-s*a,l=o*a;n>10?this.enemySteer(e,o*.45+c,s*.45+l,e.speed*1.15,t):n>e.range?(this.enemySteer(e,o*.8+c*.7,s*.8+l*.7,e.speed,t),Math.random()<t*.55&&(this.enemySteer(e,o,s,e.speed*8,.12),this.audio.at(e.root.position.x,e.root.position.z),this.audio.enemyAttack(`shade`),this.audio.clearAt())):e.cd<=0?(e.cd=e.cooldown,this.audio.at(e.root.position.x,e.root.position.z),this.audio.enemyAttack(`shade`),this.audio.clearAt(),n<e.range+.45&&this.hurtPlayer(e.damage),e.strafe=-a):this.enemySteer(e,c,l,e.speed*.7,t)}enemySentinel(e,t,n,r,i){let a=r/n,o=i/n,s=e.strafe||1;if(n<9?this.enemySteer(e,-a,-o,e.speed*1.3,t):n>20?this.enemySteer(e,a,o,e.speed,t):this.enemySteer(e,-o*s,a*s,e.speed*.9,t),e.cd<=0&&n<32&&n>6){e.cd=e.cooldown;let t=e.root.position.clone().add(new A(0,1.3,0)),r=n/18,i=new A(this.px+this.vx*r-t.x,this.py+Po-t.y,this.pz+this.vz*r-t.z).normalize();this.spawnProj(!0,18,e.damage,.16,t,i,!1),this.audio.at(e.root.position.x,e.root.position.z),this.audio.enemyAttack(`sentinel`),this.audio.clearAt(),Math.random()<.3&&(e.strafe=-s)}}enemyConstruct(e,t,n,r,i){let a=r/n,o=i/n;if(e.chargeT>.15&&e.state===`charge`){this.enemySteer(e,a,o,e.speed*3.4,t),n<e.range+.6&&(this.audio.at(e.root.position.x,e.root.position.z),this.audio.enemyAttack(`construct`),this.audio.clearAt(),this.hurtPlayer(e.damage*1.4),this.trauma=Math.min(1,this.trauma+.5),e.state=`recover`,e.chargeT=0,e.cd=e.cooldown*1.3);return}n>5.5?(this.enemySteer(e,a,o,e.speed,t),n<11&&e.cd<=0&&e.state!==`charge`&&(e.state=`charge`,e.chargeT=.55,e.cd=e.cooldown,this.audio.at(e.root.position.x,e.root.position.z),this.audio.enemyAttack(`construct`),this.audio.clearAt())):e.cd<=0&&(e.cd=e.cooldown,this.audio.at(e.root.position.x,e.root.position.z),this.audio.enemyAttack(`construct`),this.audio.clearAt(),this.hurtPlayer(e.damage))}enemySep(e){let t=0,n=0;for(let r of this.enemies){if(r===e||!r.alive)continue;let i=e.root.position.x-r.root.position.x,a=e.root.position.z-r.root.position.z,o=Math.hypot(i,a);o<2.4&&o>.01&&(t+=i/o,n+=a/o)}return{x:t,z:n}}enemySteer(e,t,n,r,i){let a=this.nav?.dir(e.root.position.x,e.root.position.z),o=Math.hypot(e.root.position.x-this.px,e.root.position.z-this.pz);a&&o>7&&(a.x||a.z)&&(t=t*.38+a.x*.62,n=n*.38+a.z*.62);let s=Math.hypot(t,n)||1,c=e.root.position.x+t/s*r*i,l=e.root.position.z+n/s*r*i,u=e.radius||.45;for(let t of this.nearBoxes(c,e.root.position.z,u+.4))t.maxY<1.3||t.minY>1.7||ga(c,e.root.position.z,u,t)&&(c=e.root.position.x);for(let t of this.nearBoxes(c,l,u+.4))t.maxY<1.3||t.minY>1.7||ga(c,l,u,t)&&(l=e.root.position.z);e.root.position.x=c,e.root.position.z=l}bossAi(e,t,n,r,i){let a=e.hp/e.max,o=a<.33?3:a<.66?2:1,s=e.speed*(.85+o*.28);if(n>12?this.enemySteer(e,r/n,i/n,s,t):n<6?this.enemySteer(e,-r/n,-i/n,s*.7,t):this.enemySteer(e,-i/n,r/n,s*.5,t),e.cd>0)return;e.cd=e.cooldown/(.75+o*.25);let c=e.root.position.clone().add(new A(0,2.4,0)),l=Math.floor(this.time*(1+o*.35)+e.id)%(o>=3?4:3);if(this.audio.at(e.root.position.x,e.root.position.z),l===0){let t=o>=2?4:2;for(let n=-t;n<=t;n++){let t=new A(this.px-c.x,this.py+Po-c.y,this.pz-c.z).normalize(),r=new f().setFromAxisAngle(new A(0,1,0),n*(.1-o*.01));t.applyQuaternion(r),this.spawnProj(!0,14+o*4,e.damage,.2,c,t,!1)}this.audio.enemyAttack(`boss`),this.audio.fireWeapon(I.beam,`beam`)}else if(l===1){let t=Math.random()*Math.PI*2,n=9+Math.random()*5;e.root.position.x=this.px+Math.cos(t)*n,e.root.position.z=this.pz+Math.sin(t)*n,e.root.position.x=Math.max(-22,Math.min(22,e.root.position.x)),e.root.position.z=Math.max(-18,Math.min(24,e.root.position.z)),this.spark(e.root.position,2.4),this.audio.skill(`lunge`)}else if(l===2){for(let t=0;t<6+o*2;t++){let n=t/(6+o*2)*Math.PI*2+this.time,r=new A(Math.cos(n),.05,Math.sin(n));this.spawnProj(!0,10+o*3,e.damage*.8,.18,c,r,!1)}this.audio.explode()}else n<7&&(this.audio.enemyAttack(`construct`),this.hurtPlayer(18+o*6),this.trauma=1,this.spark(this.yawObj.position,2));this.audio.clearAt(),o>=3&&!e.summoned&&(e.summoned=!0,this.makeEnemy(`wraith`,e.root.position.x+4,0,e.root.position.z+2,!1),this.makeEnemy(`shade`,e.root.position.x-4,0,e.root.position.z-2,!1),this.tell(`Aelith writes two lesser names into the hall.`),this.audio.rune())}pickups(){this.nearPrompt=``,this.nearKey=this.input.interactGlyph?.()||`F`;let e=this.input.interactPressed;for(let t of this.world.pickups){if(t.taken)continue;let n=Math.hypot(t.mesh.position.x-this.px,t.mesh.position.z-this.pz),r=Math.abs(t.mesh.position.y-(this.py+1));if(!(n>2.1||r>2.4)){if(t.kind===`rune`&&t.name){if(t.name===`eryndra`&&[...this.runes].filter(e=>e!==`eryndra`&&e!==`aelith`).length<4){this.nearPrompt=`The throne remains sealed. Four Names first.`,e&&this.audio.ui(`deny`);continue}if(this.nearPrompt=`Claim ${h(t.name).title}`,!e)continue;t.taken=!0,t.mesh.visible=!1,this.runes.add(t.name),this.skillPts=(this.skillPts||0)+2,this.audio.rune(),this.audio.thunder();let n=h(t.name);if(this.queueMoment({title:n.title,epithet:n.epithet,verse:n.verse.slice(0,2),body:n.claim,portrait:n.portrait}),this.tell(`${n.title} — ${n.rune} is yours.`),this.trauma=.5,this.persistRun(),[...this.runes].filter(e=>e!==`eryndra`&&e!==`aelith`).length>=4&&!this.world.gateOpen){this.world.setGateOpen(!0),this.rebuildHash(),this.queueMoment(et);for(let e of this.enemies)e.kind===`construct`&&!e.root.visible&&(e.alive=!0,e.root.visible=!0)}t.name===`eryndra`&&this.spawnBoss()}else if(t.kind===`ammo`)t.taken=!0,t.mesh.visible=!1,this.reserve[this.weapon]=Bt[this.weapon].reserve,this.audio.pickupKind(`ammo`),this.tell(`Reserves restored.`);else if(t.kind===`health`){let e=this.maxHealth||100;if(this.health>=e)continue;t.taken=!0,t.mesh.visible=!1,this.health=Math.min(e,this.health+32),this.audio.pickupKind(`health`)}}}this.nearPrompt||this.hearNpcs()}queueMoment(e){this.moments.push(e),this.momentT<=0&&this.showNextMoment()}showNextMoment(){let e=this.moments.shift();if(!e){this.currentMoment=null,this.momentT=0;return}this.currentMoment=e,this.momentT=5.2}spark(e,t){let n=Math.min(12,Math.ceil(t*4));if(!(this.particles.length>72))for(let t=0;t<n;t++){let t=this.partPool.pop();if(!t){let e=this.partMat.clone(),n=new U(this.partGeo,e);t={m:n,mat:e,vx:0,vy:0,vz:0,life:0},this.scene.add(n)}t.m.visible=!0,t.m.position.copy(e),t.m.scale.setScalar(.04+Math.random()*.05),t.mat.opacity=1,t.vx=(Math.random()-.5)*6,t.vy=Math.random()*5,t.vz=(Math.random()-.5)*6,t.life=.35+Math.random()*.25,this.particles.push(t)}}particlesTick(e){for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];n.life-=e,n.m.position.x+=n.vx*e,n.m.position.y+=n.vy*e,n.m.position.z+=n.vz*e,n.vy-=9*e,n.mat.opacity=Math.max(0,n.life*3),n.life<=0&&(n.m.visible=!1,this.partPool.push(n),this.particles.splice(t,1))}}visual(e){try{this._visualInner(e)}catch(e){this.lastErr=String(e?.message||e)}}_visualInner(e){let t=this.grounded&&Math.hypot(this.vx,this.vz)>1.4?Math.sin(this.bob)*.045:0,n=P.getState().settings.shake?this.trauma*this.trauma:0,r=(Math.random()-.5)*n*.18,i=(Math.random()-.5)*n*.18;this.yawObj.position.set(this.px+r,this.py+Po+t+i,this.pz),this.audio.setListener(this.px,this.py+Po,this.pz,-Math.sin(this.yaw),-Math.cos(this.yaw));let a=Bt[this.weapon];this.audio.chargeHum(a?.fire===`beam`?this.charge:0);let o=P.getState().settings.cam||`fps`;this.charId!==P.getState().settings.character&&this.applyCharacter(P.getState().settings.character);let s=o===`fps`;this.viewmodel.visible=s,this.hunter&&(this.hunter.root.visible=!s,this.hunter.root.position.set(this.px,this.py,this.pz),this.hunter.root.rotation.y=this.yaw+Math.PI,this.hunter.root.rotation.x=this.flipT>0?-((1-this.flipT/.72)*Math.PI*2):0,qa(this.hunter,this.bob,this.grounded,Math.hypot(this.vx,this.vz),this.pitch,a?.view??0,this.time,0)),Pa(this.time,this.scene.fog),ye(this.time),this.shapes?.updateAllGraphics?.(e),this.world?.flashLightning?.(this.time);let c=it();c?(this.wpBeam||(this.wpBeam=Se(8255999),this.scene.add(this.wpBeam)),this.wpBeam.visible=!0,this.wpBeam.position.set(c.x,0,c.z),this.wpBeam.rotation.y=this.time*.65):this.wpBeam&&(this.wpBeam.visible=!1),s?this.camera.position.set(0,0,0):o===`tps`?this.camera.position.set(.55,.22,2.6):this.camera.position.set(.15,.55,5.4),!s&&this.pitch<-.35&&(this.pitch=-.35);let l=this.ads(),u=l?a?.zoom||48:78;this.camera.fov+=(u+this.recoilSim.fov-this.camera.fov)*(1-Math.exp(-10*e)),this.camera.updateProjectionMatrix(),this.recoilSim.tick(e,a,{charge:this.charge,time:this.time,ads:l});let d=P.getState().settings.shake?this.recoilSim.camRoll:this.recoilSim.camRoll*.25;this.camera.rotation.set(this.pitch+this.recoilSim.camPitch+this.recoilSim.camTr,this.recoilSim.camYaw,d);let f=l?0:.3,p=l?-.2:-.28+Math.sin(this.bob)*.02,m=l?-.48:-.58,h=1-Math.exp(-12*e);this._vmRest.x+=(f-this._vmRest.x)*h,this._vmRest.y+=(p-this._vmRest.y)*h,this._vmRest.z+=(m-this._vmRest.z)*h,this.viewmodel.position.set(this._vmRest.x+this.recoilSim.vmX+this.recoilSim.trX,this._vmRest.y+this.recoilSim.vmY+this.recoilSim.trY,this._vmRest.z+this.recoilSim.vmZ),this.viewmodel.rotation.set(this.recoilSim.vmPitch+this.recoilSim.trPitch,this.recoilSim.vmYaw,this.recoilSim.vmRoll),this.chargeGlow.intensity=this.charge*6,this.lanceT>0?(this.lance.visible=!0,this.lanceMat.opacity=Math.max(0,this.lanceT*5)):(this.lance.visible=!1,this.lanceMat.opacity=0);for(let e of this.enemies)(e.flash>0||e._lit)&&(e.hit.traverse(t=>{let n=t.material;n&&n.emissive&&(n.emissiveIntensity=e.flash>0?2.8:Bo(e.kind))}),e._lit=e.flash>0)}applyCharacter(e){this.charId=e;let t=M.find(t=>t.id===e);if(!t||!this.hunter?.faceMat)return;let n=new tt().load(t.portrait);n.colorSpace=me,n.anisotropy=8,n.minFilter=Ct,n.magFilter=He,this.textures.push(n),this.hunter.faceMat.map=n,this.hunter.faceMat.toneMapped=!1,this.hunter.faceMat.needsUpdate=!0}tell(e){this.msg=e,this.msgT=3.6}objective(){return this.runes.has(`aelith`)?`The cycle is complete.`:this.boss?`Unmake Aelith the Crimson — or be written into her runes.`:this.runes.has(`eryndra`)?`The throne is claimed. Face the Final Form.`:this.runes.size>=4?`The gate is open. Sit the Eternal Throne.`:`Claim the outer Names — ${this.runes.size}/4`}pushHud(){let e=Bt[this.weapon],t=this.world?this.world.getZone(this.px,this.py,this.pz):{name:`The Threshold`};P.getState().setHud({health:this.health,maxHealth:this.maxHealth||100,ammo:this.reserve[this.weapon],mag:this.mag[this.weapon],weapon:`${e.name} · ${this.profile.flavor}`,weaponId:this.weapon,charging:this.charge,reloading:this.reloadT>0,zone:t.name,objective:this.objective(),message:this.msgT>0?this.msg:``,runes:[...this.runes],kills:this.kills,hitmarker:this.hitmarker,damageFlash:this.dmgFlash,locked:this.locked||this.input.isCoarse||this.overlayOpen(),boss:this.boss&&this.boss.alive?{name:`Aelith the Crimson`,hp:this.boss.hp,max:this.boss.max,level:this.profile.bossLevel||1}:null,moment:this.currentMoment,code:this.profile.padded,prompt:this.nearPrompt||``,promptKey:this.nearKey||`F`,pad:this.input.padName||``,event:this.owm?.banner?.()??null,ads:this.ads(),scoped:this.ads()&&Bt[this.weapon]?.view===I.sniper,cam:P.getState().settings.cam,bag:this.bagOpen,atlas:this.atlasOpen,tree:this.treeOpen,fortitude:this.fortitudeT||0,skillPts:this.skillPts||0,skills:[...this.owned||[]],activeSkill:this.activeSkill||`ember-fortitude`,skillCd:this.skillCd||0,skillCast:this.skillCastT>0?this.skillCast:null,recoilHeat:this.recoilSim.heat01(),checkpoint:this.checkpoint?.name||`The Threshold`,map:{x:this.px,z:this.pz,yaw:this.yaw,marks:[...this.enemies.filter(e=>e.alive).map(e=>({x:e.root.position.x,z:e.root.position.z,kind:`foe`})),...(this.world?.pickups||[]).filter(e=>!e.taken&&e.kind!==`rune`).map(e=>({x:e.mesh.position.x,z:e.mesh.position.z,kind:e.kind===`ammo`?`ammo`:`health`}))],runes:[...this.runes],gateOpen:!!this.world?.gateOpen}}),this.saveAcc=(this.saveAcc||0)+.08,this.saveAcc>4.5&&(this.saveAcc=0,this.persistRun())}render(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;if((this.canvas.width!==Math.floor(e*this.renderer.getPixelRatio())||this.canvas.height!==Math.floor(t*this.renderer.getPixelRatio()))&&this.resize(),this.renderer.setClearColor(1705996,1),this.renderer.info.reset(),this.renderer.clear(),this.camera.layers.set(0),this.renderer.render(this.scene,this.camera),this.worldCalls=this.renderer.info.render.calls,this.worldTris=this.renderer.info.render.triangles,(P.getState().settings.cam||`fps`)===`fps`&&this.viewmodel.children.length){let e=this.scene.background;this.scene.background=null,this.renderer.clearDepth(),this.weaponCam.aspect=this.camera.aspect,this.weaponCam.fov=Math.min(68,this.camera.fov),this.weaponCam.updateProjectionMatrix(),this.weaponCam.matrixWorld.copy(this.camera.matrixWorld),this.weaponCam.matrixWorldInverse.copy(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.weaponCam),this.scene.background=e}this.lastCalls=this.renderer.info.render.calls,this.lastTris=this.renderer.info.render.triangles}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.weaponCam.aspect=this.camera.aspect,this.weaponCam.updateProjectionMatrix()}exposeControls(){if(this.disposed)return;let e={engine:7,getYaw:()=>this.yaw,getSpeed:()=>Math.hypot(this.vx,this.vz),getGrounded:()=>this.grounded,getHealth:()=>this.health,getPos:()=>({x:this.px,y:this.py,z:this.pz}),setKeys:e=>this.input.setKeys(e),setSteer:()=>{},jump:()=>this.input.ui.jump(),fire:(e=!0)=>this.input.ui.fire(e),setYaw:e=>{this.yaw=e,this.yawObj.rotation.y=e},setPos:(e,t)=>{this.px=e,this.pz=t,this.py=this.world?this.floorBelow(e,t,14):0,this.vx=0,this.vz=0,this.vy=0,this.grounded=!0},dump:()=>({engine:7,simReady:this.simReady,paused:this.paused,running:this.running,ended:this.ended,freeze:this.freeze,grace:this.grace,overlay:this.overlayOpen(),screen:P.getState().screen,moveX:this.input.moveX,moveY:this.input.moveY,keys:[...this.input.keys],vx:this.vx,vz:this.vz,speed:Math.hypot(this.vx,this.vz),py:this.py,grounded:this.grounded,isCoarse:this.input.isCoarse,pad:this.input.padConnected,calls:this.lastCalls||this.renderer.info.render.calls,worldCalls:this.worldCalls||0,tris:this.lastTris||this.renderer.info.render.triangles,err:this.lastErr||``,kids:this.scene.children.length,progs:this.renderer.info.programs?.length||0,cw:this.canvas.clientWidth,ch:this.canvas.clientHeight,bw:this.canvas.width,bh:this.canvas.height,recoil:this.recoilSim.dump(),checkpoint:this.checkpoint?.id,flipT:this.flipT,navBlocked:this.nav?.blockedAt(this.px,this.pz),shapeCount:this.shapes?Object.keys(this.shapes.getAllShapeNumbers?.()||{}).length:0,colliders:this.hash?.all?.length||0,waypoint:it()?.id||null})};this._probe=e,window.__controlsTest=e,window.__crimsonQa={seed:()=>this.profile.code,runes:()=>[...this.runes],padded:()=>de(this.profile.code),checkpoint:()=>this.checkpoint?.id,pity:()=>({...this.pity}),flipT:()=>this.flipT},window.__crimsonAudio=this.audio,window.__crimsonRemain=()=>this.remain(),window.__crimsonRise=()=>this.riseAtCheckpoint()}dispose(){if(this.disposed=!0,this.running=!1,this.renderer.setAnimationLoop(null),!this._cleaned){this._cleaned=!0,this.input.dispose(),this.audio.dispose(),this._lockOff(),window.removeEventListener(`pointerdown`,this._unlockAudio),window.removeEventListener(`keydown`,this._unlockAudio),window.removeEventListener(`touchend`,this._unlockAudio),window.removeEventListener(`resize`,this.onResize),document.removeEventListener(`visibilitychange`,this.onVis),document.pointerLockElement&&document.exitPointerLock(),this.world?.dispose(),Ra(),this.scene.traverse(e=>{let t=e;t.geometry&&t.geometry!==this.partGeo&&t.geometry!==this.lance.geometry&&t.geometry.dispose()});for(let e of this.textures)e.dispose();this.partGeo.dispose(),this.partMat.dispose(),this.lance.geometry.dispose(),this.lanceMat.dispose(),this.renderer.dispose(),window.__controlsTest===this._probe&&delete window.__controlsTest,window.__crimsonAudio===this.audio&&(delete window.__crimsonInput,delete window.__crimsonQa,delete window.__crimsonAudio,delete window.__crimsonRemain,delete window.__crimsonRise)}}};function $(e,t,n,r,i){let a=new U(e,t);return a.position.set(n,r,i),a}function Bo(e){return e===`boss`?1.4:e===`shade`?1.1:.4}function Vo(e,t,n){return e+(t-e)*n}export{zo as CrimsonGame};