import{$ as e,$t as t,A as n,Ar as r,At as i,B as a,Br as o,Bt as s,C as c,Cr as l,Ct as u,Dr as d,Dt as f,E as p,Er as m,Et as h,F as g,Fr as _,Ft as v,G as y,Gn as b,Gr as x,Gt as S,H as C,Hn as w,Hr as T,Ht as E,I as D,Ir as O,It as k,J as A,Jn as j,Jt as M,K as ee,Kt as te,L as N,Lr as P,Lt as F,M as I,Mr as ne,Mt as L,N as R,Nr as re,Nt as z,O as B,Or as V,Ot as H,P as ie,Pr as ae,Pt as oe,Q as se,Qt as ce,R as le,Rr as ue,Rt as de,S as fe,St as pe,T as me,Tr as he,Tt as ge,U as _e,Un as ve,Ur as ye,Ut as be,V as xe,Vr as Se,Vt as U,W as Ce,Wn as we,Wr as W,Wt as Te,X as Ee,Xt as De,Y as Oe,Yn as G,Yt as ke,Z as K,Zt as Ae,_ as q,_r as je,_t as J,a as Y,an as Me,at as Ne,b as Pe,bt as Fe,c as Ie,cr as Le,ct as Re,d as ze,dn as Be,dr as Ve,en as He,er as Ue,et as We,f as Ge,fn as Ke,fr as qe,ft as Je,g as Ye,gr as Xe,gt as Ze,h as Qe,hr as $e,ht as et,i as tt,in as nt,ir as rt,it,j as at,jr as ot,jt as st,k as ct,kr as lt,kt as ut,l as dt,lr as ft,lt as pt,m as mt,mr as ht,mt as gt,n as _t,nn as vt,nr as yt,o as bt,or as xt,ot as St,p as Ct,pr as wt,pt as Tt,q as Et,qn as Dt,qt as Ot,r as kt,rn as At,rr as jt,rt as Mt,s as Nt,sn as Pt,sr as Ft,st as It,t as Lt,tn as Rt,tr as zt,tt as Bt,u as Vt,ur as Ht,ut as Ut,vr as Wt,vt as Gt,w as Kt,wr as qt,wt as Jt,x as Yt,xr as Xt,xt as Zt,y as Qt,yr as $t,yt as en,z as tn,zr as nn,zt as rn}from"./index-BoDuQrq6.js";function an(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function on(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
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
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`},Z={common:{diffuse:{value:new I(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new d(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new I(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new I(0xffffff)},opacity:{value:1},center:{value:new d(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},sn={basic:{uniforms:T([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:T([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new I(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:T([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:T([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:T([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new I(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:T([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:T([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:T([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:T([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:T([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:T([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:T([Z.common,Z.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:T([Z.lights,Z.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};sn.physical={uniforms:T([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new d(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new d},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new d},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var cn={r:0,b:0,g:0},ln=new oe,un=new z;un.set(-1,0,0,0,1,0,0,0,1);function dn(e,n,r,i,a,s){let c=new I(0),l=a===!0?0:1,u,d,f=null,p=0,m=null;function h(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=e.backgroundBlurriness>0;t=n.get(t,r)}return t}function g(t){let n=!1,i=h(t);i===null?y(c,l):i&&i.isColor&&(y(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,s):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(n,r){let a=h(r);a&&a.isCubeTexture?(d===void 0&&(d=new v(new Kt(1,1,1),new jt({name:`BackgroundCubeMaterial`,uniforms:ae(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),d.geometry.deleteAttribute(`uv`),d.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=a,d.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ln.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(un),d.material.toneMapped=R.getTransfer(a.colorSpace)!==zt,(f!==a||p!==a.version||m!==e.toneMapping)&&(d.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),d.layers.enableAll(),n.unshift(d,d.geometry,d.material,0,0,null)):a&&a.isTexture&&(u===void 0&&(u=new v(new t(2,2),new jt({name:`BackgroundMaterial`,uniforms:ae(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=a,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.toneMapped=R.getTransfer(a.colorSpace)!==zt,a.matrixAutoUpdate===!0&&a.updateMatrix(),u.material.uniforms.uvTransform.value.copy(a.matrix),(f!==a||p!==a.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,f=a,p=a.version,m=e.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null))}function y(t,n){t.getRGB(cn,o(e)),r.buffers.color.setClear(cn.r,cn.g,cn.b,n,s)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return c},setClearColor:function(e,t=1){c.set(e),l=t,y(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(e){l=e,y(c,l)},render:g,addToRenderList:_,dispose:b}}function fn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function pn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(W(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function hn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ce,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gn=class extends ne{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new D(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kt(5,5,5),i=new jt({name:`CubemapFromEquirect`,uniforms:ae(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new v(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Jt),new ie(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_n=256,vn=3,yn=20,bn=256,xn=16,Sn=3,Cn=new V,wn=new I,Tn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ie(1,10,null),this._boxMesh=new v(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wn));let h=new ie(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_n,ue(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_n:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=En(e,!1,!1),n=Math.log2(e)-vn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=En(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=On(),this._integrationMaterial=kn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=An());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function En(e,t,n){return new gn(e,{minFilter:ge,generateMipmaps:t,type:it,colorSpace:f,depthBuffer:n})}function Dn(e,t,n){return new jt({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function On(){return Dn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bn}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kn(){return Dn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xn}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function An(){return Dn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yn}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jn(){return Dn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mn(){return Dn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Tn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Tn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Pn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&x(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Fn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?je:Xe)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function In(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ln(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Rn(e,t,n){let r=new WeakMap,i=new lt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==u){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new tn(g,m,h,u);_.type=se,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new d(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function zn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Bn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Vn(e,t,n,r,i,a){let o=new ne(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new p;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new we({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new v(u,d),m=new ke(-1,1,1,-1,0,1),h=null,g=null,_=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ne(t,n,{type:it,depthBuffer:!1,stencilBuffer:!1}),c=new ne(t,n,{type:it,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _e(t,n),a===!0&&(l.format=C,l.type=Xt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},R.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Bn[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,m),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Hn=new Ve,Un=new _e(1,1),Wn=new g(1),Gn=new tn,Kn=new le,qn=new D,Jn=[],Yn=[],Xn=new Float32Array(16),Zn=new Float32Array(9),Qn=new Float32Array(4);function $n(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Jn[i];if(a===void 0&&(a=new Float32Array(i),Jn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function er(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nr(e,t){let n=Yn[t];n===void 0&&(n=new Int32Array(t),Yn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(er(n,t))return;e.uniform2fv(this.addr,t),tr(n,t)}}function ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(er(n,t))return;e.uniform3fv(this.addr,t),tr(n,t)}}function or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(er(n,t))return;e.uniform4fv(this.addr,t),tr(n,t)}}function sr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(er(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tr(n,t)}else{if(er(n,r))return;Qn.set(r),e.uniformMatrix2fv(this.addr,!1,Qn),tr(n,r)}}function cr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(er(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tr(n,t)}else{if(er(n,r))return;Zn.set(r),e.uniformMatrix3fv(this.addr,!1,Zn),tr(n,r)}}function lr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(er(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tr(n,t)}else{if(er(n,r))return;Xn.set(r),e.uniformMatrix4fv(this.addr,!1,Xn),tr(n,r)}}function ur(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(er(n,t))return;e.uniform2iv(this.addr,t),tr(n,t)}}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(er(n,t))return;e.uniform3iv(this.addr,t),tr(n,t)}}function pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(er(n,t))return;e.uniform4iv(this.addr,t),tr(n,t)}}function mr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(er(n,t))return;e.uniform2uiv(this.addr,t),tr(n,t)}}function gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(er(n,t))return;e.uniform3uiv(this.addr,t),tr(n,t)}}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(er(n,t))return;e.uniform4uiv(this.addr,t),tr(n,t)}}function vr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?vr(Un):Hn,n.setTexture2D(t||a,i)}function br(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Kn,i)}function xr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?vr(Wn):qn,n.setTextureCube(t||a,i)}function Sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Gn,i)}function Cr(e){switch(e){case 5126:return rr;case 35664:return ir;case 35665:return ar;case 35666:return or;case 35674:return sr;case 35675:return cr;case 35676:return lr;case 5124:case 35670:return ur;case 35667:case 35671:return dr;case 35668:case 35672:return fr;case 35669:case 35673:return pr;case 5125:return mr;case 36294:return hr;case 36295:return gr;case 36296:return _r;case 35678:case 36198:case 36298:case 36306:case 35682:return yr;case 35679:case 36299:case 36307:return br;case 35680:case 36300:case 36308:case 36293:return xr;case 36289:case 36303:case 36311:case 36292:return Sr}}function wr(e,t){e.uniform1fv(this.addr,t)}function Tr(e,t){let n=$n(t,this.size,2);e.uniform2fv(this.addr,n)}function Er(e,t){let n=$n(t,this.size,3);e.uniform3fv(this.addr,n)}function Dr(e,t){let n=$n(t,this.size,4);e.uniform4fv(this.addr,n)}function Or(e,t){let n=$n(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function kr(e,t){let n=$n(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ar(e,t){let n=$n(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function jr(e,t){e.uniform1iv(this.addr,t)}function Mr(e,t){e.uniform2iv(this.addr,t)}function Nr(e,t){e.uniform3iv(this.addr,t)}function Pr(e,t){e.uniform4iv(this.addr,t)}function Fr(e,t){e.uniform1uiv(this.addr,t)}function Ir(e,t){e.uniform2uiv(this.addr,t)}function Lr(e,t){e.uniform3uiv(this.addr,t)}function Rr(e,t){e.uniform4uiv(this.addr,t)}function zr(e,t,n){let r=this.cache,i=t.length,a=nr(n,i);er(r,a)||(e.uniform1iv(this.addr,a),tr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?vr(Un):Hn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Br(e,t,n){let r=this.cache,i=t.length,a=nr(n,i);er(r,a)||(e.uniform1iv(this.addr,a),tr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Kn,a[e])}function Vr(e,t,n){let r=this.cache,i=t.length,a=nr(n,i);er(r,a)||(e.uniform1iv(this.addr,a),tr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?vr(Wn):qn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Hr(e,t,n){let r=this.cache,i=t.length,a=nr(n,i);er(r,a)||(e.uniform1iv(this.addr,a),tr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Gn,a[e])}function Ur(e){switch(e){case 5126:return wr;case 35664:return Tr;case 35665:return Er;case 35666:return Dr;case 35674:return Or;case 35675:return kr;case 35676:return Ar;case 5124:case 35670:return jr;case 35667:case 35671:return Mr;case 35668:case 35672:return Nr;case 35669:case 35673:return Pr;case 5125:return Fr;case 36294:return Ir;case 36295:return Lr;case 36296:return Rr;case 35678:case 36198:case 36298:case 36306:case 35682:return zr;case 35679:case 36299:case 36307:return Br;case 35680:case 36300:case 36308:case 36293:return Vr;case 36289:case 36303:case 36311:case 36292:return Hr}}var Wr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cr(t.type)}},Gr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ur(t.type)}},Kr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},qr=/(\w+)(\])?(\[|\.)?/g;function Jr(e,t){e.seq.push(t),e.map[t.id]=t}function Yr(e,t,n){let r=e.name,i=r.length;for(qr.lastIndex=0;;){let a=qr.exec(r),o=qr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Jr(n,l===void 0?new Wr(s,e,t):new Gr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Kr(s),Jr(n,e)),n=e}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Yr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Zr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Qr=37297,$r=0;function ei(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ti=new z;function ni(e){R._getMatrix(ti,R.workingColorSpace,e);let t=`mat3( ${ti.elements.map(e=>e.toFixed(4))} )`;switch(R.getTransfer(e)){case H:return[t,`LinearTransferOETF`];case zt:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ri(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ei(e.getShaderSource(t),r)}return i}function ii(e,t){let n=ni(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ai={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function oi(e,t){let n=ai[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var si=new V;function ci(){return R.getLuminanceCoefficients(si),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${si.x.toFixed(4)}, ${si.y.toFixed(4)}, ${si.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function li(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fi).join(`
`)}function ui(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function di(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fi(e){return e!==``}function pi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hi=/^[ \t]*#include +<([\w\d./]+)>/gm;function gi(e){return e.replace(hi,_i)}function _i(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gi(n)}var vi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yi(e){return e.replace(vi,bi)}function bi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Si={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ci(e){return Si[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var wi={302:`ENVMAP_MODE_REFRACTION`};function Ti(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:wi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ei={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Di(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ei[e.combine]||`ENVMAP_BLENDING_NONE`}function Oi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ci(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ti(n),d=Di(n),f=li(n),p=ui(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fi).join(`
`),g.length>0&&(g+=`
`)):(h=[xi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fi).join(`
`),g=[xi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:oi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,ii(`linearToOutputTexel`,n.outputColorSpace),ci(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fi).join(`
`)),o=gi(o),o=pi(o,n),o=mi(o,n),s=gi(s),s=pi(s,n),s=mi(s,n),o=yi(o),s=yi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Zr(i,i.VERTEX_SHADER,v),x=Zr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ri(i,b,`vertex`),n=ri(i,x,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Xr(i,m),w=di(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Qr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$r++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ki=0,Ai=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ji(e),t.set(e,n)),n}},ji=class{constructor(e){this.id=ki++,this.code=e,this.usedTimes=0}};function Mi(e){return e===1030||e===37490||e===36285}function Ni(e,t,n,r,i,a){let o=new en,s=new Ai,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=sn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,z=!!i.displacementMap,B=!!i.emissiveMap,V=!!i.metalnessMap,H=!!i.roughnessMap,ie=i.anisotropy>0,ae=i.clearcoat>0,oe=i.diffuseRoughness>0,se=i.dispersion>0,ce=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=ie&&!!i.anisotropyMap,pe=ae&&!!i.clearcoatMap,me=ae&&!!i.clearcoatNormalMap,he=ae&&!!i.clearcoatRoughnessMap,ge=oe&&!!i.diffuseRoughnessMap,_e=le&&!!i.iridescenceMap,ve=le&&!!i.iridescenceThicknessMap,ye=ue&&!!i.sheenColorMap,be=ue&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,U=!!i.specularIntensityMap,Ce=de&&!!i.transmissionMap,we=de&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,G=!!i.extensions,ke=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ke=e.toneMapping);let K=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ae={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:R.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?K.length-1:null,envMapSize:F?K[0].width:null,aoMap:I,lightMap:ne,bumpMap:L,normalMap:re,displacementMap:z,emissiveMap:B,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&Mi(i.normalMap.format),metalnessMap:V,roughnessMap:H,anisotropy:ie,anisotropyMap:fe,clearcoat:ae,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:oe,diffuseRoughnessMap:ge,dispersion:se,retroreflection:ce,iridescence:le,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:U,transmission:de,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:B&&p(i.emissiveMap.channel),metalnessMapUv:V&&p(i.metalnessMap.channel),roughnessMapUv:H&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:U&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||ie),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&R.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&i.emissiveMap.isVideoTexture===!0&&R.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:G&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(G&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=sn[t];n=Wt.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Oi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Pi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Fi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ii(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Li(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Fi),r.length>1&&r.sort(t||Ii),i.length>1&&i.sort(t||Ii)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ri(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Li,e.set(t,[i])):n>=r.length?(i=new Li,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function zi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new I};break;case`SpotLight`:n={position:new V,direction:new V,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new I,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new I,groundColor:new I};break;case`RectAreaLight`:n={color:new I,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Bi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new d,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Vi=0;function Hi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ui(e){let t=new zi,n=Bi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new oe,o=new oe;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Hi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Vi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Wi(e){let t=new Ui(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Gi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Wi(e),t.set(n,[a])):r>=i.length?(a=new Wi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ki=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qi=`uniform sampler2D shadow_pass;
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
}`,Ji=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Yi=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Xi=new oe,Zi=new V,Qi=new V;function $i(e,t,n){let r=new We,i=new d,a=new d,o=new lt,s=new F,c=new de,u={},f=n.maxTextureSize,m={0:1,1:0,2:2},h=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new d},radius:{value:4}},vertexShader:Ki,fragmentShader:qi}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let y=new p;y.setAttribute(`position`,new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new v(y,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,s){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=S!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],d=u.shadow;if(d===void 0){W(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ne(i.x,i.y,{format:w,type:it,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new _e(i.x,i.y,se),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=xe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=be,d.map.depthTexture.magFilter=be}else u.isPointLight?(d.map=new gn(i.x),d.map.depthTexture=new g(i.x,l)):(d.map=new ne(i.x,i.y),d.map.depthTexture=new _e(i.x,i.y,l)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=xe,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=Jt,d.map.depthTexture.magFilter=Jt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=be,d.map.depthTexture.magFilter=be);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Zi.setFromMatrixPosition(u.matrixWorld),e.position.copy(Zi),Qi.copy(e.position),Qi.add(Ji[t]),e.up.copy(Yi[t]),e.lookAt(Qi),e.updateMatrixWorld(),n.makeTranslation(-Zi.x,-Zi.y,-Zi.z),Xi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Xi,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),E(n,s,i,u,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&C(d,s),d.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(c,u,d)};function C(n,r){let a=t.update(b);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new ne(i.x,i.y,{format:w,type:it}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,h,b,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,b,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ea(e,t){function n(){let t=!1,n=new lt,r=null,i=new lt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?H(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=G[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?H(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),ee=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),ee=te>=1);let F=null,ne={},L=e.getParameter(e.SCISSOR_BOX),R=e.getParameter(e.VIEWPORT),re=new lt().fromArray(L),z=new lt().fromArray(R);function B(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let V={};V[e.TEXTURE_2D]=B(e.TEXTURE_2D,e.TEXTURE_2D,1),V[e.TEXTURE_CUBE_MAP]=B(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[e.TEXTURE_2D_ARRAY]=B(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),V[e.TEXTURE_3D]=B(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),H(e.DEPTH_TEST),o.setFunc(3),fe(!1),pe(1),H(e.CULL_FACE),ue(0);function H(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ie(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ie(e.BLEND),g=!1);else if(g===!1&&(H(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function de(t,n){t.side===2?ie(e.CULL_FACE):H(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?H(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function pe(t){t===0?ie(e.CULL_FACE):(H(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function me(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function he(t,n,r){t?(H(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ie(e.POLYGON_OFFSET_FILL)}function ge(t){t?H(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function ve(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||V[t]),i.type=t,i.texture=n)}function ye(){let t=ne[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function U(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function W(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Te(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}}function De(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function K(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ae(t){z.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),z.copy(t))}function q(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function je(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function J(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),z.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:H,disable:ie,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Ee,texImage3D:De,pixelStorei:ke,getParameter:Oe,updateUBOMapping:q,uniformBlockBinding:je,texStorage2D:W,texStorage3D:Te,texSubImage2D:Se,texSubImage3D:U,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:K,viewport:Ae,reset:J}}function ta(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new d,u=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):O(`canvas`)}function b(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?H:R.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function te(e){F(e.target)}function N(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,te),ee(e),ne(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&f.delete(e)}function I(e){e.removeEventListener(`dispose`,N),ee(e),re(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let z=0;function B(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function V(t,i){let a=r.get(t);if(t.isVideoTexture&&U(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[j]:e.REPEAT,[at]:e.CLAMP_TO_EDGE,[E]:e.MIRRORED_REPEAT},oe={[be]:e.NEAREST,[S]:e.NEAREST_MIPMAP_NEAREST,[Te]:e.NEAREST_MIPMAP_LINEAR,[Jt]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[ge]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),M(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=B(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=R.getPrimaries(R.workingColorSpace),r=o.colorSpace===``?null:R.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=b(o.image,!1,i.maxTextureSize);t=Ce(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=D(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,S=A(o,t);if(o.isDepthTexture)m=k(o.format===C,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height),y&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=nn(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=nn(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,S,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<S;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,S,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=we(t);n.texStorage2D(e.TEXTURE_2D,S,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);x(o)&&o.mipmapsAutoUpdate===!0&&w(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=R.getPrimaries(R.workingColorSpace),r=o.colorSpace===``?null:R.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=D(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,S=u.__version===void 0||c===!0,T=l.dataReady,E=A(o,h);ce(e.TEXTURE_CUBE_MAP,o);let O;if(o.isDepthTexture){if(v=k(o.format===C,o.type),S){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,y&&S){O.length>0&&E++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=D(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=D(o.internalFormat,c,l,o.normalized,o.colorSpace);Se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):V(i.depthTexture,0);let u=c.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function U(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(R.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=z;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=V,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),M(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}g.clear(),f.clear()}}function na(e,t){function n(n,r=``){let i,a=R.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ra=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ia=`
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

}`,aa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new A(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,r=new jt({vertexShader:ra,fragmentShader:ia,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new v(new t(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oa=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,f=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new aa,v={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new d,E=null,D=null,O=new Ae;O.viewport=new lt;let k=new Ae;k.viewport=new lt;let j=[O,k],M=new Yt,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new re,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new re,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new re,S[e]=t),t.getHandSpace()};function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),m=null,p=null,f=null,r=null,x=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,F),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?C:xe,a=y.stencil?Xt:l);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new ne(p.textureWidth,p.textureHeight,{format:Be,type:$t,depthTexture:new _e(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ne(m.framebufferWidth,m.framebufferHeight,{format:Be,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=k.near=O.near=t,M.far=k.far=O.far=n,(ee!==M.near||te!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ee=M.near,te=M.far),M.layers.mask=e.layers.mask|6,O.layers.mask=M.layers.mask&-5,k.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;I(M,i);for(let e=0;e<a.length;e++)I(a[e],i);M.projectionMatrix.copy(O.projectionMatrix),M.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),L(e,M,i)};function L(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Pt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||m!==null)return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let R=null;function z(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=j[n];o===void 0&&(o=new Ae,o.layers.enable(n),o.viewport=new lt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new A,v[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}R&&R(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let B=new an;B.setAnimationLoop(z),this.setAnimationLoop=function(e){R=e},this.dispose=function(){}}},sa=new oe,ca=new z;ca.set(-1,0,0,0,1,0,0,0,1);function la(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,o(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),f(e,t)):t.isMeshPhongMaterial?(a(e,t),d(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),p(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),h(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),g(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(s(e,t),t.isLineDashedMaterial&&c(e,t)):t.isPointsMaterial?l(e,t,n,r):t.isSpriteMaterial?u(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sa.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ca),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function c(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function l(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function d(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function f(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function p(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ua(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var da=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fa=null;function pa(){return fa===null&&(fa=new a(da,16,16,w,it),fa.name=`DFG_LUT`,fa.minFilter=Jt,fa.magFilter=Jt,fa.wrapS=at,fa.wrapT=at,fa.generateMipmaps=!1,fa.needsUpdate=!0),fa}var ma=class{constructor(e={}){let{canvas:t=_(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=$t}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=p,v=new Set([Ke,ve,Dt]),y=new Set([$t,l,m,Xt,qt,he]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,w=null,T=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,j=null,M=null,ee=null;this._outputColorSpace=Ue;let te=0,N=0,F=null,L=-1,re=null,z=new lt,B=new lt,H=null,ie=new I(0),ae=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new lt(0,0,se,ce),pe=new lt(0,0,se,ce),me=!1,_e=new We,be=new Bt,xe=!1,U=!1,Ce=new oe,we=new V,Te=new lt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return F===null?le:1}let G=n;function ke(e,n){return t.getContext(e,n)}let K,Ae,q,je,J,Y,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ge,qe,Je,Ye,Xe,Ze;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,et,!1),t.addEventListener(`webglcontextrestored`,tt,!1),t.addEventListener(`webglcontextcreationerror`,nt,!1),G===null){let t=`webgl2`;if(G=ke(t,e),G===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,tt,!1),t.removeEventListener(`webglcontextcreationerror`,nt,!1),P(`WebGLRenderer: `+e.message),e}function Qe(){K=new Pn(G),K.init(),Ye=new na(G,K),Ae=new mn(G,K,e,Ye),q=new ea(G,K),Ae.reversedDepthBuffer&&f&&q.buffers.depth.setReversed(!0),j=G.createFramebuffer(),M=G.createFramebuffer(),ee=G.createFramebuffer(),je=new Ln(G),J=new Pi,Y=new ta(G,K,q,J,Ae,Ye,je),Me=new Nn(O),Ne=new on(G),Xe=new fn(G,Ne),Pe=new Fn(G,Ne,je,Xe),Fe=new zn(G,Pe,Ne,Xe,je),Ge=new Rn(G,Ae,Y),Be=new hn(J),Ie=new Ni(O,Me,K,Ae,Xe,Be),Le=new la(O,J),Re=new Ri,ze=new Gi(K),He=new dn(O,Me,q,Fe,h,s),Ve=new $i(O,Fe,Ae),Ze=new ua(G,je,Ae,q),qe=new pn(G,K,je),Je=new In(G,K,je),je.programs=Ie.programs,O.capabilities=Ae,O.extensions=K,O.properties=J,O.renderLists=Re,O.shadowMap=Ve,O.state=q,O.info=je}g!==1009&&(D=new Vn(g,t.width,t.height,o,r,i));let $e=new oa(O,G);this.xr=$e,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=K.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=K.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){$e.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),q.viewport(z.copy(fe).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),q.scissor(B.copy(pe).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){q.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=v.has(t)}if(e){let e=F.texture.type,t=y.has(e),n=He.getClearColor(),r=He.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,G.clearBufferuiv(G.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,G.clearBufferiv(G.COLOR,0,x))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,tt,!1),t.removeEventListener(`webglcontextcreationerror`,nt,!1),He.dispose(),Re.dispose(),ze.dispose(),Y.dispose(),J.dispose(),Me.dispose(),Fe.dispose(),Pe.dispose(),Xe.dispose(),Ze.dispose(),Ie.dispose(),$e.dispose(),$e.removeEventListener(`sessionstart`,ft),$e.removeEventListener(`sessionend`,pt),mt.stop()};function et(e){e.preventDefault(),Se(`WebGLRenderer: Context Lost.`),k=!0}function tt(){Se(`WebGLRenderer: Context Restored.`),k=!1;let e=je.autoReset,t=Ve.enabled,n=Ve.autoUpdate,r=Ve.needsUpdate,i=Ve.type;Qe(),je.autoReset=e,Ve.enabled=t,Ve.autoUpdate=n,Ve.needsUpdate=r,Ve.type=i}function nt(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function rt(e){let t=e.target;t.removeEventListener(`dispose`,rt),at(t)}function at(e){st(e),J.remove(e)}function st(e){let t=J.get(e).programs;t!==void 0&&(t.forEach(function(e){Ie.releaseProgram(e)}),e.isShaderMaterial&&Ie.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);q.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Pe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Xe.setup(i,r,s,n,c);let h,g=qe;if(c!==null&&(h=Ne.get(c),g=Je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(K.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ne.get(c).bytesPerElement:1,o=J.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ct(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),xe===!0&&Be.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),w=ze.get(n),w.init(t),E.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),U=this.localClippingEnabled,xe=Be.init(this.clippingPlanes,U),xe===!0&&Be.setGlobalState(this.clippingPlanes,t),A!==null&&Ve.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ct(o,n,t,e),r.add(o)}else ct(i,n,t,e),r.add(i)}}),w=E.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=J.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}K.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new an;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,$e.setAnimationLoop(e),e===null?mt.stop():mt.start()},$e.addEventListener(`sessionstart`,ft),$e.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=$e.enabled===!0&&$e.isPresenting===!0,r=D!==null&&(F===null||n)&&D.begin(O,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(t),t=$e.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,F),w=ze.get(e,E.length),w.init(t),w.state.textureUnits=Y.getTextureUnits(),E.push(w),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):_e.setFromProjectionMatrix(Ce,ot,t.reversedDepth),U=this.localClippingEnabled,xe=Be.init(this.clippingPlanes,U),C=Re.get(e,T.length),C.init(),T.push(C),this.info.render.frame++,$e.enabled===!0&&$e.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,O.sortObjects)}ht(e,t,0,O.sortObjects),C.finish(),A!==null&&A.updateLights(w.state.lightsArray),O.sortObjects===!0&&C.sort(ue,de),De=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,De&&He.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Be.beginShadows();let i=w.state.shadowsArray;if(Ve.render(i,e,t),xe===!0&&Be.endShadows(),(r&&D.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);De&&He.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(C,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),De&&He.render(e),gt(C,e,t)}F!==null&&N===0&&(Y.updateMultisampleRenderTarget(F),Y.updateRenderTargetMipmap(F)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),Xe.resetDefaultState(),L=-1,re=null,E.pop(),E.length>0?(w=E[E.length-1],Y.setTextureUnits(w.state.textureUnits),xe===!0&&Be.setGlobalState(O.clippingPlanes,w.state.camera)):w=null,T.pop(),C=T.length>0?T[T.length-1]:null,A!==null&&A.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=Fe.update(e),a=e.material;a.visible&&C.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Fe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,Te.z,s,t)}}else a.visible&&C.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),xe===!0&&Be.setGlobalState(O.clippingPlanes,n),r&&q.viewport(z.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=K.has(`EXT_color_buffer_half_float`)||K.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new ne(1,1,{generateMipmaps:!0,type:e?it:$t,minFilter:ge,samples:Math.max(4,Ae.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:R.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||z;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(ie),ae=O.getClearAlpha(),ae<1&&O.setClearColor(0xffffff,.5),O.clear(),De&&He.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),xe===!0&&Be.setGlobalState(O.clippingPlanes,r),vt(e,n,r),Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a),K.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),O.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=Ee);let r=J.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=Ie.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=Ie.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Me.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,rt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=Ie.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=Ie.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Be.uniform),wt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=J.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Xr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=J.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Ee),Y.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?O.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:R.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Me.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=J.get(r),y=w.state.lights;if(xe===!0&&(U===!0||e!==re)){let t=e===re&&r.id===L;Be.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Be.numPlanes||v.numIntersection!==Be.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?St(r,t,i,s,h):xt(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,k=C.getUniforms(),j=v.uniforms;if(q.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==L&&(L=r.id,E=!0),T||re!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(G,`projectionMatrix`,e.projectionMatrix),k.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(G,we.setFromMatrixPosition(e.matrixWorld)),Ae.logarithmicDepthBuffer&&k.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(G,`sunShadowMap`,y.state.sunShadowMap,Y),y.state.directionalShadowMap.length>0&&k.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,Y),y.state.spotShadowMap.length>0&&k.setValue(G,`spotShadowMap`,y.state.spotShadowMap,Y),y.state.pointShadowMap.length>0&&k.setValue(G,`pointShadowMap`,y.state.pointShadowMap,Y)),i.isSkinnedMesh){k.setOptional(G,i,`bindMatrix`),k.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(G,`boneTexture`,e.boneTexture,Y))}i.isBatchedMesh&&(k.setOptional(G,i,`batchingTexture`),k.setValue(G,`batchingTexture`,i._matricesTexture,Y),k.setOptional(G,i,`batchingIdTexture`),k.setValue(G,`batchingIdTexture`,i._indirectTexture,Y),k.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(G,`batchingColorTexture`,i._colorsTexture,Y));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ge.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=pa()),E){if(k.setValue(G,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&Et(j,D),a&&r.fog===!0&&Le.refreshFogUniforms(j,a),Le.refreshMaterialUniforms(j,r,le,ce,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Xr.upload(G,Ct(v),j,Y)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Xr.upload(G,Ct(v),j,Y),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(G,`center`,i.center),k.setValue(G,`modelViewMatrix`,i.modelViewMatrix),k.setValue(G,`normalMatrix`,i.normalMatrix),k.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ze.update(n,C),Ze.bind(n,C)}}return C}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=J.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),J.get(e.texture).__webglTexture=t,J.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=J.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,te=t,N=n;let r=null,i=!1,a=!1;if(e){let o=J.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),B.copy(e.scissor),H=e.scissorTest,q.viewport(z),q.scissor(B),q.setScissorTest(H),L=-1;return}if(o.__webglFramebuffer===void 0)Y.setupRenderTarget(e);else if(o.__hasExternalTextures)Y.rebindTextures(e,J.get(e.texture).__webglTexture,J.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&J.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Y.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=J.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Y.useMultisampledRTT(e)===!1?J.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),B.copy(e.scissor),H=e.scissorTest}else z.copy(fe).multiplyScalar(le).floor(),B.copy(pe).multiplyScalar(le).floor(),H=me;if(n!==0&&(r=j),q.bindFramebuffer(G.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(z),q.scissor(B),q.setScissorTest(H),i){let r=J.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=J.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=J.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}L=-1};function kt(e){let t=J.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ae.textureFormatReadable(e.format),t.__typeReadable=Ae.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(G.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,Ye.convert(c),Ye.convert(l),a)}finally{let e=F===null?null:J.get(F).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,Ye.convert(l),Ye.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=F===null?null:J.get(F).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ye(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Y.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ye.convert(t.format),_=Ye.convert(t.type),v;t.isData3DTexture?(Y.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Y.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(Y.setTexture2D(t,0),v=G.TEXTURE_2D),q.activeTexture(G.TEXTURE0),q.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(G.UNPACK_ROW_LENGTH),b=q.getParameter(G.UNPACK_IMAGE_HEIGHT),x=q.getParameter(G.UNPACK_SKIP_PIXELS),S=q.getParameter(G.UNPACK_SKIP_ROWS),C=q.getParameter(G.UNPACK_SKIP_IMAGES);q.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(G.UNPACK_SKIP_PIXELS,l),q.pixelStorei(G.UNPACK_SKIP_ROWS,u),q.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=J.get(e),r=J.get(t),h=J.get(n.__renderTarget),g=J.get(r.__renderTarget);q.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||J.has(e)){let n=J.get(e),r=J.get(t);q.bindFramebuffer(G.READ_FRAMEBUFFER,M),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(G.UNPACK_ROW_LENGTH,y),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(G.UNPACK_SKIP_PIXELS,x),q.pixelStorei(G.UNPACK_SKIP_ROWS,S),q.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){J.get(e).__webglFramebuffer===void 0&&Y.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Y.setTextureCube(e,0):e.isData3DTexture?Y.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Y.setTexture2DArray(e,0):Y.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){te=0,N=0,F=null,q.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ot}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=R._getDrawingBufferColorSpace(e),t.unpackColorSpace=R._getUnpackColorSpace()}},ha={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},ga=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_a=new ke(-1,1,1,-1,0,1),va=new class extends p{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},ya=class{constructor(e){this._mesh=new v(va,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_a)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ba=class extends ga{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wt.clone(e.uniforms),this.material=new jt({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ya(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xa=class extends ga{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Sa=class extends ga{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ca=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new d);this._width=n.width,this._height=n.height,t=new ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:it}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ba(ha),this.copyPass.material.blending=0,this.timer=new wt}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}xa!==void 0&&(r instanceof xa?n=!0:r instanceof Sa&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new d);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},wa=class extends ga{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new I}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Ta={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Ea=class e extends ga{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new d(256,256):new d(e.x,e.y),this.clearColor=new I(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ne(i,a,{type:it,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ne(i,a,{type:it,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ne(i,a,{type:it,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ta;this.highPassUniforms=Wt.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new d(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wt.clone(ha.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new I,this._oldClearAlpha=1,this._basic=new k,this._fsQuad=new ya(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new d(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new jt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new d(.5,.5)},direction:{value:new d(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ea.BlurDirectionX=new d(1,0),Ea.BlurDirectionY=new d(0,1);var Da={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Oa=class extends ga{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wt.clone(Da.uniforms),this.material=new we({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new ya(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},R.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ka={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new d(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};function Aa(e){let t=[],n=[],r=[],i=new I;for(let[e,r,a]of[[-.34,.066,.025],[-.69,.061,.022],[-1.1,.047,.019],[-1.52,.024,.011],[-1.77,5e-4,0]])for(let[o,s,c]of[[-r,0,0xbfdcde],[-r*.22,a*.75,3695464],[0,a,0xe0d7ad],[r*.22,a*.75,7443355],[r,0,0xe8f3eb]])t.push(o,s,e),i.setHex(c),n.push(i.r,i.g,i.b);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=e*5+t;r.push(n,n+1,n+5,n+1,n+6,n+5)}let a=new p;a.setAttribute(`position`,new K(t,3)),a.setAttribute(`color`,new K(n,3)),a.setIndex(r),a.computeVertexNormals();let o=new v(a,new U({vertexColors:!0,metalness:.58,roughness:.29,side:2}));return o.position.set(.4,-.72,0),e.add(o),(e,t)=>{o.visible=e&&!t.groundRoute,o.rotation.set(.045+L.clamp(t.verticalSpeed*.003,-.05,.05),-.015-L.clamp(t.sideSpeed*.008,-.13,.13),-.1+L.clamp(t.sideSpeed*.028,-.28,.28))}}function ja(e){let t=document.createElement(`canvas`);t.width=256,t.height=512;let n=t.getContext(`2d`);for(let r=0;r<t.height;r+=2)for(let i=0;i<t.width;i+=2){let t=Math.sin(i*.009+r*.2+2*Math.sin(r*.054)+.9*Math.sin(i*.029)),a=Math.floor(83+9*Math.sin(i*.064+r*.016)+10*t+e()*22);n.fillStyle=`rgb(`+a+`,`+(a+5)+`,`+(a-2)+`)`,n.fillRect(i,r,2,2)}n.lineWidth=1.35,n.strokeStyle=`rgba(34,38,32,.67)`;for(let t=0;t<11;t++){let t=e()*256,r=e()*512;n.beginPath(),n.moveTo(t,r);for(let i=0;i<5+e()*14;i++)t+=(e()-.54)*12,r+=4+e()*12,n.lineTo(t,r);n.stroke()}let r=`聽風石坪`;n.textAlign=`center`,n.textBaseline=`middle`,n.font=`bold 70px KaiTi, STKaiti, SimSun, "Noto Serif CJK SC", serif`;for(let e=0;e<4;e++){let t=112+e*87;n.fillStyle=`#adb39b`,n.fillText(r[e],125,t+2),n.fillStyle=`#342f28`,n.fillText(r[e],126,t-1)}n.font=`18px KaiTi, serif`,n.fillStyle=`#514637`,n.fillText(`雲   際`,125,440);for(let t=0;t<940;t++)n.fillStyle=t%2?`rgba(159,161,141,.23)`:`rgba(48,60,39,.26)`,n.fillRect(e()*256,e()*512,.5+e()*2,1+e()*2.6);let i=new B(t);return i.colorSpace=Ue,i.anisotropy=4,i}function Ma(e,n,r){let i=105.8,a=-100.7,o=n(i,a),s=-.19,c=new U({color:7764848,roughness:.97}),l=new rt;[[-.56,-.29],[.61,-.29],[.65,.96],[.56,1.63],[.63,1.93],[.48,2.23],[.14,2.31],[-.08,2.25],[-.27,2.3],[-.54,2.12],[-.61,1.57],[-.58,.72]].forEach(([e,t],n)=>{n===0?l.moveTo(e,t):l.lineTo(e,t)}),l.closePath();function u(t,n,r,i,a,o,s){t.rotateY(i),t.translate(a,o,s);let c=new v(t,r);return c.name=n,c.userData.flightObstacle=!0,c.receiveShadow=!0,c.castShadow=!0,e.add(c),c}let d=new Oe(l,{depth:.39,bevelEnabled:!0,bevelSize:.042,bevelThickness:.055,bevelSegments:2}),f=[],m=d.attributes.position;for(let e=0;e<m.count;e++){let t=m.getX(e),n=m.getY(e),r=.76+.12*Math.sin(n*23+t*4)+.18*Math.cos(t*9+n*5);f.push(r*.81,r*.84,r*.75)}d.setAttribute(`color`,new K(f,3)),u(d,`Wind-listening stele`,new U({color:0x999e92,vertexColors:!0,roughness:.95}),s,i,o-.07,a);let h=new t(1.02,2.01);h.translate(0,1.12,.447),h.rotateY(s),h.translate(i,o-.07,a);let g=new v(h,new U({map:ja(r),roughness:.96,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));g.receiveShadow=!0,e.add(g);for(let e=0;e<26;e++){let t=r()*Math.PI*2,o=e<7?.6+r()*1.2:1.8+r()*4,s=i+Math.cos(t)*o,l=a+Math.sin(t)*o,d=new St(1,1),f=d.attributes.position,p=e===0?1.28:(e<6?.45:.08)+r()*.23;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getY(e),r=f.getZ(e),i=.88+.13*Math.sin(t*7+r*4+n);f.setXYZ(e,t*i,n*i,r*i)}d.computeVertexNormals(),d.scale(p*1.13,p*.4,p*.81),u(d,`Meadow schist`,c,r()*6,s,n(s,l)+.06,l)}let _=[],y=[],b=[];for(let e=0;e<56;e++){let e=r()*6.28,t=.56+r()*5,o=i+Math.cos(e)*t,s=a+Math.sin(e)*t,c=n(o,s)-.012;for(let e=0;e<9;e++){let t=e*.7+r()*.45,n=Math.cos(t),i=Math.sin(t),a=.22+r()*.54,l=.27+.36*r();for(let e=0;e<6;e++){let t=e/6,r=Math.sin(t*Math.PI)*.14+.03,u=o+n*a*t,d=s+i*a*t,f=c+l*Math.sin(t*1.78);for(let e of[-1,1]){let a=_.length/3;_.push(u,f,d,u+n*.07,f+.02,d+i*.07,u+n*.1-i*e*r,f+.035,d+i*.1+n*e*r);let o=.15+t*.16;y.push(.035,o*.68,.04,.08,o,.07,.15,o+.09,.095),b.push(a,a+1,a+2)}}}}let x=new p;x.setAttribute(`position`,new K(_,3)),x.setAttribute(`color`,new K(y,3)),x.setIndex(b),x.computeVertexNormals();let S=new v(x,new rn({vertexColors:!0,side:2}));S.receiveShadow=!0,e.add(S)}function Na(){let e=document.createElement(`canvas`);e.width=192,e.height=128;let t=e.getContext(`2d`);function n(e,n,r,i,a,o){t.lineWidth=o,t.strokeStyle=`#675039`,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(e+r*.46,n+i*.37,e+r,n+i),t.stroke();let s=Math.hypot(r,i),c=r/s,l=i/s;for(let o=1;o<=a;o++){let s=o/(a+1),u=6+14*Math.sin(s*Math.PI);for(let a of[-1,1]){let d=e+r*s,f=n+i*s,p=d+c*10-l*u*a,m=f+l*10+c*u*a,h=p-d,g=m-f,_=Math.hypot(h,g),v=-g/_,y=h/_;t.fillStyle=[`#98ad72`,`#aabe85`,`#c6cc8a`,`#8b9d68`][(o+(a+1))%4],t.beginPath(),t.moveTo(d,f),t.bezierCurveTo(d+h*.28+v*4,f+g*.28+y*4,p+v*2,m+y*2,p,m),t.bezierCurveTo(p-v*3,m-y*3,d+h*.37-v*4,f+g*.37-y*4,d,f),t.fill()}}}n(8,97,168,-49,13,2),n(47,86,33,-64,7,1.4),n(69,79,59,27,8,1.4),n(90,75,47,-59,8,1.2),n(121,66,55,17,6,1);let r=new B(e);return r.colorSpace=Ue,r.anisotropy=4,r}function Pa(e,t,n){let r=[],i=[],a=[],o=[],s=[],c=[],l=[];function u(e,t,n,i){let a=t.clone().sub(e).normalize(),o=new V().crossVectors(a,new V(1,.03,0)).normalize(),s=new V().crossVectors(a,o),u=r.length/3;for(let a=0;a<2;a++)for(let l=0;l<6;l++){let u=l/6*Math.PI*2,d=a?i:n,f=(a?t:e).clone().addScaledVector(o,Math.cos(u)*d).addScaledVector(s,Math.sin(u)*d);r.push(f.x,f.y,f.z);let p=.47+.29*Math.sin(l*2.7);c.push(.18*p,.137*p,.115*p)}for(let e=0;e<6;e++){let t=u+e,n=u+(e+1)%6;l.push(t,n,n+6,n+6,t+6,t)}}function d(e,t,n,r,c,l){let u=Math.cos(t),d=Math.sin(t),f=-d*r*.5,p=u*r*.5,m=i.length/3;i.push(e.x-f,e.y,e.z-p,e.x+f,e.y+.15,e.z+p,e.x+u*n+f,e.y+c+.11,e.z+d*n+p,e.x+u*n-f,e.y+c,e.z+d*n-p),o.push(0,0,0,1,1,1,1,0),s.push(m,m+1,m+2,m,m+2,m+3);for(let e=0;e<4;e++){let t=e<2?.77:1.06;a.push(l.r*t,l.g*t,l.b*t)}}let f=new I,m=new I,h=[[98,-110],[95,-105],[101,-118],[104,-114],[96,-118],[94,-116],[97,-124],[104,-126],[89,-107]];for(let e=-h.length;e<470;e++){let[r,i]=e<0?h[e+h.length]:[59+(n()-.5)*263,-49+(n()-.5)*310];if(e>=0&&Math.hypot(r-106,i+94)<16)continue;let a=Ye(r*.039+16,i*.039+11);if(ze(r,i).distance<7||Math.abs(r-mt(i))<3.3||e>=0&&a<.36||Math.hypot(r-64,i+32)<4.6)continue;let o=t(r,i);if(o<-48)continue;let s=2.8+3.3*a+n()*2.7,c=s*(.015+n()*.011),[l,p,g]=[new V(r,o-.12,i),new V(r+n()*.44-.22,o+s*.43,i+.28*n()),new V(r+n()*.7-.35,o+s*.81,i-.3*n())];u(l,p,c*1.32,c*.83),u(p,g,c*.85,c*.34),f.setRGB(.34+n()*.24,.47+n()*.22,.28+n()*.16);let _=n()*6.28;for(let e=0;e<14;e++){let t=e/14,r=e*2.4+_+(n()-.5)*.39,i=p.clone().lerp(g,t),a=s*(.18+.16*Math.sin((.2+.78*t)*Math.PI)),o=i.clone().add(new V(Math.cos(r)*a,s*(.1+.16*n()),Math.sin(r)*a));u(i,o,c*(.3-t*.12),.023);for(let e=0;e<6;e++){let e=r+(n()-.5)*2.85,a=o.clone().lerp(i,.52*n());m.copy(f).multiplyScalar(.77+n()*.33+t*.17),d(a,e,s*(.16+.15*n()),s*(.13+.13*n()),s*(.06+(n()-.42)*.29),m)}}}function g(e,t,n){let r=new p;return r.setAttribute(`position`,new K(e,3)),r.setAttribute(`color`,new K(t,3)),r.setIndex(n),r.computeVertexNormals(),r}let _=new v(g(r,c,l),new rn({vertexColors:!0,side:2}));_.userData.flightObstacle=!0,_.name=`Valley alder branches`,_.receiveShadow=!0;let y=g(i,a,s);y.setAttribute(`uv`,new K(o,2));let b=new v(y,new rn({map:Na(),vertexColors:!0,side:2,alphaTest:.34}));b.receiveShadow=!0,e.add(_,b)}function Fa(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0,e/4294967296)}function Ia(){let e=65536,t=Fa(0x9bd7b4),n=new Uint8Array(e*4),r=new Uint8Array(e*4),i=new Uint8Array(e*4),o=new Float32Array(e);for(let n=0;n<e;n++)o[n]=t()*.15;for(let e=0;e<14800;e++){let e=Math.floor(t()*256),n=Math.floor(t()*256),r=.55+2.6*t()**3,i=.12+t()*.65,a=.45+.55*t(),s=Math.ceil(r);for(let t=-s;t<=s;t++)for(let c=-s;c<=s;c++){let s=(c*c+(t/a)**2)/(r*r);if(s>1)continue;let l=(n+t+256)%256*256+(e+c+256)%256;o[l]=Math.max(o[l],i*Math.sqrt(1-s))}}for(let e=0;e<256;e++)for(let a=0;a<256;a++){let s=e*256+a,c=o[s],l=90+109*c+t()*22;n.set([l*1.08,l*1.03,l*.88,255],s*4);let u=(o[e*256+(a+1)%256]-o[e*256+(a+256-1)%256])*.72,d=(o[(e+1)%256*256+a]-o[(e+256-1)%256*256+a])*.72,f=Math.hypot(u,d,1);r.set([128-127*u/f,128-127*d/f,128+127/f,255],s*4);let p=190+48*c;i.set([p,p,p,255],s*4)}function s(e,t){let n=new a(e,256,256);return t&&(n.colorSpace=Ue),n.wrapS=n.wrapT=j,n.generateMipmaps=!0,n.minFilter=ge,n.magFilter=Jt,n.anisotropy=4,n.needsUpdate=!0,n}return{map:s(n,!0),normalMap:s(r,!1),roughnessMap:s(i,!1)}}function La(e,t){let n=Fa(0xd41936),r=new Map,i=[],a=new Ot;function o(e,t,n,i,a,o,s){let c=Math.floor(e/32),l=Math.floor(n/32),u=c+`,`+l;r.has(u)||r.set(u,{cx:c*32+16,cz:l*32+16,pos:[],color:[],index:[]});let{pos:d,color:f,index:p}=r.get(u),m=d.length/3,h=Math.cos(i)*o,g=Math.sin(i)*o,_=.29*a,v=-Math.sin(i)*_,y=Math.cos(i)*_;d.push(e-h,t,n-g,e+h,t,n+g,e+h*.4+v*.4,t+a*.63,n+g*.4+y*.4,e-h*.4+v*.4,t+a*.63,n-g*.4+y*.4,e+v,t+a,n+y),f.push(.095,.099,.043,.12,.15,.067,s*.72,s,.13,s*.63,s*.94,.089,s*.97,s*1.06,.24),p.push(m,m+3,m+1,m+1,m+3,m+2,m+3,m+4,m+2)}for(let e=0;e<3100;e++){let e=60+(n()-.5)*300,r=-51+(n()-.5)*390,s=Ye(e*.046,r*.046),c=ze(e,r),l=Math.abs(e-mt(r));if(s<.31||c.distance<-.25)continue;let u=l<1.6&&r>-174&&r<67;if(u||n()<.1){let o=u?.15+n()*.31:.32+n()*.68;if(a.position.set(e,t(e,r)+.019,r),a.rotation.set((n()-.5)*.23,n()*Math.PI,(n()-.5)*.17),a.scale.set(o*1.5,o*(u?.19:.43),o*(.55+n()*.55)),a.updateMatrix(),i.push(a.matrix.clone()),u)continue}let d=s>.62?7:3;for(let i=0;i<d;i++){let i=e+(n()-.5)*3,a=r+(n()-.5)*3,c=t(i,a)-.027,l=.21+n()*.44,u=.22+s*.19+n()*.11;for(let e=0;e<4;e++){let t=(e+n()*.45)*1.57;o(i+Math.cos(t)*.026,c,a+Math.sin(t)*.026,t,l*(.68+n()*.47),.024+n()*.038,u)}}}let s=new U({vertexColors:!0,side:2,roughness:.91});for(let{cx:n,cz:i,pos:a,color:o,index:c}of r.values()){let r=t(n,i),l=new p;l.setAttribute(`position`,new K(a,3)),l.setAttribute(`color`,new K(o,3)),l.setIndex(c),l.computeVertexNormals(),l.translate(-n,-r,-i);let u=new v(l,s),d=new J;u.receiveShadow=!0,d.position.set(n,r,i),d.addLevel(u,0),d.addLevel(new Ot,80,.12),e.add(d)}let c=new Ut(new St(1,1),new U({color:9144181,roughness:.93}),i.length);i.forEach((e,t)=>{c.setMatrixAt(t,e),c.setColorAt(t,new I().setRGB(.57+n()*.23,.56+n()*.2,.49+n()*.18))}),c.receiveShadow=!0,e.add(c)}function Ra(e){let t=new Mt;t.name=`Lowland meadow`;let{left:n,top:r,step:i,cells:a}=Ge,o=a+1,s=[],c=[],l=[],u=[],f=new Float32Array(o*o),m=new I(.24,.2,.15),h=new I(.2,.35,.18),g=new I(.58,.49,.37),_=new I(.46,.5,.46),y=new I;for(let e=0;e<o;e++)for(let t=0;t<o;t++){let d=n+t*i,p=r+e*i,v=Ct(d,p);f[e*o+t]=v;let b=Ye(d*.045,p*.045),x=Ye(d*.011,p*.011);y.copy(m).lerp(h,.18+.75*x).lerp(_,.64*Math.max(0,(b-.46)/.54));let S=ze(d,p);y.lerp(_,.89*(1-L.smoothstep(S.distance,-4,16)));let C=Math.abs(d-mt(p));if(y.lerp(g,(1-L.smoothstep(C,1.6,5.3))*L.smoothstep(p,-179,-170)*(1-L.smoothstep(p,64,73))),y.multiplyScalar(.79+.48*b),s.push(d,v,p),c.push(y.r,y.g,y.b),l.push(d*.31,p*.31),t<a&&e<a){let n=e*o+t;u.push(n,n+o,n+1,n+1,n+o,n+1+o)}}let b=new p;b.setAttribute(`position`,new K(s,3)),b.setAttribute(`uv`,new K(l,2)),b.setAttribute(`color`,new K(c,3)),b.setIndex(u),b.computeVertexNormals();let x=new v(b,new U({...Ia(),vertexColors:!0,roughness:.94,normalScale:new d(.55,.55)}));x.name=`Lowland earth`,x.receiveShadow=!0,x.userData.flightObstacle=!0,t.add(x);let S=(e,t)=>f[Math.round((t-r)/i)*o+Math.round((e-n)/i)],C=(e,t)=>Qe(e,t,S);return Ma(t,C,Fa(422465)),La(t,C),Pa(t,C,Fa(1993428)),e.add(t),t}function za(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new p;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ba(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ba(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ba(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new me(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Va(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Ha(e,t=12,n=0){let r=[],i=[],a=[];e.forEach(([e,o,s,c,l,u],d)=>{for(let f=0;f<t;f++){let p=f/t*Math.PI*2,m=1+n*(Math.cos(7*p+d*.37)*.65+Math.sin(11*p-d*.29)*.35);r.push(e+c*Math.cos(p)*m,o+l*Math.sin(p)*m,s+n*Math.cos(p*7)*1.6);let h=u*(.95+.05*Math.sin(p))*(1+n*.36*Math.cos(p*7));if(i.push(h,h,h),d){let e=(d-1)*t+f,n=(d-1)*t+(f+1)%t;a.push(e,n,n+t,e,n+t,e+t)}}});let o=new p;return o.setAttribute(`position`,new K(r,3)),o.setAttribute(`color`,new K(i,3)),o.setIndex(a),o.computeVertexNormals(),o}function Ua(e){let t=new Mt;t.name=`First person lotus sleeves`,e.add(t);let n=new U({color:0xf1c1ac,vertexColors:!0,roughness:.59,side:2,emissive:6833212,emissiveIntensity:.23}),r=new U({color:0xba3e65,vertexColors:!0,roughness:.67,side:2}),i=new U({color:0xf7a1af,vertexColors:!0,transparent:!0,opacity:.77,roughness:.74,side:2,forceSinglePass:!0}),a=new U({color:0xffdbb2,vertexColors:!0,roughness:.45,metalness:.44,side:2}),o=[Ha([[0,0,6.8,2.25,1.75,.86],[0,0,2.1,2.12,1.58,.92],[-.18,.1,-.3,2.26,1.56,1],[-.54,.4,-3.4,3.19,1.63,1],[-.72,.42,-6.1,3.4,1.48,.99],[-.81,.38,-7.7,2.85,.92,.89]],18)],s=[],c=new U({color:0xcc9994,roughness:.28,vertexColors:!0,side:2}),l=[-3.3,-1.48,.38,2.02],u=[6.5,7.26,6.65,5.21];for(let e=0;e<4;e++){let t=l[e],n=u[e],r=.73-(e===3?.16:0),i=(e-1.4)*.77,a=-6.8+Math.abs(e-1)*.28;o.push(Ha([[t,.36,a,r*1.19,r,.91],[t+i*.16,.36,a-1.52,r*1.02,r*.93,1],[t+i*.4,.26,a-.47*n,r*.85,r*.85,.93],[t+i*.73,-.03,a-.68*n,r*.81,r*.72,.99],[t+i,-.23,a-.91*n,r*.66,r*.61,.96],[t+i,-.21,a-n,r*.21,r*.24,.96]]));let c=a-n,d=t+i;s.push(Ha([[d,-.12+r*.62,c+n*.15,r*.4,.08,.84],[d,-.12+r*.62,c+n*.09,r*.5,.08,1],[d,-.12+r*.44,c+n*.03,r*.36,.05,.95]],10))}o.push(Ha([[-1.85,-.05,-2.1,1.37,1.12,.88],[-3.28,-.05,-3.44,1.26,.96,.96],[-4.66,-.16,-4.46,.92,.83,1],[-5.83,-.4,-5.39,.81,.68,.94],[-6.48,-.52,-6.63,.27,.3,.95]]));let d=za(o),f=za(s),p=Ha([[0,0,16.5,4.5,3.9,.72],[0,0,10,3,2.65,.91],[0,0,5,2.65,2.1,.96],[0,0,2.8,2.26,1.67,.91]],24,.04),m=Ha([[0,.1,27,7.2,6.9,.61],[0,.2,16,6.6,5.5,.75],[0,.3,12.1,5.4,4.05,.92],[0,0,6.5,3.54,2.7,1],[0,0,3,2.37,1.89,.95],[0,0,1.49,3.1,2.45,1]],42,.146),h=Ha([[0,0,4.1,2.66,1.99,.88],[0,0,3.7,2.79,2.04,1],[0,0,3.19,2.72,1.96,.96]],24,.06),g=[];for(let e of[-1,1]){let o=new Mt;t.add(o),g.push(o);for(let[e,t]of[[d,n],[f,c],[p,r],[h,a],[m,i]]){let n=new v(e,t);n.frustumCulled=!1,o.add(n)}o.userData.side=e}return{mesh:t,update(t,n){let r=Math.tan(e.fov*Math.PI/360)*.56,i=L.clamp(t.turn||0,-1,1);for(let t of g){let a=t.userData.side,o=Math.sin(n*3.8+a)*.011;t.position.set(a*r*e.aspect*.89,r*(-.87+i*a*.105+o),-.56);let s=r*Math.min(.02,.016*e.aspect+.003);t.scale.set(a*s,s,s),t.rotation.order=`YXZ`,t.rotation.set(.86+o*.75,a*(.29+.035*Math.sin(n*2.4+a)),a*(.39+.09*i))}}}}var Wa={takeoff:{id:0,life:.69,radius:1.04,rise:.64},airStep:{id:1,life:.87,radius:1.26,rise:1.17},mount:{id:3,life:.72,radius:1.47,rise:.8},land:{id:2,life:.66,radius:1.54,rise:.39}},Ga=`
  precision highp float;
  varying vec2 tex;
  void main() {
    tex = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`,Ka=`
  precision highp float;
  varying vec2 tex;
  uniform float life, kind;
  float stroke(float d, float w) {
    return 1. - smoothstep(w, w + fwidth(d), abs(d));
  }
  void main() {
    vec2 p = 2. * tex - 1.;
    float r = length(p), theta = atan(p.y, p.x);
    float petal = .5 + .5 * cos(theta * (kind == 1. ? 6. : 5.));
    float wave = .27 + .66 * (1. - pow(1. - life, 2.));
    float width = mix(.035,.012,life);
    float rim = stroke(r-wave, width);
    float curled = wave * (.49 + .30 * petal);
    float flower = stroke(r-curled, width*.68);
    float echo = stroke(r-wave*(kind==2.?.71:.86), width*.54);
    float fadedGold = .43 + .57 * pow(abs(cos(theta*3.-life)),4.);
    float alpha = max(rim*.94, max(echo * fadedGold, flower * (kind == 2. ? .24 : .74)));
    alpha += .16 * exp(-20.*abs(r-wave));
    alpha *= pow(1.-life,.82);
    if(alpha < .012) discard;
    vec3 ink = mix(vec3(1.40,.19,.46), vec3(1.68,.98,.54), max(echo, flower*.77));
    if(kind==3.) ink=mix(vec3(.36,1.22,1.30),vec3(1.66,1.15,.54),max(echo,flower));
    gl_FragColor = vec4(ink, min(alpha,1.));
  }`;function qa(e,t){return new me(e,t).setUsage(y)}function Ja(e,t){let n=new Float32Array(2*t*2*3),r=[],i=[],a=[];for(let e=0;e<2;e++)for(let n=0;n<t;n++){let o=(e*t+n)*2;r.push(0,n/(t-1),1,n/(t-1)),a.push(e,e),n<t-1&&i.push(o,o+1,o+2,o+2,o+1,o+3)}let o=new p;o.setAttribute(`position`,qa(n,3)),o.setAttribute(`uv`,new me(Float32Array.from(r),2)),o.setAttribute(`band`,new me(Float32Array.from(a),1)),o.setIndex(i);let s=new jt({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`precision highp float;
      attribute float band; varying vec2 tex; varying float thread;
      void main() {
        tex=uv; thread=band; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`precision highp float; varying vec2 tex; varying float thread;
      void main() {
        float width=sin(3.14159*tex.x);
        float fade=pow(1.-tex.y,1.13)*(.64+.36*smoothstep(0.,.055,tex.y));
        vec3 silk=mix(vec3(1.23,.19,.38),vec3(1.43,.73,.39),thread);
        vec3 pearl=mix(vec3(1.45,.51,.66),vec3(1.54,1.00,.59),thread);
        gl_FragColor=vec4(mix(silk,pearl,pow(width,4.)),fade*width*.76);
      }`}),c=new v(o,s);c.name=`Rose silk and champagne wake`,c.frustumCulled=!1,c.renderOrder=3,e.add(c);let l=new V,u=new V,d=new V;function f(e,r,i){let{state:a,pose:s}=e;if(c.visible=!!s.mounted&&a.speed>2&&e.view===`chase`,c.visible){i.getWorldPosition(d);for(let e=0;e<t;e++){let i=e/(t-1),o=i*.29,c=s;for(let f=0;f<2;f++){let p=f===0?-1:1,m=-s.sideSpeed*o+p*(.014+.035*i)+.13*i*Math.sin(5.3*i-r*2.5+f*1.4);l.copy(d).addScaledVector(c.right,m).addScaledVector(c.forward,-a.speed*o),l.y+=.045*i*(1+Math.sin(r*3.2-i*7.5+f))-(s.verticalSpeed-c.forward.y*a.speed)*o*.55,u.copy(c.right),u.y+=.55*Math.sin(2.9*i+r*2.2+f),u.multiplyScalar((f===0?.02:.012)*(1-.62*i));let h=(f*t+e)*6;n[h]=l.x-u.x,n[h+1]=l.y-u.y,n[h+2]=l.z-u.z,n[h+3]=l.x+u.x,n[h+4]=l.y+u.y,n[h+5]=l.z+u.z}}o.attributes.position.needsUpdate=!0}}function m(e,r,i){let a=r*(t-1),o=Math.floor(a),s=a-o,c=(i*t+o)*6,l=(i*t+Math.min(t-1,o+1))*6;return e.set(n[c]+(n[l]-n[c])*s,n[c+1]+(n[l+1]-n[c+1])*s,n[c+2]+(n[l+2]-n[c+2])*s)}return{mesh:c,update:f,sampleThread:m}}function Ya(e,n,r=`high`){let i=new t(2,2),a=Array.from({length:4},()=>{let t=new jt({vertexShader:Ga,fragmentShader:Ka,uniforms:{life:{value:0},kind:{value:0}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),n=new v(i,t);return n.visible=!1,n.renderOrder=2,n.name=`Footfall on silk`,e.add(n),n}),o=new Float32Array(324),s=new Float32Array(432),c=new p;c.setAttribute(`position`,qa(o,3)),c.setAttribute(`petal`,qa(s,4));let l=new jt({uniforms:{pixelScale:{value:500}},transparent:!0,depthWrite:!1,vertexShader:`precision highp float;
      attribute vec4 petal; varying vec4 ink; uniform float pixelScale;
      void main(){
        ink=petal;vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(pixelScale*petal.x*projectionMatrix[1][1]/max(.2,-v.z),1.4,28.);
      }`,fragmentShader:`precision highp float; varying vec4 ink;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float c=cos(ink.z),s=sin(ink.z); p=mat2(c,-s,s,c)*p;
        // A curled sepal with a vein; every fourth mote is a fine gold glint.
        float folded=length(vec2((p.x-.18*(1.-p.y*p.y))/(.32+.14*p.y),p.y*1.14));
        float glint=min(abs(p.x)*4.7+abs(p.y),abs(p.y)*4.7+abs(p.x));
        float distanceToEdge=mix(folded,glint,step(.9,ink.y));
        float alpha=(1.-smoothstep(.72,1.,distanceToEdge))*ink.w;
        if(alpha<.02)discard;
        vec3 color=mix(vec3(1.52,.30,.53),vec3(1.63,.99,.45),ink.y);
        color+=.21*(1.-smoothstep(0.,.15,abs(p.x-.04)));
        gl_FragColor=vec4(color,alpha);
      }`}),u=new Rt(c,l);u.name=`Airborne plum petals`,u.frustumCulled=!1,u.renderOrder=4,e.add(u);let d=Ja(e,18),f=Ua(n),m=document.getElementById(`view`),h=new V,g=new V,_=new V,y=new V,b=new V,x=new oe,S=0,C=0,w=null,T=r;function E(e,t,n,r,i,a,c){if(S>=108)return;let l=S*3,u=S*4;o[l]=e,o[l+1]=t,o[l+2]=n,s[u]=r,s[u+1]=i,s[u+2]=a,s[u+3]=c,S++}function D(e,t,n){let{state:r,pose:i}=e,o=r.qiSteps||[];C=0,S=0,w=null;let s=0;d.update(e,t,n);for(let e of a)e.visible=!1;for(let e=Math.max(0,o.length-4);e<o.length;e++){let t=o[e],n=Wa[t.kind];if(!n)continue;let i=r.time-t.time,c=i/n.life;if(c<0||c>=1)continue;let l=a[C++];b.copy(t.normal),h.copy(t.position).addScaledVector(b,.043),l.position.copy(h),y.set(Math.sin(t.heading),0,-Math.cos(t.heading)),_.crossVectors(y,b).normalize(),y.crossVectors(b,_).normalize(),x.makeBasis(_,y,b),l.quaternion.setFromRotationMatrix(x),l.scale.setScalar(n.radius),l.material.uniforms.life.value=c,l.material.uniforms.kind.value=n.id,l.visible=!0,w=t.kind,s=Math.max(s,1-c);let u=T===`mobile`?10:18;for(let e=0;e<u;e++){let r=(e*.618034+t.u*13)%1,a=e*2.39996+t.side*.17,o=.09+.25*r+c*n.radius*(.37+.7*r);g.copy(h).addScaledVector(_,Math.cos(a)*o).addScaledVector(y,Math.sin(a)*o),g.y+=.02+n.rise*Math.sin(c*Math.PI)*(.25+.9*r)+c*.11,E(g.x,g.y,g.z,.063+.078*r,e%4==0?1:.22*r,a+i*(3+5*r),1-c)}}if(d.mesh.visible){let e=T===`mobile`?12:28;for(let n=0;n<e;n++){let e=(n*.618034+t*(.8+n%3*.08))%1,r=n*2.39996+t*2.2;d.sampleThread(g,e,n%2).addScaledVector(i.right,(.06+e*.15)*Math.cos(r)),g.y+=(.09+e*.17)*Math.sin(r),E(g.x,g.y,g.z,n%4==0?.105:.073,n%4==0?1:.24,r+e*4,(1-e)*.87)}}c.setDrawRange(0,S),u.visible=S>0,S&&(c.attributes.position.needsUpdate=c.attributes.petal.needsUpdate=!0,l.uniforms.pixelScale.value=((m==null?void 0:m.height)||innerHeight)*.5),f.mesh.visible=e.view===`first`,f.mesh.visible&&f.update(i,t)}return{update:D,setQuality(e){T=e},diagnostics(){return{rings:C,lastKind:w,particles:S,wake:d.mesh.visible,firstPersonSilk:f.mesh.visible}}}}function Xa(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=3185,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function i(e,n,i,a){t.save(),t.translate(e,n),t.rotate(i);let o=.69+.29*r();t.fillStyle=`rgb(`+[251,245,197].map(e=>Math.round(e*o))+`)`,t.beginPath(),t.moveTo(0,0);for(let[e,n]of[[-.99,.57],[-.59,.32],[-.53,.87],[-.23,.5],[0,1.07],[.21,.49],[.51,.9],[.59,.34],[1,.59],[1.27,.26]])t.lineTo(Math.sin(e)*n*a,-Math.cos(e)*n*a);t.closePath(),t.fill(),t.strokeStyle=`rgba(78,69,38,.55)`,t.lineWidth=.74,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-a*.91),t.stroke(),t.restore()}function a(e,n,o,s,c){let l=e+Math.sin(o)*s,u=n-Math.cos(o)*s;t.strokeStyle=c===1?`#82764f`:`#655d43`,t.lineWidth=.9+c*.4,t.beginPath(),t.moveTo(e,n),t.lineTo(l,u),t.stroke();for(let t of[-1,1]){c>1&&a(e+(l-e)*(.52+.2*r()),n+(u-n)*.64,o+t*(.49+.28*r()),s*(.52+.14*r()),c-1);for(let a=0;a<3;a++){let a=.45+.46*r();i(e+(l-e)*a,n+(u-n)*a,o+t*(.55+r()),10+r()*11)}}i(l,u,o,12+r()*9)}for(let e=0;e<7;e++)a(123+(r()-.5)*28,242-r()*14,(e-3)*.24,94+r()*53,3);let o=new B(e);return o.colorSpace=Ue,o.anisotropy=4,o}function Za(e,t,n,r){let i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=new V(0,1,0);function f(e,t,r){let i=t.clone().sub(e).normalize(),a=new V(0,0,1).cross(i).normalize(),o=i.clone().cross(a),s=c.length/3;for(let i=0;i<=1;i++)for(let s=0;s<7;s++){let l=6.283*s/7,d=r*(i?.67:1),f=(i?t:e).clone().addScaledVector(a,Math.cos(l)*d).addScaledVector(o,Math.sin(l)*d);c.push(f.x,f.y,f.z);let p=.6+.5*n();u.push(.098*p,.065*p,.044*p)}for(let e=0;e<7;e++){let t=s+e,n=s+(e+1)%7;l.push(t,n,t+7,n,n+7,t+7)}}for(let e of t){let{root:t,height:c}=e,l=e.warm,u=t.clone().add(new V(c*.055,c*.52,-c*.055)),p=u.clone().add(new V(-c*.13,c*.45,c*.06));f(t,u,c*.025),f(u,p,c*.02);let m=e.thicket?r?4:7:r?8:14;for(let t=0;t<(e.thicket?7:15);t++){let e=t*2.4+n()*.4,r=t/15,h=new V(Math.cos(e),0,Math.sin(e)),g=u.clone().lerp(p,Math.max(0,r-.15)),_=c*(.46-.24*r)*(.83+.34*n()),v=g.clone().addScaledVector(h,_*.52).addScaledVector(d,c*.095),y=v.clone().addScaledVector(h,_*.55).addScaledVector(d,c*(.08+.12*n()));f(g,v,c*(.014-.008*r)),f(v,y,c*.008);for(let e=0;e<m;e++){let e=n()*6.283,t=c*(.13+.12*n()),r=new V(Math.cos(e),.34*(n()-.5),Math.sin(e)).multiplyScalar(t),u=new V(-Math.sin(e),.3+.58*n(),Math.cos(e)).multiplyScalar(t*1.65),d=y.clone().addScaledVector(r,(n()-.5)*2.25).addScaledVector(u,(n()-.6)*1.54),f=i.length/3,p=.63+.52*n(),m=l?new I(.43+.33*n(),.048+.12*n(),.011):new I(.058+.067*n(),.141+.101*n(),.046+.042*n());for(let[e,t]of[[-1,0],[1,0],[-1,1],[1,1]]){let n=d.clone().addScaledVector(r,e).addScaledVector(u,t);i.push(n.x,n.y,n.z),a.push((e+1)*.5,t);let s=p*(t?1.18:.62);o.push(m.r*s,m.g*s,m.b*s)}s.push(f,f+1,f+3,f,f+3,f+2)}}}function m(t,n,r,i,a){let o=new p;o.setAttribute(`position`,new K(t,3)),o.setAttribute(`color`,new K(n,3)),o.setIndex(r),a&&o.setAttribute(`uv`,new K(a,2)),o.computeVertexNormals();let s=new v(o,i);s.receiveShadow=!0,s.castShadow=!0,e.add(s)}m(c,u,l,new U({vertexColors:!0,roughness:.96})),m(i,o,s,new U({vertexColors:!0,map:Xa(),side:2,alphaTest:.28,roughness:.86}),a)}function Qa(e,t,n,r){let i=[],a=[],o=[];function s(e,t,n,r,s){let c=e.clone().lerp(t,.53),l=c.clone().addScaledVector(n,r),u=c.clone().addScaledVector(n,-r);c.y+=r*.29;let d=i.length/3;for(let[n,r]of[[e,.65],[l,.87],[c,1.23],[u,.79],[t,1.01]])i.push(n.x,n.y,n.z),a.push(s.r*r,s.g*r,s.b*r);o.push(d,d+2,d+1,d,d+3,d+2,d+1,d+2,d+4,d+2,d+3,d+4)}for(let{p:e,away:i,drape:a}of t){let t=new V(-i.z,0,i.x);for(let o=0;o<(r?5:9);o++){let r=n()*6.283,o=.52+n()*.87,c=i.clone().multiplyScalar(.43+.75*n()).addScaledVector(t,Math.cos(r)).normalize(),l=new V(-c.z,0,c.x),u=n=>e.clone().addScaledVector(c,o*(.1+n*.95)).addScaledVector(t,.09*Math.sin(3*n+r)).add(new V(0,o*(a?.25*Math.sin(n*Math.PI)-1.35*n*n:.15+1.48*n-.92*n*n),0)),d=new I(.045+.04*n(),.13+.085*n(),.038+.024*n());for(let e=0;e<8;e++){let t=.05+e*.11,n=u(t+.095),r=u(t);s(r,n,l,.009,d);for(let e of[-1,1]){let i=n.clone().addScaledVector(l,e*o*(.05+.22*Math.sin(Math.PI*(.11+.85*t)))).addScaledVector(c,.065*o);i.y-=.028*o,s(r,i,c,.035*o*(1.3-t*.6),d)}}}}let c=new p;c.setAttribute(`position`,new K(i,3)),c.setAttribute(`color`,new K(a,3)),c.setIndex(o),c.computeVertexNormals();let l=new U({vertexColors:!0,side:2,roughness:.93}),u=new v(c,l);u.receiveShadow=!0,e.add(u)}function $a(e,t,{x:n,z:r,rx:i,rz:a,seed:o,tint:s,temple:c,protect:l},u){let d=t.length-1,f=t[0].length,p=Math.min(i,a),m=(Math.floor(o*104729)^7580432)>>>0,h=()=>(m=Math.imul(m,1664525)+0x3c6ef35f>>>0,m/4294967296),g=(e,t,n)=>e+(t-e)*n;function _(e,n){let r=(e/(Math.PI*2)%1+1)%1*f,i=Math.floor(r),a=r-i,o=Math.max(0,Math.min(d-1e-4,n*d)),s=Math.floor(o),c=(i+1)%f;return t[s][i].map((e,n)=>g(g(e,t[s][c][n],a),g(t[s+1][i][n],t[s+1][c][n],a),o-s))}function v(t,i,a,c,d,f,m){let v=e.mobile?7:11,y=f?[[0,-.09],[.19,.32],[.56,.7],[.89,.86],[1,-.11]]:[[0,-.15],[.16,.43],[.48,.87],[.8,.8],[.94,.84],[1,-.1]],b=(h()-.5)*(f?.045:.23),x=(h()-.5)*.41,S=.87+.17*h(),C=[];for(let f=0;f<y.length;f++){let[w,T]=y[f],E=[];for(let D=0;D<=v;D++){let O=D/v*2-1,k=t+O*c+x*(w-.5),A=Math.max(0,Math.min(1,(O+.16+.13*Math.sin(t*7))/.24)),j=g(i,a,w)+b*O+(.014*Math.sin(3.8*O+t)-.036*A)*w,M=_(k,j),ee=M[0]-n,te=M[2]-r,N=1/Math.max(.01,Math.hypot(ee,te)),P=Math.max(0,Math.min(1,(1-Math.abs(O+.1))*1.85))*(1-.24*A),F=T*d*P-1.3*(1-P),[I,ne]=l(M[0]+ee*N*F,M[1],M[2]+te*N*F),L=S*(f===y.length-1?1.16:f===1?.66:f===y.length-2?1.02:.88)*(.91+.09*Math.sin(k*5.8+o));if(E.push(e.add(I,M[1],ne,s[0]*L,s[1]*L,s[2]*L,k*p*.12,M[1]*.12)),m&&f===y.length-2&&D===Math.floor(v*.5)){let e=_(k,j+.002),[t,n]=l(e[0]+ee*N*F*.72,e[1],e[2]+te*N*F*.72);u.push({x:t,y:e[1]-.14,z:n,nx:ee*N,nz:te*N,span:Math.min(d*.6,p*c*.72),seed:Math.floor(h()*1e8)})}f&&D&&(e.tri(C[D-1],E[D],C[D]),e.tri(C[D-1],E[D-1],E[D]))}C=E}}let y=h()*Math.PI*2,b=c?7:5;for(let e=0;e<b;e++){let t=y+(e+h()*.4)*Math.PI*2/b,n=(c?.69:.58)+h()*(c?.27:.35);v(t,.2+h()*.12,n,.24+.37*h(),p*(.34+.39*h()),!1,!0),v(t+.26,n-.04,n+.015,.4+.32*h(),p*(.22+.22*h()),!0,!0)}for(let e=0;e<(c?14:9);e++){let t=y+e*2.4,n=.43+h()*.51;v(t,n-.025-h()*.034,n,.32+h()*.56,p*(.16+.18*h()),!0,e%2==0)}}var eo=Math.PI*2;function to(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=3965033,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function i(e,n,r,i,a,o,s,c){t.strokeStyle=s,t.lineWidth=c,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(a,o,r,i),t.stroke()}t.lineCap=`round`;for(let e=0;e<4;e++){t.save(),t.translate(e%2*256,Math.floor(e/2)*256),t.beginPath(),t.rect(3,3,250,250),t.clip();let n=104+r()*43,a=e%2;function o(e,t,n,o){let s=Math.sin(n),c=-Math.cos(n),l=(r()-.45)*18,u=n=>[e+s*o*n+l*n*n,t+c*o*n];i(e,t,...u(1),e+s*o*.55,t+c*o*.55,`#6a593a`,2.5);for(let e=0;e<12;e++){let t=.09+.85*((e+r()*.6)/12),[o,s]=u(t);for(let e of[-1,1])for(let c=0;c<2;c++){let c=n+e*(.33+r()*.91),l=(9+r()*17)*(1-.45*t),u=o+Math.sin(c)*l,d=s-Math.cos(c)*l,f=.77+.37*r()+t*.33,p=`rgb(`+[82+a*9,104+a*8,67+a*5].map(e=>Math.round(e*f)).join(`,`)+`)`;i(o,s,u,d,o+(u-o)*.45+e*.9,s+(d-s)*.46,p,1.02+r()*.69)}}}i(129,249,n,18,140,110,`#6b573d`,3.7);for(let e=0;e<7;e++){let t=e/7,i=129+(n-129)*t+3*Math.sin(3*t),a=236-196*t,s=63*(1-.66*t)+19;for(let e of[-1,1])o(i,a,e*(.61+.37*r()),s*(.84+.32*r()))}o(n,65,(r()-.5)*.38,43),t.restore()}let a=new B(e);return a.colorSpace=Ue,a.anisotropy=4,a}function no(e,t){let n=726178049,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i={p:[],c:[],uv:[],i:[]},a={p:[],c:[],uv:[],i:[]},o=new V(0,1,0);function s(e,n,a,s=!1){let c=n.clone().sub(e),l=c.length(),u=new V().crossVectors(Math.abs(c.y/l)>.94?new V(0,0,1):o,c).normalize(),d=c.clone().cross(u).normalize(),f=s?4:t?6:9,p=s?2:5,m=i.p.length/3,h=a*(.42+.45*r()),g=Array.from({length:f},()=>.82+.34*r());for(let t=0;t<p;t++){let o=t/(p-1),c=e.clone().lerp(n,o).addScaledVector(u,h*Math.sin(o*Math.PI)),_=a*(1-o*(s?.82:.59));for(let e=0;e<f;e++){let n=e*eo/f+.19*o,s=g[e],p=c.clone().addScaledVector(u,Math.cos(n)*_*s).addScaledVector(d,Math.sin(n)*_*s);i.p.push(p.x,p.y,p.z),i.uv.push(e/f,o*l/Math.max(.06,a*4.5));let h=(.59+.24*Math.cos(n)+.35*s)*(.83+.32*r());if(i.c.push(.118*h,.093*h,.06*h),t){let n=m+(t-1)*f+e,r=m+(t-1)*f+(e+1)%f;i.i.push(n,r,r+f,n,r+f,n+f)}}}}function c(e,n,i,c){let l=n.clone().sub(e).normalize(),u=new V().crossVectors(l,o).normalize(),d=t?2:4;for(let t=0;t<d;t++){let f=.11+.7*t/d,p=t%2?-1:1,m=e.clone().lerp(n,f),h=l.clone().multiplyScalar(i*(1.21-.36*f)).addScaledVector(u,p*i*(.68+.38*r()));h.y+=i*(.27+.44*r());let g=m.clone().add(h);s(m,g,i*.037,!0);let _=h.normalize(),v=new V().crossVectors(_,o).normalize();for(let e=0;e<2;e++){let t=(e+.22)/2,n=e%2?1:-1,s=m.clone().lerp(g,t),l=i*(1.18+.38*r()),u=i*(.31+.13*r()),d=_.clone().addScaledVector(v,n*(.57+.5*r())).normalize().multiplyScalar(l);d.y+=i*(.02+.58*r());let f=new V().crossVectors(d,o).normalize().multiplyScalar(u);f.y+=u*(r()-.5)*1.64;let p=Math.floor(r()*4),h=a.p.length/3,y=(.51+.37*r()+.14*t)*c;for(let e of[0,.51,1])for(let t of[-1,1]){let n=s.clone().addScaledVector(d,e).addScaledVector(f,t);n.y+=.15*l*Math.sin(Math.PI*e),a.p.push(n.x,n.y,n.z);let r=y*(.65+.56*e);a.c.push(r*.86,r,r*.83),a.uv.push((p%2+(t>0?.992:.008))*.5,(Math.floor(p/2)+.008+.984*e)*.5)}a.i.push(h,h+2,h+3,h,h+3,h+1,h+2,h+4,h+5,h+2,h+5,h+3)}}}function l(){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#d2c4a9`,n.fillRect(0,0,128,128);for(let e=0;e<940;e++){let e=r()*128,t=r()*128,i=2+r()*17;n.strokeStyle=r()>.45?`rgba(83,72,59,.58)`:`rgba(248,242,220,.61)`,n.lineWidth=.62+r()*1.44,n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(e+1.6,t+.55*i,e+(r()-.5)*3,t+i),n.stroke()}let o=new B(t);o.wrapS=o.wrapT=j,o.colorSpace=Ue;let s=new U({map:o,bumpMap:o,bumpScale:.025,vertexColors:!0,roughness:.91,side:2}),c=new U({map:to(),vertexColors:!0,side:2,alphaTest:.34,roughness:.92});c.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight+=diffuseColor.rgb*vec3(.38,.48,.32);
#include <opaque_fragment>`)};for(let[t,n,r]of[[i,s,`Roof garden bark`],[a,c,`Roof garden needle sprays`]]){let a=new p;a.setAttribute(`position`,new K(t.p,3)),a.setAttribute(`color`,new K(t.c,3)),t.uv&&a.setAttribute(`uv`,new K(t.uv,2)),a.setIndex(t.i),a.computeVertexNormals();let o=new v(a,n);o.name=r,o.receiveShadow=!0,o.castShadow=t===i,e.add(o)}}return{stem:s,fan:c,flush:l}}var ro=2*Math.PI,io=new V(0,1,0),ao=[.25,.175,.114],oo=[.19,.15,.105],so=[.19,.31,.215],co=[.28,.38,.27],lo=[.4,.34,.19];function uo(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+0x3c6ef35f>>>0,t/4294967296)}function fo(e,t,n,r,i,a){return e.add(t.x,t.y,t.z,n[0]*r,n[1]*r,n[2]*r,i,a)}function po(e,t,n,r,i){let a=[];for(let o=0;o<t.length;o++){let s=t[Math.min(o+1,t.length-1)].clone().sub(t[Math.max(0,o-1)]).normalize(),c=(Math.abs(s.y)>.94?new V(0,0,1):io).clone().cross(s).normalize(),l=s.clone().cross(c),u=[];for(let a=0;a<i;a++){let s=ro*a/i,d=t[o].clone().addScaledVector(c,Math.cos(s)*n[o]).addScaledVector(l,Math.sin(s)*n[o]);u.push(fo(e,d,r,.9+.16*Math.cos(s),a/i,o*.5))}if(o)for(let t=0;t<i;t++){let n=(t+1)%i;e.tri(a[t],a[n],u[n]),e.tri(a[t],u[n],u[t])}a=u}}function mo(e,t,n,r,i,a,o,s,c){let l=new V(Math.cos(n),0,Math.sin(n)),u=new V(-l.z,0,l.x),d=(e,n,o)=>t.clone().addScaledVector(l,e*r).addScaledVector(io,n*a).addScaledVector(u,o*i),f=e.leaves,p=s()*.19;for(let e=0;e<(c?6:10);e++){let t=e%2?-1:1,n=-.86+1.44*((e+s()*.6)/(c?6:10)),o=d(n+.53,.38+p+s()*.41,t*(.69+.36*s())),m=d(n-.21,.13,t*.23),h=u.clone().multiplyScalar(i*.48).addScaledVector(l,-r*t*.14).addScaledVector(io,a*t*.18),g=[m,o].flatMap((e,t)=>[-1,1].map((n,r)=>{let i=e.clone().addScaledVector(h,n);return f.add(i.x,i.y,i.z,.89,1,.88,r,t)}));f.tri(g[0],g[1],g[3]),f.tri(g[0],g[3],g[2])}}function ho(e,t,n,r,i,a,o,s){let c=a()<.5?-1:1,l=(e,a,o)=>t.clone().addScaledVector(n,e*i).addScaledVector(io,a*i).addScaledVector(r,o*c*i),u=.24+a()*.2,d=l(-.065,-.12,-.035),f=l(.095,.26,.045),p=l(u,.61,-.08),m=l(u-.04,.98,.14),h=o||s?3:5;po(e,[d,f,p,m],[.07*i,.058*i,.043*i,.015*i],ao,h);let g=s?2:3,_=a()<.27?co:so;for(let t=0;t<g;t++){let s=t%2?-1:1,l=t===0?f.clone().lerp(p,.32):p.clone().lerp(m,.07+.45*(t-1)),u=(.56-.09*t)*(.86+.25*a()),d=r.clone().multiplyScalar(s*c*u*i).addScaledVector(n,(.13+a()*.19)*i),h=l.clone().addScaledVector(d,.61).addScaledVector(io,-.045*i),g=l.clone().add(d).addScaledVector(io,(.1+.028*t)*i);po(e,[l,h,g],[.035*i,.024*i,.012*i],oo,3),mo(e,g,Math.atan2(d.z,d.x),i*(.32-.035*t),i*(.2-.019*t),.064*i,_,a,o)}mo(e,m,Math.atan2(r.z*c,r.x*c)+(a()-.5)*.68,.28*i,.2*i,.081*i,_,a,o)}function go(e,t,n=e.mobile){for(let r of t){let t=uo(r.seed),i=new V(r.x,r.y,r.z),a=new V(r.nx,0,r.nz).normalize(),o=new V(-a.z,0,a.x),s=Math.max(.35,r.span),c=Math.min(6.6,2.6+s*.69)*(.85+t()*.29),l=t()<.6&&s>2.5,u=(t()<.5?-1:1)*Math.min(s*.74,c*.94);ho(e,i,a,o,c,t,n,!1),l&&ho(e,i.clone().addScaledVector(o,u).addScaledVector(a,-.18),a,o,c*(.43+.19*t()),t,n,!0);let d=t()<.24,f=Math.atan2(o.z,o.x),p=u>0?-1:1;for(let r=0;r<(n?2:3);r++){let c=Math.min(1.15,s*.27)*(.78+.42*t()),l=i.clone().addScaledVector(o,p*s*(.17+.21*r)).addScaledVector(a,.13*c);l.y+=c*.16,mo(e,l,f+(t()-.5)*.9,c,c*.67,c*.46,d&&r===1?lo:co,t,n)}}}function _o(e,t,n,r,i=!1){let a=n,o,s;function c(n){if(o){var c;(c=s.cancelBuild)==null||c.call(s);let t=new Set,n=new Set,r=new Set;o.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&n.add(e.material)});for(let e of n){for(let t of Object.values(e))t!=null&&t.isTexture&&r.add(t);e.dispose()}for(let e of t)e.dispose();for(let t of r)t!==e.userData.rockScan&&t.dispose();e.remove(o)}o=new Mt,o.userData.rockScan=e.userData.rockScan,e.add(o),a=n,s=r(o,t,a,i)}return c(a),{update(...e){s.update(...e)},setQuality(e){e!==a&&c(e)},get textureSize(){return s.textureSize},get mistCount(){return s.mistCount},get lanterns(){return s.lanterns},get lanternFlame(){return s.lanternFlame},get waterfallSources(){return s.waterfallSources}}}function vo(e,t){let n=Math.imul(e,0x4c957f2d)^Math.imul(t,747796405);return n=Math.imul(n^n>>>14,0x6c8e9cf5),((n^n>>>13)>>>0)/4294967296}function yo(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e=>(e%n+n)%n,o=e-r,s=t-i,c=o*o*(3-2*o),l=s*s*(3-2*s),u=vo(a(r),a(i)),d=vo(a(r+1),a(i)),f=vo(a(r),a(i+1)),p=vo(a(r+1),a(i+1));return(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l}function bo(e,t,n){let r=new a(e,n,n);return t&&(r.colorSpace=Ue),r.wrapS=r.wrapT=j,r.generateMipmaps=!0,r.magFilter=Jt,r.minFilter=ge,r.anisotropy=8,r.needsUpdate=!0,r}function xo(e){let t=new Uint8Array(e*e*4),n=new Uint8Array(t.length),r=new Uint8Array(t.length),i=new Float32Array(e*e);for(let r=0;r<e;r++)for(let a=0;a<e;a++){let o=a/e,s=r/e,c=r*e+a,l=c*4,u=yo(o*147,s*147,147),d=yo(o*47+11,s*47,47),f=yo(o*3,s*3,3)*.074+yo(o*9,s*9,9)*.015,p=yo(o*5+f*9+5,s*5-f*5,5)+.17*yo(o*14,s*14,14),m=yo(o*5+f*12,s*5+f*9,5)+.18*yo(o*21,s*21,21),h=Math.abs(m-.58),g=(1-L.smoothstep(h,.002,.025))*L.smoothstep(yo(o*4+13,s*4,4),.48,.74),_=(1-L.smoothstep(Math.abs(p-.56),.006,.029))*L.smoothstep(yo(o*12,s*12,12),.35,.7),v=yo(o*8+9,s*8,8),y=L.smoothstep(d*.55+u*.45,.64,.84),b=.14*(p-.5)+.29*v,x=.44*_+.36*g+.2*(1-v),S=88+b*33+u*29+d*23+y*29-g*12-_*8;t.set([S*.91,S*.98+2,S+6,255],l);let C=Math.round(164+32*u-x*109);n.set([C,C,C,255],l),i[c]=.26*v+.12*d+.047*u-.08*g-.07*_+b*.26}let a=(t,n)=>i[(n+e)%e*e+(t+e)%e];for(let t=0;t<e;t++)for(let n=0;n<e;n++){let i=(a(n-1,t)-a(n+1,t))*5.9,o=(a(n,t-1)-a(n,t+1))*5.9,s=1/Math.hypot(i,o,1);r.set([(i*s*.5+.5)*255,(o*s*.5+.5)*255,(s*.5+.5)*255,255],(t*e+n)*4)}return{map:bo(t,!0,e),normalMap:bo(r,!1,e),roughnessMap:bo(n,!1,e)}}function So(e,t,n){let r=xo(n===`mobile`?96:384);function i(n){let i=new U({...r,roughness:n?.54:.92,metalness:n?.075:.014,vertexColors:!0,side:2});return i.customProgramCacheKey=()=>n?`ravine-granite-v2`:`granite-v2`,i.onBeforeCompile=n=>{n.uniforms.landscapeFog=e,n.uniforms.landscapeNight=t,n.vertexShader=`precision highp float;
varying vec3 geoP;varying vec3 geoN;
`+n.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
geoP=(modelMatrix*vec4(transformed,1.)).xyz;geoN=normalize(mat3(modelMatrix)*normal);`),n.fragmentShader=`precision highp float;
uniform vec3 landscapeFog;uniform float landscapeNight;varying vec3 geoP;varying vec3 geoN;
      float lh(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      float lnoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(lh(i),lh(i+vec3(1,0,0)),f.x),mix(lh(i+vec3(0,1,0)),lh(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(lh(i+vec3(0,0,1)),lh(i+vec3(1,0,1)),f.x),mix(lh(i+vec3(0,1,1)),lh(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace(`#include <map_fragment>`,`
        vec3 stoneN=normalize(geoN); vec3 w=pow(abs(stoneN),vec3(4.));w/=max(.001,w.x+w.y+w.z);
        vec3 s=sign(stoneN);
        // Offsetting each face projection by the same tilted, metre-scale
        // bedding field preserves grain size from a wall onto its crown.
        vec3 q=geoP*.145;
        q.y+=geoP.x*.012+geoP.z*.018;
        vec2 ux=vec2(q.z*s.x,q.y),uy=vec2(q.x*s.y,q.z),uz=vec2(q.x*-s.z,q.y);
        vec3 pigment=texture2D(map,ux).rgb*w.x+texture2D(map,uy).rgb*w.y+texture2D(map,uz).rgb*w.z;
        float macro=texture2D(map,geoP.xz*.011+geoP.yy*.006).g;
        vec3 bigFace=texture2D(map,ux*.27+vec2(.17,.43),2.4).rgb*w.x
          +texture2D(map,uy*.27+vec2(.31,.68),2.4).rgb*w.y
          +texture2D(map,uz*.27+vec2(.63,.21),2.4).rgb*w.z;
        float bigLuma=dot(bigFace,vec3(.22,.67,.11));
        pigment*=clamp(.44+1.9*bigLuma,.47,1.57);
        float boulder=lnoise(geoP*vec3(.11,.047,.10));
        float drainage=lnoise(geoP*vec3(.24,.085,.23)+boulder*.76);
        float beds=lnoise(vec3(geoP.x*.039,geoP.y*.24+boulder*.6,geoP.z*.047));
        float fissure=smoothstep(.62,.82,drainage)*(.33+.67*boulder);
        float growth=smoothstep(.50,.74,drainage*.57+boulder*.34+max(0.,stoneN.y)*.38);
        float streak=mix(.53,1.34,.49*boulder+.29*drainage+.22*beds)+.20*beds;
        vec3 limestone=mix(vec3(.83,.88,1.01),vec3(1.20,1.07,.83),smoothstep(.26,.72,boulder*.62+beds*.38));
        diffuseColor.rgb*=pigment*(1.00+.72*macro)*streak*limestone*mix(vec3(1.),vec3(.54,.69,.41),growth*.70)*(1.-fissure*.52);
        float chips=lnoise(geoP*1.37+beds*.51);
        float block=lnoise(geoP*.46+chips*.23);
        float lichen=smoothstep(.57,.77,block*.53+chips*.33+max(0.,stoneN.y)*.26);
        diffuseColor.rgb*=.68+.65*block+.21*chips;
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.61,.80,.41),lichen*.72);
        // Intersect two lithologies, each with a different dip. Narrow seams
        // terminate at a shear zone and the second vein forks at its far edge.
        float shear=lnoise(geoP*.048+vec3(13.7,27.1,9.3));
        vec3 displaced=geoP+vec3(4.7,-3.1,8.8)*smoothstep(.46,.53,shear);
        vec3 strata=vec3(dot(displaced,vec3(.056,.102,-.081)),dot(displaced,vec3(-.041,.044,.053)),dot(displaced,vec3(.070,-.015,.033)));
        float quartz=lnoise(strata)+.12*lnoise(displaced*.23);
        float crossVein=lnoise(displaced*vec3(.13,.083,.12)+vec3(7,15,4));
        float localBreak=smoothstep(.46,.69,boulder+.18*(block-.5))*(1.-smoothstep(.43,.56,shear));
        float crack=(1.-smoothstep(.010,.039,abs(crossVein-.49)))*localBreak;
        float mineral=smoothstep(.44,.76,beds)*smoothstep(.32,.74,boulder);
        float branch=abs(quartz-.54)+.24*max(0.,.49-crossVein);
        float split=abs(quartz-(.53+.22*(crossVein-.5)))+.5*max(0.,.51-crossVein);
        float fracture=min(branch,split);
        float shadowLip=(1.-smoothstep(.004,.030,fracture))*smoothstep(.44,.70,drainage+.10*chips);
        diffuseColor.rgb*=mix(vec3(.79,.86,.91),vec3(1.30,1.20,1.01),mineral);
        float exposedShelf=(1.-smoothstep(.021,.060,fracture))*localBreak;
        diffuseColor.rgb*=1.-shadowLip*(.30+.43*beds);
        diffuseColor.rgb+=vec3(.041,.032,.019)*exposedShelf*(.14+.86*mineral);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.45,.57,.52),crack*.84);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.79,.52),growth*.49);
        diffuseColor.rgb+=vec3(.07,.061,.042)*smoothstep(.64,.84,beds)*(.19+.81*boulder);
        // Dissolution leaves pale ribs separated by long wet runnels. Beds
        // interrupt the runnels at different heights across a cliff face.
        float cliff=1.-smoothstep(.34,.81,abs(stoneN.y));
        float flute=lnoise(geoP*vec3(.15,.016,.14)+vec3(.35*boulder,.14*shear,.28*beds));
        float groove=1.-smoothstep(.018,.11,abs(flute-.47));
        float waterline=cliff*groove*smoothstep(.24,.66,shear+.31*drainage);
        float brokenBed=1.-smoothstep(.02,.069,abs(beds-.53));
        float undercut=brokenBed*cliff*smoothstep(.44,.75,block+.12*shear);
        float shoulder=cliff*smoothstep(.54,.75,flute)*(.39+.61*mineral);
        diffuseColor.rgb*=1.-.55*waterline-.25*undercut;
        diffuseColor.rgb+=vec3(.11,.112,.099)*shoulder;
        // Large-scale colour varies independently of the normals' grain.
        // Near the gallery, differentiating photographic pigment at full
        // frequency made lit rock shimmer from one texel to the next.
        float reliefM=bigLuma*.15+.24*block+.055*chips-.13*shadowLip-.050*crack-.36*waterline-.18*undercut;
        vec3 wpDx=dFdx(geoP),wpDy=dFdy(geoP),planeN=normalize(cross(wpDx,wpDy));
        vec3 basisX=cross(wpDy,planeN),basisY=cross(planeN,wpDx);
        vec3 macroSlope=(basisX*dFdx(reliefM)+basisY*dFdy(reliefM))/max(.000001,abs(dot(wpDx,basisX)));
      
      `),n.fragmentShader=n.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
        float voxelR=texture2D(roughnessMap,ux).g*w.x+texture2D(roughnessMap,uy).g*w.y+texture2D(roughnessMap,uz).g*w.z;
        float roughnessFactor=clamp(roughness*(.46+.79*voxelR),.15,1.);
      `).replace(`#include <normal_fragment_maps>`,`
        vec2 hx=texture2D(normalMap,ux).xy*2.-1.,hy=texture2D(normalMap,uy).xy*2.-1.,hz=texture2D(normalMap,uz).xy*2.-1.;
        vec3 slopes=vec3(hz.x*-s.z*w.z+hy.x*s.y*w.y,hx.y*w.x+hz.y*w.z,hx.x*s.x*w.x+hy.y*w.y);
        normal=normalize(normal+mat3(viewMatrix)*(slopes*.70-clamp(macroSlope,vec3(-.77),vec3(.77)))*faceDirection);
      `),n.fragmentShader=n.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec3 eyeDir=normalize(cameraPosition-geoP);
        vec3 keyDir=normalize(mix(vec3(.41,.31,.88),vec3(-.19,.405,.95),landscapeNight));
        float grazing=pow(max(0.,1.-abs(dot(stoneN,eyeDir))),2.7);
        float rim=grazing*smoothstep(-.28,.70,dot(stoneN,keyDir))*(.50+.50*beds);
        outgoingLight+=mix(vec3(.13,.095,.052),vec3(.07,.093,.14),landscapeNight)*rim;
        #include <opaque_fragment>
      `),n.fragmentShader=n.fragmentShader.replace(`#include <fog_fragment>`,`
        #include <fog_fragment>
        float meters=length(vViewPosition);float cloudY=-8.+3.*sin(geoP.x*.061)+4.*sin(geoP.z*.043);
        float valley=exp(-max(0.,geoP.y-cloudY)*.038);
        float density=1.-exp(-meters*.0011*valley);
        vec3 dusk=mix(landscapeFog*.83,landscapeFog*1.2,clamp(geoP.y*.008+.37,0.,1.));
        float baseMix=(1.-smoothstep(-35.,-9.,geoP.y))*(1.-exp(-meters*.039));
        gl_FragColor.rgb=mix(gl_FragColor.rgb,dusk,(density*.48+baseMix*.35)*mix(.85,.77,landscapeNight));
      `)},i}return{dry:i(!1),wet:i(!0)}}function Co(e,t,n,r,i){let a=[],o=[],s=[];for(let[e,t,c]of n){if(Math.hypot(e-174,t+51)>360||e<122&&t>-145&&t<86)continue;let n=r?1:2;for(let l=0;l<n;l++){let n=-11+i()*21+l*(12+i()*10),u=1.8+1.7*i(),d=i()*Math.PI*2,f=i()*59,p=c*(1.25+.23*i()),m=5+i()*7,h=r?10:16,g;for(let r=0;r<=h;r++){let i=r/h,l=d+u*i,_=p*(1+.12*Math.sin(i*7+f))+.41*c*i*i,v=e+_*Math.cos(l),y=t+_*Math.sin(l),b=n+m*(.42*Math.sin(l*2+f)+.7*(i-.5)),x=m*(.65+.35*Math.cos(4*i+f)),S=a.length/3;a.push(v,b-x,y,v,b+x,y),o.push(i,-1,f,i,1,f),r&&s.push(g,S,g+1,g+1,S,S+1),g=S}}}let c=new p;c.setAttribute(`position`,new K(a,3)),c.setAttribute(`bankCoord`,new K(o,3)),c.setIndex(s);let l=new jt({uniforms:t,side:2,transparent:!0,depthWrite:!1,vertexShader:`precision highp float; attribute vec3 bankCoord;
      varying vec3 vBank; void main(){vBank=bankCoord; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float; varying vec3 vBank; uniform float tm,night;
      float hash(vec2 v){vec3 p=fract(vec3(v.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
      void main(){
        float u=vBank.x,v=vBank.y,seed=vBank.z;
        vec2 q=vec2(u*5.5-tm*.026+seed,v*1.28+seed*.42);
        float broad=noise(q),fold=noise(q*2.46+1.8*broad),wisp=noise(q*6.3+fold);
        float vapor=.57*broad+.32*fold+.11*wisp;
        float edge=1.-smoothstep(.23,.99,abs(v+.27*(broad-.5)));
        float ends=smoothstep(0.,.21,u)*(1.-smoothstep(.73,1.,u));
        float opacity=edge*ends*smoothstep(.28,.74,vapor)*.53;
        vec3 daylight=mix(vec3(.44,.54,.55),vec3(1.36,1.21,.96),.45*v+.48+.24*fold);
        gl_FragColor=vec4(mix(daylight,vec3(.21,.31,.44),night),opacity);
      }`}),u=new v(c,l);u.renderOrder=1,e.add(u)}function wo(e,t,n,r){let i=[],a=[],o=[],s=[],c=[],l=[],u=[];function d(e,t,n,d){let f=i.length/3,p=r()*40;for(let[r,u]of[[-1,0],[1,0],[-1,1],[1,1]])i.push(r,u,0),a.push(e.x,e.y,e.z),o.push(t.x,t.y,t.z),s.push(n),c.push(p),l.push(d);u.push(f,f+1,f+2,f+1,f+3,f+2)}for(let e=0;e<15;e++){let t=n(.218+e/15*.218),i=t.p.clone().addScaledVector(t.right,(e%2?.8:-.7)*(2+r()*2.5));i.y-=6+r()*4,d(i.clone().add(new V(10+r()*4,29+r()*14,3+r()*4)),i,2.1+r()*3.3,.065+r()*.043)}for(let e=0;e<14;e++){let e=n(.544+r()*.19),t=e.p.clone().addScaledVector(e.right,(r()-.5)*195);t.y=-13+r()*18,d(t.clone().add(new V(31+r()*12,74+r()*39,55+r()*26)),t,7.4+r()*8.1,.041+r()*.018)}let f=new p;f.setIndex(u);for(let[e,t,n]of[[`position`,i,3],[`head`,a,3],[`tail`,o,3],[`width`,s,1],[`phase`,c,1],[`energy`,l,1]])f.setAttribute(e,new K(t,n));let m=new jt({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:t,vertexShader:`precision highp float;
attribute vec3 head,tail;attribute float width,phase,energy;varying vec2 v;varying float seed,power,away;
    void main(){v=position.xy;seed=phase;power=energy;
      vec3 axis=normalize(tail-head),p=mix(head,tail,position.y);
      away=smoothstep(.5,7.,length(cameraPosition-p));vec3 across=normalize(cross(axis,normalize(cameraPosition-p)));
      p+=across*position.x*width*(.17+.83*position.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`precision highp float;
varying vec2 v;varying float seed,power,away;uniform float tm,night;
    void main(){float core=exp(-v.x*v.x*4.8)*smoothstep(0.,.14,v.y)*(1.-smoothstep(.65,1.,v.y));
      float dust=.70+.11*sin(v.x*11.+seed+v.y*2.1+tm*.13)+.095*sin(v.x*18.+seed*3.4-v.y*3.6+tm*.082);
      gl_FragColor=vec4(mix(vec3(1.38,.97,.49),vec3(.36,.54,.92),night),core*dust*power*away*mix(1.,.14,night));}`}),h=new v(f,m);h.frustumCulled=!1,h.renderOrder=4,e.add(h)}var To=`
precision highp float;
float h2(vec2 p){ vec3 h=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787)); h+=dot(h,h.yzx+19.19); return fract((h.x+h.y)*h.z); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y); }
float fb(vec2 p){ return n2(p)*.55+n2(p*2.08+13.1)*.27+n2(p*4.21-8.7)*.13+n2(p*8.36+6.4)*.05; }
`,Eo=`
precision highp float;
varying vec3 vDir;
void main(){vDir=position;vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=clip.xyww;}
`,Do=To+`
uniform float night; varying vec3 vDir;
float stars(vec2 p,float threshold){vec2 cell=floor(p);vec2 loc=.14+.72*vec2(h2(cell+6.1),h2(cell+17.1));
 float d=length(fract(p)-loc); float r=.08+.11*h2(cell-8.2); return step(threshold,h2(cell+32.9))*(1.-smoothstep(.003,r,d));}
void main(){
 vec3 d=normalize(vDir); float y=d.y; vec3 lum=normalize(mix(vec3(.41,.31,.88),vec3(-.19,.405,.95),night));
 float sun=dot(d,lum); float disk=length(d-lum);
 vec3 sky=mix(vec3(1.08,.61,.29),vec3(.13,.39,.54),smoothstep(-.07,.43,y));
 sky=mix(sky,vec3(.038,.16,.29),smoothstep(.4,1.,y));
 sky+=vec3(1.25,.55,.12)*exp(-disk*4.)+vec3(1.95,1.22,.54)*exp(-disk*26.);
 vec2 cir=d.xz/max(.095,y+.14)*vec2(2.5,5.0);
 float vapor=fb(cir+fb(cir*.56)*2.); float streak=smoothstep(.53,.76,vapor)*smoothstep(-.02,.15,y);
 sky=mix(sky,vec3(1.26,1.08,.81),streak*.40);
 float glowColumn=exp(-pow((d.x-lum.x)*3.6,2.))*exp(-abs(y-lum.y)*3.);
 sky+=vec3(.41,.17,.027)*glowColumn;
 sky=mix(sky,vec3(.99,.69,.45),vapor*.09);
 sky+=vec3(4.2,3.3,2.)*(1.-smoothstep(.024,.027,disk));
 if(night<.5){gl_FragColor=vec4(sky,1.);return;}
 vec2 uv=vec2(atan(d.z,d.x),asin(clamp(y,-1.,1.)));
 vec3 dark=mix(vec3(.050,.075,.152),vec3(.006,.006,.036),smoothstep(-.10,.51,y));
 float gal=abs(dot(d,normalize(vec3(.57,.62,-.36))));
 float dust=fb(uv*9.+fb(uv*5.)*2.);float milky=exp(-gal*gal*52.)*smoothstep(-.08,.28,y);
 float vein=fb(uv*24.+vec2(dust*5.7,0.));
 float knots=smoothstep(.35,.78,dust+.20*vein);
 vec3 nebula=mix(vec3(.126,.089,.28),vec3(.28,.32,.40),knots);
 dark+=nebula*milky*(.11+.98*knots)*(.61+.55*vein);
 dark*=1.-.40*milky*smoothstep(.57,.73,fb(uv*14.+dust));
 dark+=vec3(.75,.74,1.)*stars(uv*365.+27.,.65)*milky*(.35+dust*.9);
 dark+=vec3(.85,.46,.25)*stars(uv*135.-53.,.94)*milky;
 dark+=(stars(uv*92.,.79)*1.5+stars(uv*192.+11.,.86)*.7)*smoothstep(-.1,.15,y)*vec3(1.,1.04,1.14);
 float moon=1.-smoothstep(.074,.0765,disk);
 vec3 east=normalize(cross(lum,vec3(0.,1.,0.)));
 vec2 disc=vec2(dot(d,east),dot(d,cross(east,lum)))/.075;
 float relief=sqrt(max(0.,1.-dot(disc,disc)));
 float basins=smoothstep(.38,.70,fb(disc*2.8+vec2(relief,2.1)));
 float mineral=.07*fb(disc*36.)+.07*n2(disc*84.);
 float moonstone=(.79+.27*relief-.38*basins+mineral)*(.91+.12*disc.x);
 dark+=vec3(.075,.13,.27)*exp(-disk*13.)+moon*vec3(.91,1.08,1.36)*moonstone;
 gl_FragColor=vec4(mix(sky,dark,night),1.);}
`,Oo=To+`
uniform float tm; varying vec3 worldP; varying float puff;
float surface(vec2 q){q+=vec2(tm*.24,tm*-.13);return fb(q*.015+1.9*fb(q*.019))+.28*n2(q*.031)+.11*n2(q*.080);}
void main(){vec4 w=modelMatrix*vec4(position,1.); puff=surface(w.xz);
 w.y+=puff*30.;worldP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
`,ko=To+`
uniform float night; uniform float tm,orbitalExposure; varying vec3 worldP; varying float puff;
void main(){vec2 q=worldP.xz+vec2(tm*.22,0.);
 float d=fb(q*.044+fb(q*.017)*2.1);
 float edge=n2(q*.16+2.4*d);
 float detail=.48*d+.15*edge+.04*n2(q*.31);
 vec3 normal=normalize(cross(dFdx(worldP),dFdy(worldP)));if(normal.y<0.)normal=-normal;
 float lighting=dot(normal,normalize(vec3(.28,.69,.92)));
 float light=smoothstep(.15,1.02,lighting*.45+puff*.47+detail*.39+(edge-.5)*.13);
 float hollow=smoothstep(.36,.66,puff);
 vec3 base=mix(vec3(.15,.245,.32),vec3(1.08,.84,.62),light);
 base=mix(base,vec3(1.16,1.06,.85),hollow*light*.64);
 vec3 nite=mix(vec3(.019,.035,.084),vec3(.24,.31,.47),light*.82);
 vec3 c=mix(base,nite,night);
 float haze=smoothstep(200.,1550.,distance(cameraPosition,worldP));
 c=mix(c,mix(vec3(.83,.69,.51),vec3(.047,.078,.135),night),haze*.78);
 float altitudeFade=1.-smoothstep(.035,.59,orbitalExposure);
 float margin=1.-smoothstep(800.,1390.,length(worldP.xz-vec2(25.,-20.))+(d-.5)*80.);
 gl_FragColor=vec4(c,margin*altitudeFade);}
`,Ao=`
precision highp float;
varying vec2 pUV; uniform float tm;void main(){pUV=uv;vec3 p=position;
 p.x+=sin(uv.y*49.+uv.x*7.-tm*3.)*.10;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}
`,jo=To+`
varying vec2 pUV; uniform float tm,night,fallSeed;
void main(){
 vec2 q=pUV;
 float descent=1.-q.y;
 float time=tm*.76+fallSeed;
 float warp=(.011+.044*descent)*sin(q.y*8.+fallSeed)
   +.034*(n2(vec2(q.y*8.+fallSeed,time*.41))-.5);
 float x=q.x+warp;
 float acceleration=sqrt(.025+descent);
 float streamClock=acceleration*2.-time;
 float strand=fb(vec2(98.*x+fallSeed,streamClock*4.2));
 float jets=fb(vec2(x*14.+fallSeed,q.y*1.7+time*.24));
 float spray=fb(vec2(x*25.+fallSeed,streamClock*14.));
 float drop=fb(vec2(x*71.+fallSeed,streamClock*34.));
 float shoulder=.013+.043*n2(vec2(q.y*9.+fallSeed,time*.57));
 float edge=smoothstep(shoulder,shoulder+.062,min(x,1.-x));
 float fingers=smoothstep(.23,.71,jets+.19*(strand-.5));
 float aeration=smoothstep(.38,.72,.41*strand+.45*spray+.14*drop);
 // A green glass sheet pours off the lip and entrains air on descent.
 // Small openings form between the accelerated jets only near the impact.
 float broken=smoothstep(.30,.52,.65*spray+.35*jets);
 float opacity=edge*mix(.85,.37+.59*fingers,.34+.66*descent)
             *mix(1.,broken,descent*.75)*smoothstep(.0,.065,q.y);
 float rib=.5+.5*sin(x*131.+jets*8.+strand*3.);
 float silk=smoothstep(.67,.90,strand*.55+rib*.45);
 float foam=smoothstep(.25,.92,.12+.33*descent+.42*aeration+.42*silk);
 vec3 cold=mix(vec3(.068,.22,.23),vec3(.032,.105,.16),night);
 vec3 white=mix(vec3(.89,1.06,1.02),vec3(.52,.75,.99),night);
 vec3 c=mix(cold,white,foam);
 c+=mix(vec3(.38,.41,.36),vec3(.22,.34,.47),night)*silk*(.32+.68*descent);
 if(opacity<.012)discard;
 gl_FragColor=vec4(c,min(.97,opacity));
}
`,Mo=`
precision highp float;
attribute float phase; attribute float radius; uniform float tm; uniform float resolutionY;
varying float turn;void main(){turn=phase;
 float life=fract(tm*.13+phase*.716);
 vec3 p=position+vec3(sin(tm*.32+phase+life*3.)*(.6+life*2.6),life*6.2,sin(phase+tm*.40+life)*1.9);
 turn=phase+tm*.12;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(radius*resolutionY/max(.1,-mv.z),1.,115.);}
`,No=To+`
uniform float night;varying float turn;
void main(){vec2 q=gl_PointCoord*2.-1.;float n=n2(q*2.8+turn);
 float filaments=fb(q*4.+turn*.7);
 float a=(1.-smoothstep(.02,1.,dot(q*vec2(.83,1.30),q)+n*.23))*(.016+.066*filaments)*smoothstep(.16,.64,filaments);
 gl_FragColor=vec4(mix(vec3(.72,.86,.89),vec3(.26,.38,.55),night),a);}
`,Po=`
precision highp float;
varying vec2 vUv;varying vec3 w;void main(){vUv=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,Fo=To+`
uniform float tm,night; uniform vec2 impactA,impactB;uniform vec3 spanCenter,spanRight,spanForward;
varying vec2 vUv;varying vec3 w;
void main(){
 vec2 p=w.xz;
 vec2 tangent=normalize(spanForward.xz),across=normalize(spanRight.xz);
 vec2 st=vec2(dot(p,across),dot(p,tangent));
 float current=fb(st*vec2(.10,.048)+vec2(2.,-tm*.18));
 float r1=n2(st*vec2(.72,.29)+vec2(4.8,-tm*.47)+current);
 float r2=n2(st*vec2(1.21,.57)+vec2(-1.,-tm*.69)-r1*.58);
 float fold=fb(st*vec2(.048,.089)+vec2(.9,-tm*.12));
 float crest=st.y*1.33+st.x*.63-tm*2.15+7.2*current+4.8*fold+1.73*r1;
 float cap=st.y*3.8-st.x*.94-tm*3.43+7.8*r2+4.7*fold;
 float wind=.69*sin(crest)+.31*sin(cap);
 // Short wind patches steepen and fade along the bend. Recover the gradient
 // of the disturbed surface in flow coordinates, independent of view angle.
 float windPatch=smoothstep(.28,.72,fold);
 float surface=.075*r1+.052*r2+.026*sin(crest)*windPatch+
               .016*sin(cap)*(.21+.79*(1.-windPatch))+.018*sin(crest*.58-cap*.31+fold*6.);
 vec2 dx=dFdx(st),dy=dFdy(st);
 float determinant=dx.x*dy.y-dx.y*dy.x;
 vec2 slope=abs(determinant)>.000001?
   vec2(dFdx(surface)*dy.y-dFdy(surface)*dx.y,dx.x*dFdy(surface)-dy.x*dFdx(surface))/determinant:
   vec2(0.);
 slope=clamp(slope,vec2(-.20),vec2(.20));
 vec2 normalXZ=across*slope.x+tangent*slope.y;
 vec3 N=normalize(vec3(normalXZ.x,1.,normalXZ.y));
 vec3 V=normalize(cameraPosition-w),R=reflect(-V,N);
 float fresnel=.085+.82*pow(1.-max(0.,dot(N,V)),4.);
 vec2 skyDir=normalize(R.xz+vec2(.001));
 float ridge=.19+.23*fb(skyDir*6.8);
 vec3 cliff=mix(vec3(.024,.047,.042),vec3(.094,.14,.135),current);
 vec3 reflected=mix(cliff,vec3(.36,.50,.54),smoothstep(ridge-.10,ridge+.28,R.y));
 float reach=smoothstep(-.45,.88,dot(R.xz,spanForward.xz));
 reflected+=vec3(.048,.054,.043)*reach;
 float dz=dot(R,spanForward);
 if(abs(dz)>.012){
   float z=dot(w-spanCenter,spanForward);
   float travel=((z<0.?-3.4:3.4)-z)/dz;
   vec3 hit=w+travel*R-spanCenter;
   float x=abs(dot(hit,spanRight));
   float arch=-3.+8.8*sqrt(max(0.,1.-x*x/37.21));
   float gap=x<6.1?smoothstep(arch-.45,arch+.45,hit.y):1.;
   float face=step(.0,travel)*(1.-smoothstep(26.,29.,x))*(1.-smoothstep(8.0,8.9,hit.y))*gap;
   reflected=mix(reflected,vec3(.077,.087,.072)+current*.07,face*.91);
 }
 vec3 deep=mix(vec3(.005,.026,.029),vec3(.028,.105,.093),.72*current+.28*r1);
 vec3 water=mix(deep,reflected,fresnel);
 float beneath=1.-smoothstep(3.,13.,abs(dot(w-spanCenter,spanForward)));
 water*=1.-beneath*.48;
 vec3 sun=normalize(vec3(.41,.31,.88));
 water+=vec3(1.3,1.05,.62)*pow(max(0.,dot(R,sun)),103.)*(.55+r1*.82);
 float dist=min(length(p-impactA),length(p-impactB));
 float d=dist+.27*wind+.59*r1;
 float foamRings=pow(.5+.5*cos(d*6.-tm*4.),10.)*exp(-.40*d)*smoothstep(.37,.64,r2);
 float boil=(1.-smoothstep(.25,4.5,d))*(.17+.80*smoothstep(.31,.78,r1*.58+r2*.42));
 float bankFoam=pow(abs(vUv.x*2.-1.),7.)*smoothstep(.44,.76,r1);
 water=mix(water,vec3(.66,.79,.74),clamp(boil+.24*foamRings+.31*bankFoam,0.,.92));
 float aerial=(1.-exp(-max(0.,length(cameraPosition-w)-37.)*.0075))*.75;
 vec3 riverLight=mix(water,water*vec3(.27,.45,.69),night);
 riverLight=mix(riverLight,mix(vec3(.32,.38,.35),vec3(.049,.084,.12),night),aerial);
 gl_FragColor=vec4(riverLight,1.);
}
`,Io=`
 float openSky=smoothstep(12.,108.,geoP.y);
 float bounce=mix(.20,.82,openSky);
 float sunFace=smoothstep(.03,.77,dot(normalize(geoN),vec3(.48,.27,.84)));
 float lightSlot=exp(-pow((geoP.z+150.+geoP.x*.42+geoP.y*.21)/4.8,2.));
 float wetEdge=pow(1.-abs(dot(normalize(cameraPosition-geoP),normalize(geoN))),3.);
 outgoingLight*=mix(vec3(.57,.71,.82),vec3(.99,.99,.96),openSky)*bounce;
 outgoingLight+=lightSlot*sunFace*mix(vec3(.21,.177,.083),vec3(.052,.086,.123),landscapeNight);
 outgoingLight+=wetEdge*(.18+.82*openSky)*mix(vec3(.043,.088,.11),vec3(.067,.10,.16),landscapeNight);
`,Lo=Math.PI*2,Ro=(e,t,n)=>new V(e,t,n);function zo(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296)}function Bo(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}function Q(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e=>e*e*(3-2*e),o=a(e-r),s=a(t-i),c=(e,t)=>Bo(n?(e%n+n)%n:e,n?(t%n+n)%n:t);return L.lerp(L.lerp(c(r,i),c(r+1,i),o),L.lerp(c(r,i+1),c(r+1,i+1),o),s)}function Vo(e=!1){let t=[],n=[],r=[],i=[];return{mobile:e,add(e,i,a,o,s,c,l,u){let d=t.length/3;return t.push(e,i,a),n.push(o,s,c),r.push(l,u),d},tri(e,t,n){i.push(e,t,n)},addTo(e,a){let o=new p;o.setAttribute(`position`,new K(t,3)),o.setAttribute(`color`,new K(n,3)),o.setAttribute(`uv`,new K(r,2)),o.setIndex(i),o.computeVertexNormals(),o.computeBoundingSphere();let s=new v(o,a);return e.add(s),s}}}function Ho(e,t){let n=e((t+1)%1),r=Ro(-n.forward.z,0,n.forward.x).normalize();return{p:n.p,side:r}}function Uo(e,t,{from:n,to:r,side:i,width:a,steps:o,bottom:s,top:c,color:l,foot:u=0,skirt:d=0}){let f=e.mobile?n===.175?26:12:n===.175?57:23,p=f+1,m=i*8.6+n*100;for(let h=0;h<=o;h++){let g=h/o,{p:_,side:v}=Ho(t,n+(r-n)*g),y=c(g,_),b=s(g,_),x=a(g);for(let t=0;t<=f;t++){let n=t/f,r=b+(y-b)*n,a=Q(g*27+m,r*.034)*1.8+Q(g*77+m,r*.102)*.64,s=Math.sin(r*.42+g*8+Q(g*13,13))*.22+Math.sin(r*.095+g*19)*.48,c=d*(.38+Q(g*12+m,n*3+10)*.82)*(1-n)**1.45,S=Q(g*11+m,r*.068)+Q(g*23,r*.039)*.5,C=.85*Math.tanh((S-.77)*9)+.37*Math.tanh((Q(g*41,r*.13)-.5)*11),w=x+a+s+C+u*(Math.abs(n-.42)*1.6)**1.4+c,T=_.clone().addScaledVector(v,i*w);if((h*13+t*23)%11==0&&n>.54&&Math.abs(r-_.y)<12&&Q(g*31,n*17)>.5){let t=v.clone().multiplyScalar(-i);e.gardenSites.push({p:T.clone().addScaledVector(t,.24),away:t,drape:!0})}let E=L.smoothstep(Q(g*22+m,r*.073)+.32*n,.65,1.04),D=.7+.34*Q(g*39+m,r*.012)+.15*Q(g*12,r*.054),O=e.add(T.x,r,T.z,l[0]*D+E*.021,l[1]*D+E*.062,l[2]*D-E*.024,g*o*.54,r*.115);h&&t&&(e.tri(O-p-1,O-p,O),e.tri(O-p-1,O,O-1))}}}function Wo(e){let t=Array.from({length:360},(t,n)=>{let r=n/360,{p:i,right:a}=e(r),o=r<.18?3.3:r<.405?5.1:r<.495?8.3:r<.76?15.8:4.5;return{x:i.x,y:i.y,z:i.z,dx:a.x,dz:a.z,width:o}});return(e,n,r,i,a)=>{let o=r*3.6+26,s=t.filter(t=>Math.hypot(t.x-e,t.z-n)<o&&t.y<i+20);return(t,r,i)=>{let o=null,c=576;for(let e of s){let n=(t-e.x)**2+(i-e.z)**2;n<c&&(c=n,o=e)}if(!o)return[t,i];let l=o,u=r-l.y,d=1-L.smoothstep(Math.abs(u+1),13+a,26+a),f=(e-l.x)*l.dx+(n-l.z)*l.dz>=0?1:-1,p=((t-l.x)*l.dx+(i-l.z)*l.dz)*f,m=d*Math.max(0,l.width+1.6-p);return[t+m*f*l.dx,i+m*f*l.dz]}}}function Go(e,{x:t,z:n,top:r,base:i=-72,rx:a,rz:o=a,seed:s=1,flat:c=!1,grain:l=.3,tint:u=[.58,.68,.66],lean:d=0,form:f=Math.floor(s*13)%3,axis:p=s*2.71,distant:m=!1},h){let g=m?e.mobile?13:21:e.mobile?16:27,_=m?e.mobile?7:12:e.mobile?12:21,v=h()*Lo,y=Array.from({length:27},()=>.96+.085*h()),b=Math.cos(p),x=Math.sin(p),S=r-i,C=e.envelope(t,n,Math.max(a,o),r,S/_),w=.48+.11*Math.sin(s),T=f===0?.8:f===1?.84:.74,E=Math.max(a,o),D=.78*Q(s*.3,14)-.39,O=(Q(s*.65,8)-.5)*1.1,k=Math.min(S*.27,E*(.52+.58*Q(s,25)));function A(e,t){let n=Q(e*1.55+s+24,t*.94+9),r=Q(e*4.65+s,t*3.2+31),i=L.smoothstep(e+t*O+(n-.5)*.32,D-.1,D+.11),a=L.smoothstep(n,.24,.7),o=Q(e*8.1+s+37,t*6.6-12);return k*((i-.52)*.7+(a-.5)*.59+(r-.5)*.42+(o-.5)*.14)}let j=c&&s===38,M=j||!c&&(Math.hypot(t-260,n+60)<38||Math.hypot(t-117,n+41)<33||Math.hypot(t-337,n+81)<32),ee=M||!c&&!m&&E>13&&E<36?[]:null,te=[],N=[],P=[],F=t,I=n,ne=c?.88:f===1?.76:f===0?.92:1,R=Array.from({length:g},(e,t)=>{let n=t/g*Lo,r=Math.cos(n),i=Math.sin(n),a=Math.sign(r)*Math.abs(r)**+ne,o=Math.sign(i)*Math.abs(i)**+ne,l=Q(2.5*r+s,2.5*i+.53*s),u=L.smoothstep(l,.36,.72),d=L.smoothstep(Q(r*2.4-s,i*2.4+18),.39,.77),f=Math.sin(n+v)*.39+.38*Math.cos(n*3-v)+.23*Q(n*2+s,3);return{a:n,dx:r,dz:i,sx:a,sz:o,section:l,sector1:u,sector2:d,crest:c?-Math.min(S*.16,E*.85)*(.36+.34*f):A(a,o)}});for(let r=0;r<=_;r++){let p=r/_,m=[],h=[],E=L.smoothstep(p,T,1),D=c?0:f===1?.4*p:f===2?-.29*p:.045*Math.sin(p*3);F=t+b*a*D+d*p*.47,I=n+x*o*D;for(let t=0;t<g;t++){let{a:n,dx:d,dz:T,sx:D,sz:O,section:k,sector1:A,sector2:j,crest:P}=R[t],ne=w+.19*d+.11*T+.11*(k-.5),re=.72-.21*T+.09*d+.14*(k-.5),z=A*L.smoothstep(p,ne-.07,ne+.045),B=j*L.smoothstep(p,re-.035,re+.056),V=c?1.04+.27*(1-p):f===0?1+.43*(1-p)**3-.19*z-.04*E:f===1?1.15+.32*(1-p)-.18*B-.08*E:1.34-.31*p-.19*z-.15*B-.04*E,H=Q(d*2.1+s*1.5+p*1.4,T*2.7+p*4.1),ie=(H-.5)*.09,ae=Q(d*3.2+s+H*.33,T*3.2+s*.43+p*.56),oe=L.smoothstep(ae,.44,.68),se=L.smoothstep(k,.45,.68)*L.smoothstep(p,.24,.44)*(1-L.smoothstep(p,.79,.94)),ce=L.smoothstep(Math.cos(n*5+v+p*.75),.69,.99),le=Math.max(0,.5+.5*Math.cos(n*2+v)),ue=M?.33*le*Math.exp(-(((p-.63)/.19)**2))+(c?0:.23)*E*Math.max(0,.5+.5*Math.cos(n-v)):0,de=Math.max(0,Math.cos(n*4+v+.7*p))**9,fe=.5+.5*Math.cos(n*3-v+p*.65),pe=Math.max(0,Math.sin(n*3+v*.5))**4,me=(.1+.24*(1-p))*pe,he=Q(d*4.1+s+1.3*p,T*3.7+p*6.2),ge=.16*A*Math.exp(-(((p-ne)/.12)**2))-.15*j*Math.exp(-(((p-re)/.19)**2))+(he-.5)*(.15+.08*fe),_e=c?E*.16*de:E*(.04+.14*de)+.08*de*Math.sin(p*Math.PI),ve=(1-Math.abs(Math.sin(n*7.6+v+.72*p+k*2.1)))**3,ye=.046*Math.tanh(4.2*Math.sin(p*45+2*d+2*ae)),be=(V-ue-_e+me+ge-.14*ve+ye-.17*se*oe)*y[Math.floor(t*27/g)]*(1+ie-ce*.12+l*(Q(d*3+s,T*3+p*4)-.5)),xe=D*a*be*(c?1:f===1?1.35:1),Se=O*o*be*(c?1:f===1?.67:f===2?.88:1),U=F+b*xe-x*Se,Ce=I+x*xe+b*Se,we=P*(c?p**5:p**2.6),W=i+S*p+we+a*.074*d*Math.sin(p*Math.PI),[Te,Ee]=C(U,W,Ce);ee&&h.push([Te,W,Ee]),r===_&&N.push([Te,W,Ee]);let De=Q(d*3+s+p*.55,T*2+p*2.2),Oe=.77+.38*De-.12*ce,G=L.smoothstep(De+.12*p+.21*(H-.5),.57,.83),ke=1-.17*ce-.13*j*(1-H)*Math.max(0,-d),K=e.add(Te,W,Ee,(u[0]*Oe-G*.065)*ke,(u[1]*Oe+G*.025)*ke,(u[2]*Oe-G*.103)*ke,t/g*a*.29,W*.041);r>=Math.floor(_*.6)&&(t*11+r*7+Math.floor(s*3))%31==0&&te.push({x:Te,y:W,z:Ee,n:p*20,k:t}),m.push(K)}if(r)for(let t=0;t<g;t++){let n=(t+1)%g;e.tri(P[t],m[n],P[n]),e.tri(P[t],m[t],m[n])}P=m,ee&&ee.push(h)}let[re,z]=C(F,r,I);for(let t of[.72,.4,.15]){let n=[];for(let i=0;i<g;i++){let a=i/g*Lo,o=N[i],s=re+(o[0]-re)*t,l=z+(o[2]-z)*t,u=c?r+(o[1]-r)*Math.max(0,(t-.4)/.6):r+A(Math.cos(a)*t,Math.sin(a)*t)+k*.19*(1-t*t),[d,f]=C(s,u,l),p=.83+.25*Q(d*.11,f*.1);n.push(e.add(d,u,f,.38*p,.48*p,.31*p,d*.11,f*.11)),!c&&t===.72&&i%2==0&&te.push({x:d,y:u,z:f,n:21,k:i})}for(let t=0;t<g;t++){let r=(t+1)%g;e.tri(P[t],n[r],P[r]),e.tri(P[t],n[t],n[r])}P=n}let B=e.add(re,r+(c?0:A(0,0)+k*.19),z,.42,.51,.31,.5,.5);for(let t=0;t<g;t++)e.tri(P[t],B,P[(t+1)%g]);return ee&&$a(e,ee,{x:t,z:n,rx:a,rz:o,seed:s,tint:u,temple:j,protect:C},e.pineSites),te}function Ko(e,t,n,r,i,a){let o=zo(a),s=i*(.78+o()*.52),c=i*(.74+o()*.34),l=i*(.45+o()*.6),u=o()*Lo,d=Array.from({length:8},()=>.77+.37*o()),f=[];for(let i=0;i<=3;i++){let a=[.58,1,.81,.48][i],p=[-.83,-.26,.27,.53][i],m=[];for(let f=0;f<8;f++){let h=u+f/8*Lo,g=Math.cos(h),_=Math.sin(h),v=a*d[f]*(.97+.11*o()),y=t+g*s*v,b=r+_*c*v,x=n+(p+.17*g+.07*_+.07*o())*l,S=.44+i/3*.31+.16*o();m.push(e.add(y,x,b,.57*S,.64*S,.56*S,y*.12,b*.12))}if(i)for(let t=0;t<8;t++){let n=(t+1)%8;e.tri(f[t],m[t],m[n]),e.tri(f[t],m[n],f[n])}f=m}for(let t=1;t<7;t++)e.tri(f[0],f[t+1],f[t])}function qo(e,t,n,r,i){let a=n.clone().sub(t).normalize(),o=Ro(0,0,1).cross(a);o.lengthSq()<.001&&o.set(1,0,0),o.normalize();let s=a.clone().cross(o),c,l;for(let a=0;a<=5;a++){let u=a/5*Lo,d=o.clone().multiplyScalar(Math.cos(u)).addScaledVector(s,Math.sin(u)),f=t.clone().addScaledVector(d,r),p=n.clone().addScaledVector(d,r*.51),m=e.add(f.x,f.y,f.z,...i,a/5,0),h=e.add(p.x,p.y,p.z,...i,a/5,1);a&&(e.tri(c,l,h),e.tri(c,h,m)),c=m,l=h}}function Jo(e,t,n,r,i){let a=Lo*r(),o=e.leaves;for(let e=0;e<7;e++){let s=a+e*Lo/7,c=Math.cos(s),l=Math.sin(s),u=n*(.8+.36*r()),d=n*(.29+.12*r()),f=t.clone().add(Ro(c*u,u*(r()*.47-.24),l*u)),p=.78+r()*.23,m=d*(r()-.5);if(i){i.stem(t,f,n*.039,!0),i.fan(t,f,d*1.68,p);continue}let h=(e,t,n,r)=>o.add(e.x+l*d*t,e.y+m*t,e.z-c*d*t,.79*p,+p,.78*p,n,r),g=h(t,-1,0,0),_=h(t,1,1,0),v=h(f,-1,0,1),y=h(f,1,1,1);o.tri(g,_,y),o.tri(g,y,v)}}function Yo(){let e=new Uint8Array(65536),t=zo(422364);function n(t,n,r,i,a,o){let s=Math.ceil(Math.hypot(r-t,i-n));for(let c=0;c<=s;c++){let l=s?c/s:0,u=Math.round(t+(r-t)*l),d=Math.round(n+(i-n)*l);for(let t=-a;t<=a;t++)for(let n=-a;n<=a;n++)u+t<0||u+t>=128||d+n<0||d+n>=128||e.set([...o,255],((d+n)*128+u+t)*4)}}n(64,0,63,117,1,[77,70,42]);for(let e=0;e<16;e++)for(let r of[-1,1]){let i=5+e*6.5,a=(1-e/18)*(38+t()*13)+3,o=64+r*a,s=i+17+t()*6;n(64,i,o,s,1,[64,84,48]);for(let e=0;e<=12;e++){let o=e/12,c=64+r*a*o,l=i+(s-i)*o,u=.78+.25*t(),d=[88*u,117*u,66*u];n(c,l,c+r*(6+t()*4),l+4+t()*8,1,d),n(c,l,c+r*(5+t()*5),l-2+t()*4,0,d)}}let r=new a(e,128,128);return r.colorSpace=Ue,r.generateMipmaps=!0,r.minFilter=ge,r.magFilter=Jt,r.needsUpdate=!0,new U({map:r,side:2,alphaTest:.2,vertexColors:!0,roughness:.97})}function Xo(e,t,n,r,i,a,o){let s=(t,n,r,i)=>o?o.stem(t,n,r*.6):qo(e,t,n,r,i),c=Ro(t,n-.35,r),l=Ro(t+i*.12,n+i*.58,r+i*.035),u=Ro(t-i*.03,n+i,r);s(c,l,i*.052,[.19,.13,.08]),s(l,u,i*.035,[.16,.14,.095]);for(let c=0;c<6;c++){let l=c/6,u=c*2.43+a()*.45,d=i*(.42-.27*l),f=Ro(t+i*.08,n+i*(.4+.48*l),r),p=f.clone().add(Ro(d*Math.cos(u),i*(.08+.06*l),d*Math.sin(u)));s(f,p,i*.026*(1-l*.6),[.15,.14,.11]),Jo(e,p,d*(.65+.2*a()),a,o)}Jo(e,u,i*.18,a,o)}function Zo(e,n,r){let i=r===`mobile`?60:200,a=new t(3500,3500,i,i);a.rotateX(-Math.PI/2);let o=new v(a,new jt({uniforms:n,vertexShader:Oo,fragmentShader:ko,side:2,transparent:!0,depthWrite:!1}));return o.renderOrder=-800,o.position.y=-123,e.add(o),o}function Qo(e,t,r,i){let a=[],o=[],s=[],c=[];for(let e=0;e<=82;e++){let n=e/82,r=Ho(t,.181+n*.309),i=-24.4-.88*n,a=14+Math.sin(n*9)*1.7+5*n;c.push({...r,y:i,width:a})}let l=c.at(-1),u=t(.49).forward.clone().setY(0).normalize(),d=new n([l.p,l.p.clone().addScaledVector(u,25),Ro(176,-26,-254),Ro(234,-27,-266),Ro(287,-28,-252),Ro(358,-29,-278),Ro(452,-30,-327),Ro(551,-32,-375)]),f=zo(4757743);for(let e=1;e<=142;e++){let t=e/142,n=d.getPoint(t),r=d.getTangent(t),i=Ro(-r.z,0,r.x).normalize(),a=L.smoothstep(t,0,.22);c.push({p:n,side:i,y:l.y-4.8*t,width:l.width+a*(6+3.3*Math.sin(t*14)+1.8*Math.cos(t*29))})}let m=[[],[]];for(let[e,t]of c.entries()){let{p:n,side:r,y:l,width:u}=t;for(let t=0;t<2;t++){let i=n.clone().addScaledVector(r,(t?1:-1)*u);a.push(i.x,l,i.z),o.push(t,e/(c.length-1))}if(e&&s.push(e*2-2,e*2,e*2+1,e*2-2,e*2+1,e*2-1),!(e<76))for(let t of[-1,1]){let a=e-76,o=t*91,s=Q(a*.075+o,14),c=Q(a*.23+o,11),d=u*(.69+.23*s)+1.2*c,p=4.5+9*Q(.039*a,o+23)+2*Math.sin(a*.11+t),h=[],g=m[(t+1)/2];for(let e=0;e<8;e++){let c=[0,1.1,3.2,5.9,10,16,25,39][e],u=n.clone().addScaledVector(r,t*(d+c)),f=Q(a*.15+o,e*.73)-.5,m=l+[-3.7,-1.3,.2,1.15,1.93,.62*p,.94*p,.67*p][e]+f*(e<3?1.3:3.4),_=e<3?.38+.26*s:.47+.41*s,v=i.add(u.x,m,u.z,.62*_,.67*_,.65*_,u.x*.13,u.z*.1);h.push(v),e&&g.length&&(i.tri(g[e-1],g[e],v),i.tri(g[e-1],v,h[e-1]))}if(m[(t+1)/2]=h,a%3==0){let e=n.clone().addScaledVector(r,t*(d+2+f()*3.1));Ko(i,e.x,l+f()*.72-.46,e.z,.52+1.15*f(),Math.floor(f()*0xffffffff))}}}let h=new p;h.setAttribute(`position`,new K(a,3)),h.setAttribute(`uv`,new K(o,2)),h.setIndex(s);let g=new v(h,new jt({uniforms:r,vertexShader:Po,fragmentShader:Fo,side:2}));g.name=`Continuous outflow pool`,e.add(g)}function $o(e,t,n,r,i,a,o){let s=[],c=[],l=[],u=Math.sin(t.x*.51+t.z*.77),d=.74+.62*Math.abs(u);for(let e=0;e<=38;e++){let o=e/38;for(let f=0;f<=16;f++){let p=f/16,m=.5+.5*Math.sin(p*17+u*7),h=u*o*o*(i*.3+.63)+Math.sin(o*4.7+u)*o*.28,g=t.clone().addScaledVector(n,h+(p-.5)*i*(.93+o**1.6*d)).addScaledVector(r,-(1-Math.exp(-o*9))*(1.65+.76*m)-o*(1.12+.36*m)+.18*o*Math.sin(p*18+u+o*6));g.y-=o*a,s.push(g.x,g.y,g.z),c.push(p,1-o);let _=e*17+f;e&&f&&l.push(_-16-2,_-16-1,_,_-16-2,_,_-1)}}let f=new p;f.setAttribute(`position`,new K(s,3)),f.setAttribute(`uv`,new K(c,2)),f.setIndex(l);let m=new v(f,new jt({uniforms:{...o,fallSeed:{value:u*29.5}},vertexShader:Ao,fragmentShader:jo,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}));m.renderOrder=2,e.add(m)}function es(e,t,n=`high`){return _o(e,t,n,ts)}function ts(e,t,n){var r;let i=n===`mobile`,a=zo(289401),o=Vo(i),s=Vo(i),c=Vo(i);o.gardenSites=[],s.gardenSites=[],o.envelope=Wo(t),o.pineSites=[],c.leaves=Vo();let l=e;for(;l.parent;)l=l.parent;let u={tm:{value:0},night:{value:0},resolutionY:{value:800},orbitalExposure:(r=l.userData).orbitalExposure??(r.orbitalExposure={value:0})},f={value:new I(.6,.61,.52)},{dry:m,wet:h}=So(f,u.night,n),g=h.onBeforeCompile;h.onBeforeCompile=function(e,t){g.call(this,e,t),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,Io+`
#include <opaque_fragment>`)},e.userData.rockScan&&(m.map=h.map=e.userData.rockScan);let _=new v(new St(1,2),new jt({uniforms:u,vertexShader:Eo,fragmentShader:Do,side:1,depthWrite:!1,depthTest:!1}));_.frustumCulled=!1,_.renderOrder=-1e3,e.add(_),Zo(e,u,n),wo(e,u,t,zo(13774)),Qo(e,t,u,o),Uo(o,t,{from:.001,to:.213,side:-1,steps:78,width:e=>5.5+1.3*Math.sin(e*11),bottom:()=>-65,top:(e,t)=>t.y+12+13*Q(e*6,17),color:[.48,.58,.49],foot:4,skirt:12});for(let e of[-1,1])Uo(o,t,{from:.766,to:.997,side:e,steps:62,width:t=>5+1.15*Math.sin(t*16+e),bottom:()=>-62,top:(t,n)=>n.y-5-8*Q(t*13,10+e),color:[.63,.68,.6],foot:4,skirt:28});for(let e of[-1,1])Uo(s,t,{from:.175,to:.423,side:e,steps:104,width:t=>4.2+1.15*Math.sin(t*21+e)+18*Math.max(0,1-t*6)**2+23*Math.max(0,(t-.79)/.21)**2+(e>0?2.5*Math.exp(-(((t-.493)/.058)**2)):0),bottom:()=>-60,top:(t,n)=>n.y+18+32*Q(t*5+e,12)+16*Math.sin(Math.PI*t),color:[.42,.54,.64],foot:3.4});let y=zo(17693);for(let e=0;e<13;e++){let{p:n,side:r}=Ho(t,.775+e*.0173),i=e%2?1:-1,a=6+y()*7,s=n.clone().addScaledVector(r,i*a);Go(o,{x:s.x,z:s.z,top:n.y-18-y()*12,rx:17+y()*7,rz:18+y()*9,seed:y()*70,lean:i*3,tint:[.51,.59,.55]},y)}Go(o,{x:202,z:68,top:117.85,rx:33,rz:24,axis:-.29,flat:!0,seed:38,tint:[.69,.66,.56]},a);let b=Array.from({length:175},(e,n)=>t(n/175).p),x=(e,t,n)=>!b.some(r=>(r.x-e)**2+(r.z-t)**2<n*n),S=[],C=[],w=zo(624917);function T(e,t,n){let r=zo(Math.floor(t*59879)),a=e.filter(e=>e.n===21),o=Math.floor(r()*a.length),s=Math.min(a.length,i?4:8);for(let e=0;e<s;e++){let t=a[(o+e)%a.length],i=Math.min(5,n*.14)*(.65+r()*.75);if(!x(t.x,t.z,i+7))continue;let s=Ro(t.x,t.y-.14,t.z),l=s.clone().add(Ro(i*(.17+.38*r()),i,i*.19));qo(c,s,l,i*.055,[.19,.15,.09]);let u=s.clone().lerp(l,.67).add(Ro(-i*.16,0,i*.13));Jo(c,u,i*.73,r),Jo(c,l,i*.53,r)}}function E(e,t,n,r,i,s,l=!1){let u=l?[.71,.67,.58]:[.69,.73,.78],d=Math.floor(s*13)%3,f=s*2.71,p=Go(o,{x:e,z:t,rx:n,rz:r,top:i,seed:s,form:d,axis:f,lean:(a()-.5)*n*.6,tint:u},a);T(p,s,Math.min(n,r));for(let c=0;c<2;c++){let l=Lo*a(),p=d===1?f+Math.PI*(c+.5):l,m=Math.cos(p)*n*.87,h=Math.sin(p)*r*.81;x(e+m,t+h,n*.55+8)&&Go(o,{x:e+m,z:t+h,rx:n*(.38+a()*.28),rz:r*.47,top:i-17-a()*33-11*c,seed:s+5+c,form:d===1?1:2,axis:f,tint:u},a)}if(l){for(let n of p.filter(e=>e.n>=21).filter((e,t)=>t%2==0)){let r=new V(e-n.x,0,t-n.z).normalize(),i=new V(n.x,n.y-.9,n.z).addScaledVector(r,.85);x(i.x,i.z,12)&&(C.push({root:i,height:2.7+w()*3.2,warm:!1,thicket:!0}),o.gardenSites.push({p:i,away:r.clone().negate(),drape:!1}))}let n=zo(Math.floor(s*482191));for(let r of p){let i=1.1+n()*1.54,a=Ro(e-r.x,0,t-r.z).normalize();x(r.x,r.z,i+4)&&Ko(o,r.x+a.x*i*.68,r.y-.77,r.z+a.z*i*.68,i,Math.floor(n()*0xffffffff));let s=(r.n>=17?3.15:1.65)+n()*2.9;Xo(c,r.x,r.y-.12,r.z,s,n),r.n>=17&&n()>.42&&(Xo(c,r.x+a.x*1.3,r.y-.38,r.z+a.z*1.3,s*.67,n),Xo(c,r.x+a.x*2.5+.8,r.y-.45,r.z+a.z*2.5-.6,s*.43,n))}}}for(let[e,t,n,r,i]of[[91,-133,19,19,56],[271,-132,18,24,78],[263,-58,18.5,19,97],[117,-41,14,16.5,73],[146,-3,12,14,58],[235,-13,8,10,-5],[64,-56,17,19,96],[-49,-112,27,30,114],[-40,61,21,23,102],[39,11,18,23,58],[98,12,12,14,75],[242,112,22,24,104],[138,163,24,29,118],[-51,-207,34,30,93],[160,-295,18,19,56],[285,-246,35,42,95],[272,32,17,20,88],[104,188,20,28,128]])x(e,t,n+8)&&(E(e,t,n,r,i,a()*80,!0),S.push([e,t,n]));for(let t=0;t<(e.userData.rockScan?1:3);t++){let e=[22,26,29][t],n=[267,480,793][t];for(let r=0;r<e;r++){let i=Lo*(r+.55*a())/e,s=n*(.85+.31*a()),c=90+Math.cos(i)*s,l=-92+Math.sin(i)*s,u=(21+t*11)*(1+a()*.9),d=u*(.73+a()*.5);if(!x(c,l,u+20)||S.some(e=>Math.hypot(c-e[0],l-e[1])<(u+e[2])*.78))continue;let f=19+Math.min(190,s*.15)+a()*60+24*Math.sin(i*3);if(t===0)E(c,l,u,d,f,a()*80,!0);else{let e=i+1.09+(a()-.5)*1.32,n=Math.cos(e),r=Math.sin(e),s=2+ +(a()>.45),p=Math.floor(a()*s),m=t===1?[.71,.76,.75]:[.73,.77,.79];for(let i=0;i<s;i++){let h=(i-(s-1)/2)*u*(1.03+.23*a()),g=(a()-.5)*d*.63,_=i===p?0:14+a()*43;T(Go(o,{x:c+n*h-r*g,z:l+r*h+n*g,rx:u*(.64+.38*a()),rz:d*(.64+.55*a()),top:f+t*10-_,seed:a()*90,axis:e+(a()-.5)*.78,form:i===p?0:1,tint:m,grain:.38,lean:(a()-.5)*u*.39,distant:!0},a),f+h,u)}}S.push([c,l,u])}}Co(e,u,S,i,zo(1617347));function D(e,t,n,r){Go(o,{x:e.x,z:e.z,rx:t,rz:t*.85,top:e.y,base:-81,seed:w()*30,flat:!0,tint:[.43,.49,.43]},w),C.push({root:e.clone().add(Ro(0,-.42,0)),height:n,warm:r});for(let n=0;n<4;n++){let r=n*2.39+w(),i=t*(.14+.22*w());Ko(o,e.x+Math.cos(r)*i,e.y-.66,e.z+Math.sin(r)*i,1+w()*1.5,Math.floor(w()*0xffffffff))}}for(let e=0;e<14;e++){let{p:n,side:r}=Ho(t,.01+e*.0128),i=e%4==2?-1:1,a=i*(17.7+3.8*w()),o=n.clone().addScaledVector(r,a);o.y+=i===1?-4-w()*2.8:1.3+3*w(),D(o,3+2*w(),7.5+4.8*w(),e%3==1)}for(let e=0;e<29;e++){let{p:e,side:n}=Ho(t,.012+a()*.184),r=e.clone().addScaledVector(n,-(7+a()*3));Xo(c,r.x,e.y+9+a()*10,r.z,4.8+a()*4,a)}let O=no(e,i);for(let e=0;e<15;e++){let{p:n,side:r}=Ho(t,.774+a()*.215),i=n.clone().addScaledVector(r,(e%2?1:-1)*(8.3+a()*2.2));Xo(c,i.x,n.y-6.5,i.z,3.8+a()*3.5,a,O)}O.flush();let k=Ho(t,.45),A=t(.45).forward.clone();A.y=0,A.normalize(),u.spanCenter={value:k.p.clone()},u.spanRight={value:k.side.clone()},u.spanForward={value:A.clone()};for(let e of[-1,1]){let n=i?58:108,r=i?20:38;for(let i=0;i<=n;i++){let a=(i/n-.5)*75,s=Math.exp(-((a/23)**2)),c=Ho(t,.45+a/835);for(let t=0;t<=r;t++){let l=t/r,u=6.5+1.8*Math.sin(a*.1+e)+.85*(Q(a*.21,e+8)-.5)+l*39,d=c.p.clone().addScaledVector(c.side,e*u),f=Q(u*.11+e*11,a*.16)*2.2+Q(u*.48,a*.44)*.59,p=-29+Math.min(1.04,l*1.55)*(13+25*s),m=p+a*.27+4.6*Q(a*.052+e*71,l*2),h=Math.tanh((Q(a*.055+e*24,m*.17)-.5)*8.7),g=(1-Math.abs(2*Q(a*.25+e*31,l*3)-1))**4,_=p+f-8*l**5+h*(1.7+.8*l)-g*1.55,v=.72+.21*Q(d.x*.18,d.z*.24)+h*.085-g*.13,y=o.add(d.x,_,d.z,.5*v,.58*v,.53*v,d.x*.083,d.z*.083);if(i%Math.max(1,Math.round(n/11))===0&&t%Math.max(1,Math.round(r/6))===0&&l>.1){let s=Math.round(i/n*100),u=Math.round(t/r*100),f=_-.2,p=Ro(d.x,f,d.z),m=c.side.clone().multiplyScalar(-e);if(o.gardenSites.push({p,away:m,drape:!1}),(i*17+t*13)%7<4&&l>.23&&Math.abs(a)>6&&f>-24){let n=(s+u)%3==0;C.push({root:p,height:n?6.2+3.8*w():2.7+2.2*w(),warm:e<0&&(i+t)%5==0,thicket:!n})}}i&&t&&(o.tri(y-r-2,y-r-1,y),o.tri(y-r-2,y,y-1))}}}let j=k.p.clone().addScaledVector(k.side,21).addScaledVector(A,6);j.y=24;let M=j.clone().addScaledVector(A,12);Go(o,{x:M.x,z:M.z,top:25,rx:12,rz:12,flat:!0,seed:8,tint:[.43,.57,.54]},a);function ee(t,n){let r=(e,n)=>t.clone().addScaledVector(k.side,e).addScaledVector(A,n);for(let e=0;e<=18;e++){let i=e/18;for(let a=0;a<=29;a++){let s=(a/29-.5)*(n+13),c=1-L.smoothstep(Math.abs(s),n*.42,n*.62),l=1.2*Q(a*.22,t.x*.07)-.52,u=r(s,i<.32?-.35+l-.8*(1-i/.32):-.35+l+(i-.32)*22),d=t.y+25,f=Q(a*.23,e*.3)-.52,p=(1-c)*(1.7+2.9*Q(a*.39,e*.21))+.18*i;u.y=t.y-.33+p+(i<.32?-d*(1-i/.32):0)+f*(c?.28:1.45);let m=o.add(u.x,u.y,u.z,.32+.09*f,.38+.1*f,.37+.08*f,u.x*.11,u.z*.12);a&&e&&(o.tri(m-29-2,m-29-1,m),o.tri(m-29-2,m,m-1))}}let i=[],a=[],s=[];for(let e=0;e<=12;e++)for(let t=0;t<=10;t++){let o=r((t/10-.5)*n*(.91+.12*e/12),e*1.05);o.y+=.015+.075*e/12,i.push(o.x,o.y,o.z),a.push(t/10,e/12);let c=e*11+t;t&&e&&s.push(c-12,c-11,c,c-12,c,c-1)}let c=new p;c.setAttribute(`position`,new K(i,3)),c.setAttribute(`uv`,new K(a,2)),c.setIndex(s),e.add(new v(c,new jt({uniforms:u,vertexShader:Po,fragmentShader:Fo,side:2}))),$o(e,t,k.side,A,n,t.y+26,u)}ee(j,9.3);for(let t of[-1,1]){let n=k.p.clone().addScaledVector(k.side,t*(t>0?7.85:8.7)).addScaledVector(A,-5.39);n.y+=t>0?.3:-.85;let r=n.clone().addScaledVector(A,-3.6);u[t>0?`impactA`:`impactB`]={value:new d(r.x,r.z)},$o(e,n,k.side,A,t>0?1.53:1.17,n.y+26.2,u)}let te=k.p.clone().addScaledVector(k.side,-22).addScaledVector(A,7);te.y=12;let N=te.clone().addScaledVector(A,12);Go(o,{x:N.x,z:N.z,top:12.5,rx:14,rz:12,flat:!0,seed:39,tint:[.48,.6,.57]},a),ee(te,6.8);let P=o.pineSites.filter(e=>!b.some(t=>Math.abs(e.y-t.y)<24&&Math.hypot(e.x-t.x,e.z-t.z)<23));Za(e,C,w,i),Qa(e,[...o.gardenSites,...s.gardenSites],w,i),go(c,P,i),o.addTo(e,m).userData.flightObstacle=!0,s.addTo(e,h).userData.flightObstacle=!0;let F=new U({vertexColors:!0,roughness:.95,side:2});c.addTo(e,F).castShadow=!0;let ne=c.leaves.addTo(e,Yo());ne.receiveShadow=!0;let R=[],re=[],z=[],B=(e,t)=>{R.push(e.x,e.y,e.z),re.push(a()*60),z.push(t)};for(let e=0;e<155;e++){let{p:n,side:r}=Ho(t,.207+a()*.261);n.addScaledVector(r,(e%2?-1:1)*(4.3+a()*2.3)),n.y+=(a()-.56)*17,B(n,1.4+a()*2.5)}for(let e=0;e<250;e++){let e=j.clone().addScaledVector(k.side,(a()-.5)*13).addScaledVector(A,-a()*5);e.y-=a()*67,B(e,2.3+a()*5.8)}for(let e of[-1,1])for(let t=0;t<92;t++){let t=u[e>0?`impactA`:`impactB`].value;B(Ro(t.x+(a()-.5)*5.6,-26+a()*2.8,t.y+(a()-.5)*5.6),1.6+a()*4.1)}let H=new p;H.setAttribute(`position`,new K(R,3)),H.setAttribute(`phase`,new K(re,1)),H.setAttribute(`radius`,new K(z,1));let ie=re.length,ae=[];for(let e=0;e<2;e++)for(let t=e;t<ie;t+=2)ae.push(t);H.setIndex(ae),H.setDrawRange(0,n===`mobile`?Math.ceil(ie/2):ie);let oe=new Rt(H,new jt({uniforms:u,vertexShader:Mo,fragmentShader:No,transparent:!0,depthWrite:!1}));oe.renderOrder=3,e.add(oe);let se=new I(.72,.73,.61),ce=new I(.075,.12,.211);return{waterfallSources:[Ro(j.x,-12,j.z),Ro(te.x,-13,te.z)],get mistCount(){return H.drawRange.count},get textureSize(){return m.map.image.width},update(e,t,n){u.tm.value=e,u.night.value=Number(t),u.resolutionY.value=Math.min(1320,globalThis.innerHeight||720),f.value.copy(se).lerp(ce,Number(t))}}}function ns(e,t,n,r,i=1){e.save(),e.translate(t,n),e.scale(r*i,r),e.beginPath(),e.moveTo(0,7),e.bezierCurveTo(13,7,14,-8,26,-9),e.bezierCurveTo(37,-11,39,1,32,2),e.bezierCurveTo(23,4,24,-3,29,-4),e.moveTo(15,5),e.bezierCurveTo(23,-2,35,8,44,0),e.bezierCurveTo(51,-6,53,-8,60,-8),e.moveTo(4,9),e.bezierCurveTo(19,9,24,2,33,6),e.stroke(),e.restore()}function rs(e,t,n){let r=n===`mobile`?128:384,i=document.createElement(`canvas`);i.width=r,i.height=r;let o=i.getContext(`2d`);if(o.scale(r/192,r/64),o.strokeStyle=`white`,o.fillStyle=`white`,o.lineCap=`round`,o.lineJoin=`round`,o.lineWidth=.9,o.strokeRect(2.3,2.7,187.4,58.6),o.lineWidth=.45,o.strokeRect(4.7,5.5,182.6,53),t===`inscription`){o.font=`bold 33px KaiTi, STKaiti, SimSun, serif`,o.textAlign=`center`,o.textBaseline=`middle`;for(let[e,t]of[...`飞云渡`].entries())o.fillText(t,44+e*52,32);for(let e of[-1,1]){let t=e<0?8:184;o.lineWidth=1.3,o.beginPath(),o.moveTo(t,17),o.lineTo(t-e*6,14),o.lineTo(t-e*6,10),o.lineTo(t-e*13,10),o.stroke()}}else{for(let[e,t]of[[9,1],[183,-1]])o.lineWidth=1.5,ns(o,e,33,1,t),o.lineWidth=.8,ns(o,e+9*t,44,.59,t),ns(o,e+17*t,23,.52,t);o.beginPath();for(let e=0;e<=160;e++){let t=e/160*Math.PI*2,n=12+3*Math.cos(8*t),r=96+n*Math.cos(t),i=32+n*Math.sin(t);e?o.lineTo(r,i):o.moveTo(r,i)}o.lineWidth=1.25,o.stroke(),o.lineWidth=.8,o.beginPath(),o.arc(96,32,6.7,0,Math.PI*2),o.stroke()}let s=o.getImageData(0,0,r,r).data,c={};for(let n of[`map`,`normalMap`,`roughnessMap`]){let i=e[n],o=i.image.data,l=i.image.width,u=new Uint8Array(r*r*4);for(let e=0;e<r;e++)for(let i=0;i<r;i++){let a=(e*r+i)*4,c=(Math.floor(e/r*l)*l+Math.floor(i/r*l))*4,d=(e,t)=>s[((r-1-t+r)%r*r+(e+r)%r)*4+3]/255,f=d(i,e);if(n===`map`){let e=t===`inscription`?[222,207,167]:[200,166,101];for(let n=0;n<3;n++){let r=o[c+n]*(t===`inscription`?.48:1);u[a+n]=r+(e[n]-r)*f*(.66+o[c]/1010)}}else if(n===`normalMap`){let n=t===`inscription`?-1.9:1.7,r=(d(i-1,e)-d(i+1,e))*n+(o[c]/127.5-1),s=(d(i,e-1)-d(i,e+1))*n+(o[c+1]/127.5-1),l=1/Math.hypot(r,s,1);u[a]=127.5*(1+r*l),u[a+1]=127.5*(1+s*l),u[a+2]=127.5*(1+l)}else for(let e=0;e<3;e++)u[a+e]=o[c+e]*(1-.4*f);u[a+3]=255}let d=new a(u,r,r);d.wrapS=d.wrapT=j,d.colorSpace=i.colorSpace,d.generateMipmaps=!0,d.minFilter=ge,d.magFilter=Jt,d.anisotropy=8,d.needsUpdate=!0,c[n]=d}return new U({...c,roughness:1,metalness:.1,side:2})}var is={wood:[`#271c19`,`#996c4b`],lacquer:[`#231918`,`#795040`],coal:[`#221f1d`,`#625247`],tile:[`#172c30`,`#668583`],gold:[`#4a3724`,`#c7a366`],turquoise:[`#173d40`,`#618d81`],masonry:[`#3d4544`,`#9eaba4`],stone:[`#51544e`,`#b7b1a2`],tread:[`#484a46`,`#aba99b`],paper:[`#602721`,`#ed9756`],silk:[`#c2c4b9`,`#fbf9e9`]},as=Math.PI*2,os=e=>e-Math.floor(e),ss=(e,t,n)=>e+(t-e)*n,cs=e=>Math.max(0,Math.min(1,e)),ls=(e,t,n)=>{let r=cs((n-e)/(t-e));return r*r*(3-2*r)};function us(e,t){let n=Math.imul(e+39,374761393)+Math.imul(t+121,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}var ds=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++)ds[e*256+t]=us(t,e);function fs(e,t,n,r=n){let i=os(e)*n,a=os(t)*r,o=Math.floor(i),s=Math.floor(a),c=(o+1)%n,l=(s+1)%r,u=i-o,d=a-s,f=u*u*(3-2*u),p=d*d*(3-2*d);return ss(ss(ds[(s&255)*256+(o&255)],ds[(s&255)*256+(c&255)],f),ss(ds[(l&255)*256+(o&255)],ds[(l&255)*256+(c&255)],f),p)}function ps(e,t,n=!1){let r=new a(e,t,t);return r.colorSpace=n?Ue:``,r.wrapS=r.wrapT=j,r.generateMipmaps=!0,r.magFilter=Jt,r.minFilter=ge,r.anisotropy=8,r.needsUpdate=!0,r}function ms(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))}function hs(e,t,n,r){let i=os(e+.19)-.5,a=os(t+.04)-.5,o=Math.exp(-(i*i*105+a*a*32)),s=e+(.048*(fs(e,t,5,3)-.5)+.12*i/(Math.abs(i)+.042)*o),c=.5+.5*Math.cos(as*(s*25+.36*fs(s,t,8,3))),l=fs(s+.002*fs(e,t,33),t,133,9),u=(1-ls(.028,.12,Math.abs(l-.26)))*ls(.51,.7,fs(s,t,51,7)),d=Math.hypot(i*1.9,a),f=o*(.5+.5*Math.cos(as*(d*22+.18*fs(e,t,13)))),p=ls(.53,.78,fs(e,t,13,4))*(.43+.57*fs(s,t,50,3)),m=c**4;if(r.l=.4+.25*fs(s,t,44,6)+.2*l+.13*p-m*.14-.29*u-.16*f,r.h=.16*l+.1*m+.06*fs(s,t,103,15)-.36*u-.16*f,r.r=.64+.3*p+.1*l,n===`wood`||n===`coal`){let n=Math.exp(-1800*i*i-480*a*a),c=ls(.66,.82,fs(s,t,81,53)),l=o*(.5+.5*Math.cos(as*(d*32+.22*fs(e,t,16))));r.l+=.095*l-.29*n-.12*c,r.h+=.04*l-.18*n-.12*c,r.grey=p*.44;return}let h=ls(.61,.76,.72*fs(s,t,26,7)+.28*l);r.r=n===`gold`?.32+.48*h:.46+.42*h,r.h=r.h*.36-.22*h,r.grey=h*.43}function gs(e,t,n,r,i){let a=fs(e,t,5,6),o=fs(e+.09*a,t,18)+.28*fs(t,e,66),s=ls(.79,.985,i),c=1-ls(.011,.043,Math.abs(fs(e+a*.16,t,8,10)-.535)),l=.5+.5*Math.cos(as*(e*58+t*21+a*.97)),u=ls(.58,.81,fs(e,t,37));if(r.l=.17+.48*o+.21*i+.16*s-.14*c+.075*l,r.h=.24*o+.18*i+.06*l-.18*c-.24*u,r.r=.57+.34*fs(e,t,22)+.09*i,n===`masonry`){let n=Math.floor(t*6),a=os(t*6),o=os(e*4+n%2*.5+.11*Math.sin(n*1.7)),s=Math.min(Math.min(o,1-o)*1.8,a,1-a),c=.024+.05*fs(e,t,27)+.028*u,l=ls(c-.018,c+.056,s),d=us((Math.floor(e*4+n%2*.5+.11*Math.sin(n*1.7))+4)%4,n)*.16;r.l=ss(.15+.3*i,r.l+d-.065,l),r.h+=l*.74,r.r=ss(.92,r.r,l),r.grey=ls(.43,.82,fs(e,t,7,15))*.16}else if(n===`tread`){let n=ls(.24,.75,fs(e,t,7,3))*.68;r.l+=n*.14,r.r=ss(r.r,.38,n),r.h*=1-n*.78}}function _s(e,t){let n=new Uint8Array(t*t*4),r=n.slice(),i=n.slice(),a=new Float32Array(t*t),[o,s]=is[e].map(ms),c={l:0,h:0,r:0,grey:0},l=[`wood`,`lacquer`,`coal`,`gold`,`turquoise`].includes(e);for(let r=0;r<t;r++)for(let u=0;u<t;u++){let d=u/t,f=r/t,p=(r*t+u)*4,m=us(u,r);if(c.grey=0,l)hs(d,f,e,c);else if([`stone`,`masonry`,`tread`].includes(e))gs(d,f,e,c,m);else if(e===`tile`){let e=.57*fs(d,f,5)+.28*fs(f,d,15)+.15*fs(d,f,49),t=1-ls(.005,.044,Math.abs(fs(d+.045*fs(d,f,13),f,25)-.48)),n=ls(.69,.83,fs(d,f,39))*ls(.5,.8,m);c.l=.18+.83*e-.2*t-.24*n,c.h=.13*e+.012*m-.14*t-.07*n,c.r=.16+.22*e+.25*t+.19*n}else{let t=(Math.cos(as*d*57)*Math.cos(as*f*66)+1)*.5,n=e===`paper`?(.5+.5*Math.cos(as*f*19))**8:0;c.l=(e===`paper`?.22+.7*Math.sin(Math.PI*f)**.8:.72)+.14*fs(d,f,9)+.1*t-.17*n,c.h=.09*t+.1*n+.025*m,c.r=.64+.22*t+.08*m}a[p/4]=c.h;for(let e=0;e<3;e++){let t=ss(o[e],s[e],cs(c.l));n[p+e]=Math.round(ss(t,113+42*c.l+e*1.6,c.grey)),i[p+e]=Math.round(cs(c.r)*255)}n[p+3]=i[p+3]=255}let u=e===`masonry`?2.7:e===`tread`?2.25:e===`wood`?3.1:2;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=(e*t+n)*4,o=(a[e*t+(n+t-1)%t]-a[e*t+(n+1)%t])*u,s=(a[(e+t-1)%t*t+n]-a[(e+1)%t*t+n])*u,c=1/Math.hypot(o,s,1);r[i]=Math.round(127.5*(1+o*c)),r[i+1]=Math.round(127.5*(1+s*c)),r[i+2]=Math.round(127.5*(1+c)),r[i+3]=255}return{map:ps(n,t,!0),normalMap:ps(r,t),roughnessMap:ps(i,t)}}function vs(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=t.createImageData(512,256);for(let e=0;e<256;e++)for(let t=0;t<512;t++){let r=e/255,i=t/512,a=(e*512+t)*4,o=(.5+.5*Math.cos(r*as*19))**8,s=Math.sin(r*Math.PI)**.57,c=Math.max(0,Math.cos(as*i*8))**40,l=fs(i,r,47,38)*12+us(t,e)*8;n.data.set([103+110*s-16*o-16*c+l,38+63*s-13*o-10*c+l*.6,26+18*s-7*o+l*.36,255],a)}t.putImageData(n,0,0);for(let e of[22,27,228,233])t.fillStyle=`#a87c45`,t.fillRect(0,e,512,1.7);for(let e=0;e<4;e++){let n=e*128;t.save(),t.translate(n,0),t.strokeStyle=`#714136`,t.lineCap=`round`,t.beginPath(),t.moveTo(-7,205),t.bezierCurveTo(23,191,41,170,57,143),t.quadraticCurveTo(76,117,107,113),t.lineWidth=2.7,t.stroke();for(let e=0;e<6;e++){let n=19+11*e,r=187-e*12;t.beginPath(),t.moveTo(n,r),t.quadraticCurveTo(n-2,r-8,n+5,r-22),t.lineWidth=1.4,t.stroke();for(let e=0;e<5;e++){let i=e*as/5;t.fillStyle=e%2?`#dbb48c`:`#e1c5a5`,t.beginPath(),t.ellipse(n+5+2.4*Math.cos(i),r-22+2.4*Math.sin(i),2.2,1.5,i,0,as),t.fill()}}t.restore()}let r=new B(e);return r.colorSpace=Ue,r.wrapS=j,r.anisotropy=4,r}function ys(e){let t=document.createElement(`canvas`);t.width=e?128:256,t.height=e?256:512;let n=t.getContext(`2d`);n.scale(t.width/128,t.height/256),n.fillStyle=`#f1efe3`,n.fillRect(0,0,128,256),n.lineWidth=.45,n.strokeStyle=`#ad9672`;for(let e of[6.4,8,120,121.5])n.beginPath(),n.moveTo(e,0),n.lineTo(e,256),n.stroke();n.strokeStyle=`#9f947e`;for(let e=0;e<20;e++){let t=12+e*5.4;n.beginPath(),n.moveTo(t,7),n.lineTo(t+2.7,10.5),n.lineTo(t+5.4,7),n.stroke()}for(let e=0;e<4;e++){n.fillStyle=[`#d3dad2`,`#c1cdc4`,`#a5b6ab`,`#798d84`][e],n.beginPath(),n.moveTo(8,246);for(let t=8;t<=120;t++){let r=20+20*fs(t/128,e*.12,4)+7*fs(t/128,e*.2,22)+2*fs(t/128,e*.1,53);n.lineTo(t,226+7*e-r*(1-e*.14))}n.lineTo(120,246),n.closePath(),n.fill()}n.strokeStyle=`#64786f`,n.fillStyle=`#687d73`,n.lineWidth=.85;for(let e=0;e<4;e++){let t=12+e*6,r=237-e*2;n.beginPath(),n.moveTo(10,243),n.quadraticCurveTo(t+6,r-20,t+2,r-39),n.stroke();for(let e=0;e<5;e++){let i=t+e*.5,a=r-5-e*6,o=e%2?1:-1;n.beginPath(),n.moveTo(i,a),n.quadraticCurveTo(i+6*o,a-8,i+12*o,a-8),n.quadraticCurveTo(i+7*o,a-3,i,a),n.fill()}}n.strokeStyle=`#a66759`,n.lineWidth=.9,n.strokeRect(99,163,8,10),n.fillStyle=`#a66759`,n.fillRect(101,165,1,5),n.fillRect(103,168,2,1),n.fillStyle=`#4c6869`,n.fillRect(0,0,3.2,256),n.fillRect(124.8,0,3.2,256),n.fillStyle=`#566d6a`,n.fillRect(0,242,128,5),n.fillStyle=`#a38a5c`,n.fillRect(0,250,128,1.5);let r=new B(t);return r.colorSpace=Ue,r.anisotropy=8,r}function bs(e){let t=e===`mobile`,n={};for(let e of Object.keys(is)){let r=[`wood`,`masonry`,`tread`,`tile`,`stone`].includes(e),i=_s(e,t?r?128:48:r?512:128);n[e]=new U({...i,roughness:1,metalness:e===`gold`?.58:e===`tile`?.1:0}),n[e].name=`Procedural `+e}return n.deck=n.wood.clone(),n.deck.vertexColors=!0,n.banner=n.silk.clone(),n.banner.map=ys(t),n.banner.side=2,n.banner.transparent=!0,n.banner.depthWrite=!1,n.banner.opacity=.81,n.paper.map.dispose(),n.paper.map=vs(),n.paper.emissive.set(`#ff9861`),n.paper.emissiveMap=n.paper.map,n}var xs=(e=0,t=0,n=0)=>new V(e,t,n),Ss=xs(0,1,0),Cs=Math.PI,ws=new Kt(1,1,1),Ts=new N(1,1,1,12),Es=new N(1,1,1,6,1,!0),Ds=new ft(1,14,10),Os=new ft(1,8,5);function ks(e,t){let n=t.clone().setY(0).normalize(),r=xs().crossVectors(n,Ss);return(t=0,i=0,a=0)=>e.clone().addScaledVector(r,t).addScaledVector(Ss,i).addScaledVector(n,a)}function As(e,t,n){let r=new p;return r.setAttribute(`position`,new K(e.flatMap(e=>[e.x,e.y,e.z]),3)),r.setAttribute(`uv`,new K(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function js(e,t,n,r,i=1,a=1){return As([e,t,n,r],[0,0,i,0,i,a,0,a],[0,1,2,0,2,3])}function Ms(e,t,n,r,i){let a=new Map,o=new oe;function s(e,t,n=o){let r=t.clone();r.applyMatrix4(n),a.has(e)||a.set(e,[]),a.get(e).push(r)}function c(e,t,n,r,i=new nt){s(e,t,new oe().compose(n,i,r))}function l(e,t,n,r,i,a=xs(0,0,-1)){let o=new nt().setFromAxisAngle(Ss,Math.atan2(-a.x,-a.z));if((e===`masonry`||e===`tread`)&&Math.max(n,r,i)>2){let a=ws.clone(),s=a.attributes.uv,l=e===`tread`?Math.sin(t.x*2+t.z*1.8)*3:0;for(let e=0;e<s.count;e++){let t=Math.floor(e/8),a=(t===0?i:n)/4.6,o=(t===1?i:r)/3.6;s.setXY(e,s.getX(e)*a+l,s.getY(e)*o+l*.36)}c(e,a,t,xs(n,r,i),o),a.dispose()}else c(e,ws,t,xs(n,r,i),o)}function u(e,t,n,r,i=r,a=ws){let o=n.clone().sub(t),s=o.length();s<.001||c(e,a,t.clone().lerp(n,.5),xs(r,s,i),new nt().setFromUnitVectors(Ss,o.divideScalar(s)))}function f(e,t,n,r){u(e,t,n,r,r,r<.14?Es:Ts)}function p(e,t,n,r=n,a=n){c(e,i?Os:Ds,t,xs(n,r,a))}function m(e,t,n,r,a,o=12){let c=new N(r,n,a,i?Math.min(8,o):o);s(e,c,new oe().makeTranslation(t.x,t.y,t.z)),c.dispose()}function h(e,t){r.push(e.clone());let n=[],a=i?12:32;for(let e=0;e<=a;e++){let r=e/a,i=(.156+.252*Math.sin(Cs*r)**.73)*t;n.push(new d(i*(1-.014*Math.cos(e*Cs)),(r-.5)*.83*t))}let o=new Gt(n,i?12:36),c=new Float32Array(o.attributes.position.count);c.fill(Fs(e)),o.setAttribute(`flamePhase`,new me(c,1)),s(`paper`,o,new oe().makeTranslation(e.x,e.y,e.z)),o.dispose()}function g(){for(let[r,i]of a){let a=za(i),o=new v(a,t[r]);o.name=n+` `+r,o.receiveShadow=!0,o.castShadow=r!==`banner`&&r!==`paper`,e.add(o),i.forEach(e=>e.dispose())}a.clear()}return{mobile:i,add:s,shape:c,rect:l,beam:u,rod:f,orb:p,cap:m,lampPaper:h,flush:g}}function Ns(e,t){let n=e(t);return{A:ks(n.p,n.forward),f:n.forward,p:n.p}}function Ps(e,t,n,r){let i=[t],a=0,o=e(t).p;for(let s=1;s<=600;s++){let c=t+(n-t)*s/600,l=e(c%1).p;a+=l.distanceTo(o),o=l,a>=r&&(i.push(c),a-=r)}return n-i.at(-1)>25e-5?i.push(n):i[i.length-1]=n,i}function Fs(e){return e.x*.347+e.z*.215}function Is(e,t){let n=Fs(t);return 1+.063*Math.sin(e*3.4+n)+.036*Math.sin(e*8.3+n*2.17)+.013*Math.sin(e*16.1+n*.63)}function Ls(e,t,n,r,i,a=1){let o=e=>t(n,r+e*a,i);e.rod(`coal`,o(.51),o(.91),.022*a),e.lampPaper(o(0),a);for(let t of[-1,1])e.cap(`gold`,o(t*.39),.22*a,.22*a,.055*a),e.cap(`coal`,o(t*.435),.19*a,.15*a,.058*a);e.cap(`gold`,o(-.51),.045*a,.08*a,.1*a),e.rod(`lacquer`,o(-.55),o(-.69),.035*a);for(let o=0;o<7;o+=e.mobile?2:1){let s=Cs*2*o/7,c=.027*a;e.rod(`lacquer`,t(n+c*Math.cos(s),r-.66*a,i+c*Math.sin(s)),t(n+2*c*Math.cos(s),r-(.98+.04*Math.sin(s))*a,i+2*c*Math.sin(s)),.012*a)}for(let o=0;o<8;o+=e.mobile?2:1){let s=2*Cs*o/8,c=Math.cos(s)*a,l=Math.sin(s)*a,u=t(n+c*.2,r-.37*a,i+l*.2),d=t(n+c*.409,r,i+l*.409),f=t(n+c*.2,r+.37*a,i+l*.2);e.rod(`gold`,u,d,.009*a),e.rod(`gold`,d,f,.009*a)}}function Rs(e,t,n,r,i,a,o=14){for(let s=0;s<4;s++){let c=s*Cs/2,l=Math.cos(c),u=Math.sin(c),d=(e,o,s=0)=>{let c=n*(.16+.84*o),d=e*c,f=Math.abs(e)**3*o**2.8*a,p=r+i*(1-o)**1.57+f+s;return t(l*c-u*d,p,u*c+l*d)},f=[],p=[],m=[],h=e.mobile?8:o,g=e.mobile?4:7;for(let e=0;e<=g;e++)for(let t=0;t<=h;t++)f.push(d(t/h*2-1,e/g)),p.push(t/h*8,e/g*3);for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=e*(h+1)+t;m.push(n,n+1,n+h+1,n+1,n+h+2,n+h+1)}e.add(`tile`,As(f,p,m));for(let t=0;t<=h;t++){let n=t/h*2-1,r=e.mobile?3:5;for(let i=0;i<r;i++)e.rod(t===0?`gold`:`tile`,d(n,i/r,.02),d(n,(i+1)/r,.02),t===0?.105:.055);if(t<h){let r=d(n,1),i=d((t+1)/h*2-1,1);e.beam(`lacquer`,r.clone().addScaledVector(Ss,-.22),i.clone().addScaledVector(Ss,-.22),.31),e.rod(`gold`,r,i,.1)}}let _=d(1,1),v=d(.9,.94),y=_.clone().sub(v).setY(0).normalize(),b=_.clone().addScaledVector(y,.42).addScaledVector(Ss,.48),x=_.clone().addScaledVector(y,.74).addScaledVector(Ss,1.02);e.beam(`tile`,_,b,.29),e.rod(`tile`,b,x,.109),e.rod(`gold`,x,x.clone().addScaledVector(Ss,.25).addScaledVector(y,-.11),.051)}}function zs(e,t,n,r=1,i=1){let a=ks(t,n),o=(e,t,n)=>a(e*r,t*r,n*r),s=(t,i,a,s,c,l,u)=>e.rect(t,o(i,a,s),c*r,l*r,u*r,n);s(`masonry`,0,-2,0,12,4,12),s(`stone`,0,.04,0,13,.55,13);let c=.35,l=5.8;for(let t=0;t<i;t++){let n=t===0?3.3:2.3,i=l*.68;for(let t of[-i,i])for(let a of[-i,i])e.rod(`lacquer`,o(t,c,a),o(t,c+n,a),.2*r),e.cap(`gold`,o(t,c+n-.12,a),.27*r,.35*r,.22*r);s(`wood`,0,c+n*.51,0,i*1.4,n*.98,i*1.4);for(let t=-2;t<=2;t+=e.mobile?2:1)for(let r of[-1,1]){s(`lacquer`,t*i*.24,c+n*.52,r*i*.72,.095,n*.97,.09),s(`lacquer`,r*i*.72,c+n*.52,t*i*.24,.09,n*.97,.095);let a=c+n*.66;s(`turquoise`,t*i*.24,a,r*i*.714,i*.18,n*.42,.045),s(`turquoise`,r*i*.714,a,t*i*.24,.045,n*.42,i*.18);for(let o of e.mobile?[.02]:[-.12,.02,.16])s(`gold`,t*i*.24,a+o*n,r*i*.724,i*.19,.044,.043),s(`gold`,r*i*.724,a+o*n,t*i*.24,.043,.044,i*.19)}s(`lacquer`,0,c+n,0,l*1.57,.3,l*1.57),Rs(e,o,l*1.12,c+n+.18,2,.78,18),c+=n+1.55,l*=.76}s(`tile`,0,c+.37,0,l*.52,.42,l*.52),e.rod(`gold`,o(0,c+.4,0),o(0,c+2.7,0),.075*r);for(let t=0;t<3;t++)e.orb(`gold`,o(0,c+.65+t*.46,0),(.33-.07*t)*r)}function Bs(e,t,n,r,i){let a=r*2.75,o=(e,r)=>t(a,r).lerp(n(a,r),e),s=.11,c=.89,l=2.79,u=4.25;for(let t of[l,u])e.beam(`coal`,o(s,t),o(c,t),.11,.09);for(let t of[s,c])e.beam(`lacquer`,o(t,l),o(t,u),.12,.095);for(let t=0;t<7;t++){let n=s+.78*t/7,r=n+.78/7,i=(n+r)*.5,a=3.52;for(let t of[2.85,4.19])e.beam(`wood`,o(n,a),o(i,t),.055,.071),e.beam(`wood`,o(i,t),o(r,a),.055,.071);t%2==0&&e.beam(`wood`,o(n,l),o(n,u),.052,.068)}if(i%3==0)for(let t of[.26,.72]){let n=o(t,2.51);e.rod(`coal`,o(t,l),n,.013),e.cap(`gold`,n.clone().addScaledVector(Ss,-.093),.1,.047,.19,10),e.rod(`gold`,n,n.clone().addScaledVector(Ss,-.29),.02)}}function Vs(e,t){let n=Ps(t,0,.179,.32),r=(e,t)=>{let n=Math.sin(e*76.182+t*53.893)*31719.57;return n-Math.floor(n)};function i(t,n,r,i,o){let s=o*a,c=.074+.059*o,l=c*.43,u=(e,a,o)=>t(n+Math.cos(s)*e-Math.sin(s)*a,r+o,i+Math.sin(s)*e+Math.cos(s)*a),d=[u(0,0,.009)],f=[.5,.5],p=[],m=[[-.21,-.72],[-.53,-.1],[-.89,-.07],[-.42,.32],[-.59,.56],[-.2,.48],[0,1],[.26,.46],[.62,.68],[.46,.24],[.94,.03],[.45,-.13],[.15,-.65]];for(let e=0;e<m.length;e++){let[t,n]=m[e];d.push(u(t*l,n*c,e%3*.007)),f.push(.5+.4*t,.5+.4*n),p.push(0,e+1,(e+1)%m.length+1)}e.add(o>.52?`maple`:`amberLeaf`,As(d,f,p))}let a=Math.PI*2;for(let a=0;a<n.length-1;a++){let{A:o,f:s}=Ns(t,(n[a]+n[a+1])*.5),c=t(n[a]).p.distanceTo(t(n[a+1]).p);e.rect(`wood`,o(0,-.153,0),5.8,.28,Math.max(.05,c-.012),s);let l=c*.5-.011,u=a*.4135,d=u+c*.85,f=(a%3==1?1:-1)*(.32+1.58*(.5+.5*Math.sin(a*2.47))),p=a%3==0?[[-2.89,2.89]]:[[-2.89,f-.019],[f+.019,2.89]];for(let[t,n]of p){let r=l-Math.min(l*.16,.021),i=a*.312+t*.8,s=a*.312+n*.8,c=As([o(t,-.016,-l),o(n,-.016,-l),o(t,0,-r),o(n,0,-r),o(t,0,r),o(n,0,r),o(t,-.016,l),o(n,-.016,l)],[u,i,u,s,u+.008,i,u+.008,s,d-.008,i,d-.008,s,d,i,d,s],[0,1,2,1,3,2,2,3,4,3,5,4,4,5,6,5,7,6]),f=.52+.44*(.5+.5*Math.sin(a*57.41+t*.85)),p=[];for(let e of[.39,.39,1,1,1,1,.49,.49])p.push(e*f,e*f*.97,e*f*.94);c.setAttribute(`color`,new K(p,3)),e.add(`deck`,c),a%5==2&&t>-2.89&&e.cap(`coal`,o(t+.1,.008,0),.023,.021,.012,6)}let m=r(a,8)>.7?4:1;for(let e=0;e<m;e++){let t=r(a,e*4);i(o,(r(a,9+e)>.24?1:-1)*(2.58-2.53*t*t*t),.008,(r(a,11+e)-.5)*c,r(a,16+e))}if(a%2==0)for(let t of[-2.25,2.25]){let n=o(t+.05*Math.sin(a*35+t),.004,0);e.cap(`coal`,n,.044,.038,.011,8)}}let o=Ps(t,0,.179,6.3);for(let n=0;n<o.length;n++){let{A:r,f:i}=Ns(t,o[n]);for(let t of[-1,1]){let a=t*2.62;e.cap(`stone`,r(a,.2),.39,.37,.4),e.cap(`gold`,r(a,.46),.3,.27,.105),e.cap(`stone`,r(a,.36),.325,.295,.126,16),e.cap(`coal`,r(a,.52),.265,.244,.091,16),e.rod(`lacquer`,r(a,.53),r(a,4.95),.228),e.cap(`wood`,r(a,3.93),.254,.24,.13);for(let t of[3.99,4.23])e.cap(`gold`,r(a,t),.257,.269,.065);for(let t=0;t<3;t++)e.rect(t===1?`turquoise`:`lacquer`,r(a,4.2+t*.2),.57+t*.35,.19,.74+t*.36,i);e.beam(`wood`,r(a,-3),r(a,-.25),.34),e.beam(`wood`,r(t*.55,-2.95),r(a,-.21),.19),e.beam(`lacquer`,r(a,3.73),r(a+t*.95,4.73),.18),n%4==(t===1?0:2)&&Ls(e,r,a-t*.42,3.46,.68,.88)}e.beam(`lacquer`,r(-3.68,4.75),r(3.68,4.75),.36,.42),e.beam(`gold`,r(-2.66,4.62),r(2.66,4.62),.049,.053);let a=-.228;e.add(`painted`,js(r(-2.56,4.56,a),r(2.56,4.56,a),r(2.56,4.91,a),r(-2.56,4.91,a)));for(let t of[-1,1]){let n=(e,n)=>r(t*(2.47-e),n,-.13),i=[n(0,3.64),n(.2,3.75),n(.46,4.04),n(.82,4.13),n(1.05,4.3),n(1.18,4.48)];for(let t=1;t<i.length;t++)e.beam(`wood`,i[t-1],i[t],.11,.2);for(let t=1;t<4;t++)e.rod(`gold`,i[t],n(.18+t*.19,4.49),.04)}if(n===o.length-1)continue;let{A:s}=Ns(t,o[n+1]);for(let t of[-1,1]){let i=2.62*t;(n+1+(t<0?2:0))%4==0&&Bs(e,r,s,t,n);for(let[t,n,a]of[[`wood`,.31,.16],[`wood`,.94,.17],[`gold`,1.03,.052],[`lacquer`,4.89,.29],[`tile`,4.95,.1]])e.beam(t,r(i,n),s(i,n),a);for(let t=1;t<12;t++){let n=r(i,.31).lerp(s(i,.31),t/12);if(e.beam(`wood`,n,n.clone().addScaledVector(Ss,t%3==0?.65:.38),t%3==0?.105:.063),t%3!=0){let a=r(i,.31).lerp(s(i,.31),(t+1)/12);e.beam(`wood`,n.clone().addScaledVector(Ss,.38),a.clone().addScaledVector(Ss,.38),.07)}}let a=6.25,o=4.76;e.add(`tile`,js(r(0,a),r(t*3.8,o),s(t*3.8,o),s(0,a),3,4)),e.beam(`lacquer`,r(t*3.77,o),s(t*3.77,o),.19);for(let n=0;n<7;n++){let i=n/7,a=r(0,6.12).lerp(s(0,6.12),i),o=r(t*3.83,4.67).lerp(s(t*3.83,4.67),i);e.rod(`wood`,a,o,.088)}}e.rod(`tile`,r(0,6.32),s(0,6.32),.18)}}function Hs(e,t){let{A:n,f:r}=Ns(t,.45),i=6.1,a=8.8,o=8.5,s=3.45,c=e=>Math.abs(e)<i?-3+a*Math.sqrt(Math.max(0,1-(e/i)**2)):-3;for(let t of[-3.45,s]){let r=[-29,-6.1,...Array.from({length:35},(e,t)=>-6.1+(t+1)*i/18),i,29];for(let i=0;i<r.length-1;i++){let a=r[i],s=r[i+1],l=c(a),u=c(s),d=As([n(a,l,t),n(s,u,t),n(s,o,t),n(a,o,t)],[a/5,l/4,s/5,u/4,s/5,o/4,a/5,o/4],[0,1,2,0,2,3]);e.add(`masonry`,d)}for(let r of[-1,1])e.add(`masonry`,js(n(r*i,-25,t),n(r*29,-25,t),n(r*29,-3,t),n(r*i,-3,t),6,6))}for(let t of[-3.77,3.77]){e.rect(`stone`,n(0,7.62,t),5.2,1.22,.34,r);let i=t+Math.sign(t)*.18;e.add(`inscription`,js(n(-2.51,7.07,i),n(2.51,7.07,i),n(2.51,8.17,i),n(-2.51,8.17,i)));for(let a of[-1,1])e.rect(`stone`,n(a*3.62,7.6,t),1.72,.62,.2,r),e.add(`relief`,js(n(a*2.8,7.33,i),n(a*4.43,7.33,i),n(a*4.43,7.88,i),n(a*2.8,7.88,i)))}for(let t of[-1,1])for(let i of[-1,1]){for(let a of[9.5,14.3,22.1]){let o=t*a,s=i*3.62;e.rect(`masonry`,n(o,-1,s),1.35,16,.65,r),e.rect(`stone`,n(o,6.96,s),1.58,.25,.78,r),e.rect(`stone`,n(o,7.16,s),1.65,.16,.82,r),e.rect(`stone`,n(o,1.35,s),1.52,.23,.78,r)}e.beam(`stone`,n(t*7.5,8.09,i*3.54),n(t*28.8,8.09,i*3.54),.21,.35)}for(let t of[-1,1]){let i=t*(t>0?7.85:8.7),a=t>0?.3:-.85,o=t>0?1:.78,s=(e,t,r)=>n(i+e*o,a+t*o,-5.39+r*o);e.rect(`masonry`,n(i,a+.59,-3.63),2.5*o,2.05*o,.64,r),e.rect(`stone`,n(i,a+.6,-3.87),2.63*o,2.19*o,.24,r),e.rect(`coal`,s(0,.38,.38),1.85*o,1.05*o,.2,r),e.rect(`stone`,s(0,-.15,.46),2.08*o,.31*o,1.5*o,r);for(let t of[-1,1]){e.beam(`stone`,s(t*.94,-.03,0),s(t*.96,.14,.82),.29*o,.39*o),e.beam(`stone`,s(t*.93,.15,.03),s(t*.75,.87,.27),.3*o,.58*o),e.orb(`stone`,s(t*.64,1,.3),.55*o,.4*o,.39*o),e.orb(`stone`,s(t*.51,.87,-.04),.59*o,.26*o,.32*o),e.orb(`coal`,s(t*.53,.94,-.3),.13*o,.075*o,.048*o),e.orb(`stone`,s(t*.91,1.25,.76),.27*o,.24*o,.33*o),e.beam(`stone`,s(t*.19,1.1,.45),s(t*.88,1.46,.61),.23*o);for(let n=0;n<3;n++)e.beam(`stone`,s(t*(.84+.075*n),.8-.23*n,.4),s(t*(1.14+.07*n),1.12-.27*n,1.04),.17*o);e.cap(`stone`,s(t*.73,.44,-.05),.06*o,.13*o,.31*o,9)}e.orb(`stone`,s(0,1.29,.69),.75*o,.38*o,.51*o),e.orb(`stone`,s(0,.87,.09),.83*o,.24*o,.33*o)}function l(e,t,r){return n((i+t)*Math.cos(e),-3+(a+t)*Math.sin(e),r)}for(let t=0;t<25;t++){let n=Cs*t/25+.003,r=Cs*(t+1)/25-.003;for(let i of[-3.45-.12,3.5700000000000003]){e.add(`stone`,js(l(n,-.02,i),l(r,-.02,i),l(r,t===12?1.36:.95,i),l(n,t===12?1.36:.95,i))),e.add(`stone`,js(l(n,.95,i),l(r,.95,i),l(r,.95,Math.sign(i)*3.3000000000000003),l(n,.95,Math.sign(i)*3.3000000000000003)));let a=Math.sign(i)*3.72;e.add(`stone`,js(l(n+.012,.74,a),l(r-.012,.74,a),l(r-.012,.86,a),l(n+.012,.86,a)))}let i=Cs*t/25,a=Cs*(t+1)/25;e.add(`masonry`,As([l(i,0,-3.45-.12),l(i,0,3.5700000000000003),l(a,0,3.5700000000000003),l(a,0,-3.45-.12)],[0,i*1.7,1.4,i*1.7,1.4,a*1.7,0,a*1.7],[0,1,2,0,2,3]))}for(let t of[-1,1]){e.add(`masonry`,js(n(t*i,-25,-3.45),n(t*i,-25,s),n(t*i,-3,s),n(t*i,-3,-3.45),2,6));for(let i=0;i<12;i++)for(let a of[-3.45-.1,3.5500000000000003])e.rect(`stone`,n(t*6.5,-3.48-i*.93,a),.9,.88,.42,r)}e.rect(`stone`,n(0,8.68),58.6,.48,7.6000000000000005,r);for(let t of[-3.37,3.37])for(let i=-28;i<=28;i+=2.8)e.rect(`stone`,n(i,9.620000000000001,t),.33,1.44,.33,r),e.cap(`stone`,n(i,10.41,t),.26,.16,.27,8),e.orb(`stone`,n(i,10.59,t),.185,.21,.185),i<27.9&&(e.beam(`stone`,n(i,10.03,t),n(i+2.8,10.03,t),.17,.19),e.beam(`masonry`,n(i,9.4,t),n(i+2.8,9.4,t),.24,.37));for(let t of[-27,-13,13,27])for(let i of[-2.45,2.45]){let a=e=>n(t,8.93+e,i);e.cap(`stone`,a(.12),.53,.46,.24,8),e.cap(`stone`,a(.33),.37,.29,.18,8),e.cap(`stone`,a(.83),.232,.19,.88,8),e.cap(`stone`,a(1.36),.38,.45,.21,8);for(let a of[-1,1])for(let o of[-1,1])e.rect(`stone`,n(t+a*.235,10.61,i+o*.235),.103,.52,.103,r);e.orb(`gold`,a(1.59),.14,.095,.14),e.cap(`stone`,a(2.01),.51,.24,.25,6),e.cap(`stone`,a(2.21),.145,.068,.19,8),e.orb(`stone`,a(2.37),.074,.103,.074)}for(let t of[-1,1]){let i=ks(n(t*18,8.94,0),r);for(let t of[-1.7,1.7])for(let n of[-1.7,1.7])e.rod(`lacquer`,i(t,0,n),i(t,3.15,n),.16);Rs(e,i,2.83,3.18,1.74,.58)}}function Us(e,t,n,r,i=1.45,a=3.8){let o=n*3.3,s=r,c=e.mobile?6:12,l=e.mobile?12:28,u=[],d=[],f=[];e.rod(`gold`,t(o-i*.54,s+.055,.64),t(o+i*.54,s+.055,.64),.048);for(let e=0;e<=l;e++)for(let r=0;r<=c;r++){let f=r/c,p=e/l,m=(.17*Math.cos(f*Cs*2)+.045*Math.sin(f*Cs*9))*p**5,h=.22*Math.sin(f*Cs*2.8+p*4)*Math.sin(Cs*p*.91);u.push(t(o+(f-.5)*i*(1-.1*p)+n*.32*p*p,s-a*p+m+.14*Math.sin(f*4)*p,.64+h+p*p*.72)),d.push(f,1-p)}for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=e*(c+1)+t;f.push(n,n+1,n+c+1,n+1,n+c+2,n+c+1)}e.add(`banner`,As(u,d,f))}function Ws(e,t){let n=.857,r=5.15,i=Ps(t,.768,n,.55),a=(e,t)=>e(t,-((Math.abs(t)/r)**.82)*1.9-.08);for(let n=0;n<i.length-1;n++){let{A:o}=Ns(t,i[n]),{A:s}=Ns(t,i[n+1]);for(let t of[-1,1]){let i=[],c=[],l=[],u=[];for(let d=0;d<8;d++){let f=e.mobile?4:8,p=f+1,m=i.length,h=.7+.28*(.5+.5*Math.sin(n*11.71+d*31.4));for(let e of[0,1,2]){let l=t*r*(d+(e===0?0:1))/8;for(let t=0;t<=f;t++){let r=t/f,d=.125*Math.max(0,Math.cos(r*2*Cs))**.76,p=a(o,l).lerp(a(s,l),r);p.y+=d+(e===1?.065:e===0?.015:0),i.push(p),c.push(l*.45,n*.55+r*.55);let m=e===2?h*.55:h;u.push(m,m,m)}}for(let e=0;e<2;e++)for(let t=0;t<f;t++){let n=m+e*p+t;l.push(n,n+p,n+1,n+1,n+p,n+p+1)}}let d=As(i,c,l);d.setAttribute(`color`,new K(u,3)),e.add(`glazedRoof`,d),e.beam(`lacquer`,o(t*r,-2.15),s(t*r,-2.15),.38),e.beam(`gold`,o(t*r,-1.91),s(t*r,-1.91),.075),e.add(`masonry`,js(o(t*4.5,-17),s(t*4.5,-17),s(t*4.5,-2.05),o(t*4.5,-2.05),1,3))}e.rod(`tile`,o(0,-.08),s(0,-.08),.13)}let o=Ps(t,n,1,1.05);for(let n=0;n<o.length-1;n++){let{A:r,f:i}=Ns(t,(o[n]+o[n+1])*.5),a=t(o[n]).p.distanceTo(t(o[n+1]%1).p),s=1.32*Math.sin(n*3.11+.66)+.42*Math.sin(n*1.71);for(let[t,n]of[[-3.35,s],[s,3.35]])e.rect(`tread`,r((t+n)*.5,-.18),n-t-.018,.38,a-.012,i);for(let t of[-1,1])e.rect(`masonry`,r(t*3,-3.35),.85,6.35,a+.06,i)}let s=Ps(t,n,1,4.6);for(let n=0;n<s.length;n++){let{A:r,f:i}=Ns(t,s[n]%1);for(let a of[-1,1]){let o=a*3.23;if(e.rect(`stone`,r(o,.49),.32,1,.32,i),e.cap(`stone`,r(o,1.02),.23,.14,.16,8),e.orb(`stone`,r(o,1.18),.145),n<s.length-1){let{A:i}=Ns(t,s[n+1]%1);e.beam(`stone`,r(o,.85),i(o,.85),.143),e.beam(`masonry`,r(o,.41),i(o,.41),.2)}}}for(let[r,i]of[.808,.836,.851,.874,.895,.922,.951,.975].entries()){let{A:a}=Ns(t,i),o=i<n;for(let t of[-1,1]){if(o&&(r===1||t===-1&&r===0))continue;let n=4.6+r%3*.38,i=4.2*t;e.rod(`wood`,a(i,o?-1.82:0),a(i,n+.47),.11),e.rod(`gold`,a(i,n+.3),a(2.48*t,n+.3,.64),.053),e.cap(`gold`,a(i,n+.53),.15,.045,.22),Us(e,a,t,n+.26,o?1.08:1.38,o?2.68:3.08),!o&&r%2==0&&Ls(e,a,i-t*.18,2.5,-.3,.65)}}for(let[n,r,i]of[[.8,-12,.87],[.824,14,1.05],[.87,12,1.15],[.906,-13,.94],[.941,13,.78]]){let{A:a,f:o}=Ns(t,n);zs(e,a(r,-3.5),o,i,1),e.rect(`masonry`,a(r,-12),11*i,17,11*i,o)}}function Gs(e){let t=bs(e);t.inscription=rs(t.stone,`inscription`,e),t.relief=rs(t.stone,`scroll`,e),t.painted=rs(t.turquoise,`scroll`,e);for(let[e,n]of[[`maple`,0x9f3921],[`amberLeaf`,0xb1813e]])t[e]=t.silk.clone(),t[e].color.setHex(n),t[e].side=2;return t}function Ks(e,t,n=`high`,r=!1){return _o(e,t,n,qs,r)}function qs(e,t,n,r){let i=Gs(n),a={value:0},o={value:0},s=[];i.deck.onBeforeCompile=e=>{e.uniforms.moonlit=o,e.vertexShader=`varying vec3 deckPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
deckPoint=position;`),e.fragmentShader=`uniform float moonlit; varying vec3 deckPoint;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float bay=abs(sin((deckPoint.z+.73*deckPoint.x)*.498));
      float edgeLight=smoothstep(.20,.64,bay)*smoothstep(-2.35,1.5,deckPoint.x+.39*sin(deckPoint.z*.32));
      float shaft=smoothstep(.12,.71,.5+.5*sin(deckPoint.z*.97+deckPoint.x*1.81+.85*sin(deckPoint.z*.59)));
      outgoingLight*=mix(.58,1.05,edgeLight);
      outgoingLight+=diffuseColor.rgb*edgeLight*shaft*mix(vec3(1.45,1.00,.51),vec3(.056,.077,.11),moonlit);
      #include <opaque_fragment>
    `)};for(let e of[i.wood,i.lacquer,i.coal,i.gold,i.painted])e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 timberP;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
timberP=position;`),e.fragmentShader=`varying vec3 timberP;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float grain=.5+.5*sin(timberP.y*.39+timberP.z*.32+2.8*sin(timberP.x*1.28+timberP.z*.21));
        float islands=smoothstep(.43,.74,grain*.5+.25+.25*sin(timberP.z*2.9+timberP.x*1.32));
        diffuseColor.rgb*=mix(vec3(.51,.55,.54),vec3(1.07,1.02,.94),islands);
      `)};i.inscription.color.set(0xc2bbaa),i.masonry.onBeforeCompile=e=>{e.vertexShader=`precision highp float;
varying vec3 vMasonry;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMasonry=position;`),e.fragmentShader=`precision highp float;
varying vec3 vMasonry;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      float bank=vMasonry.x*.39+vMasonry.z*.26;
      float washed=.5+.5*sin(bank+.82*sin(bank*1.7+vMasonry.y*.13)+.8*sin(vMasonry.y*.26));
      float wet=smoothstep(.36,.96,washed)*(.62+.38*sin(vMasonry.y*.35+bank*.28));
      diffuseColor.rgb*=mix(vec3(1.,1.,.97),vec3(.38,.56,.47),wet);
    `)},i.paper.onBeforeCompile=e=>{e.uniforms.wickTime=a,e.vertexShader=`precision highp float;
attribute float flamePhase; varying float vWick;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWick=flamePhase;`),e.fragmentShader=`precision highp float;
uniform float wickTime; varying float vWick;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float flame=1.+.063*sin(wickTime*3.4+vWick)+.036*sin(wickTime*8.3+vWick*2.17)+.013*sin(wickTime*16.1+vWick*.63);totalEmissiveRadiance*=flame;`)};for(let e of[`tile`,`masonry`,`stone`])i[e].side=2;i.glazedRoof=i.tile.clone(),i.glazedRoof.vertexColors=!0,i.glazedRoof.roughness=.78;let c=e=>{e.uniforms.moonlit=o,e.fragmentShader=`precision highp float;
uniform float moonlit;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 incident=normalize(vViewPosition);
      vec3 reflected=inverseTransformDirection(reflect(-incident,normal),viewMatrix);
      float edge=pow(1.-clamp(dot(normal,incident),0.,1.),3.4);
      float skyLobe=smoothstep(-.02,.72,reflected.y);
      vec3 keyDirection=normalize(mix(vec3(.41,.31,.88),vec3(-.19,.405,.95),moonlit));
      float sunLobe=pow(max(0.,dot(reflected,keyDirection)),mix(76.,12.,roughnessFactor));
      outgoingLight+=edge*(1.-roughnessFactor*.77)*(skyLobe*mix(vec3(.085,.155,.18),vec3(.025,.055,.096),moonlit)+sunLobe*mix(vec3(.71,.48,.25),vec3(.18,.27,.46),moonlit));
      #include <opaque_fragment>
    `)};i.tile.onBeforeCompile=c,i.glazedRoof.onBeforeCompile=c,i.banner.onBeforeCompile=e=>{e.uniforms.clothTime=a,e.vertexShader=`precision highp float;
uniform float clothTime;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float loose=pow(1.-uv.y,1.6);
      float phase=position.x*.21+position.z*.17+clothTime*2.30;
      transformed.x+=loose*(.29*sin(phase+uv.y*5.)+.11*sin(phase*1.7+uv.x*4.));
      transformed.z+=loose*(.57*sin(phase*.86+uv.y*3.)+.18*cos(phase*1.46+uv.x*6.-uv.y*8.));
      transformed.y+=loose*.12*sin(phase*1.1+uv.x*5.);
    `),e.vertexShader=`varying vec2 vSilkUV;
`+e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
vSilkUV=uv;`),e.fragmentShader=`precision highp float;
varying vec2 vSilkUV;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal=normalize(mix(normal,normalize(cross(dFdx(-vViewPosition),dFdy(-vViewPosition)))*faceDirection,.34));`),e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float silkEdge=min(vSilkUV.x,1.-vSilkUV.x);
      float hem=smoothstep(0.,.012,silkEdge)*smoothstep(.002,.018,vSilkUV.y+.008*sin(vSilkUV.x*241.));
      diffuseColor.a*=.70+.30*hem;
      float sheen=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight+=diffuseColor.rgb*(.054+sheen*.22);
      #include <opaque_fragment>
    `)};let l=[];function u(t,r){l.push(()=>{let a=Ms(e,i,t,s,n===`mobile`);r(a),a.flush()})}u(`Hanging Gallery`,e=>Vs(e,t)),u(`Moon Gate Bridge`,e=>Hs(e,t)),u(`Tiled Courtyard`,e=>Ws(e,t)),u(`Summit Sanctuary`,e=>{let t=xs(202,118,68),n=xs(-.29,0,-.96).normalize(),r=ks(t,n);for(let t=0;t<4;t++){let i=32-t*1.9,a=25-t*1.8;e.rect(`masonry`,r(0,t*.63-.33,-1),i,1.54,a,n),e.rect(`stone`,r(0,t*.63+.42,-1),i+.44,.22,a+.38,n)}for(let t=0;t<8;t++)e.rect(`stone`,r(0,.07+t*.27,13-t*.56),8.1,.42,.74,n);zs(e,r(0,2.53,-1.1),n,2.08,4);for(let t of[-1,1]){let i=r(t*17.5,0,2);e.rect(`masonry`,i.clone().addScaledVector(Ss,-2.6),12.8,5.4,12.8,n),zs(e,i,n,.97,2)}}),l.shift()();let d=0;function f(){l.length&&l.shift()()}function p(){l.length&&!d&&(d=setTimeout(()=>{d=0,f(),p()},110))}if(!r)for(;l.length;)f();return{lanterns:s,lanternFlame:Is,get textureSize(){return i.wood.map.image.width},cancelBuild(){clearTimeout(d)},update(e,t,n,r=0){if(r>.17)for(;l.length;)f();p(),a.value=e,o.value=Number(t),i.paper.emissiveIntensity=t?2.1:.36}}}function Js(e){let t=new Float32Array(2160),n=new Float32Array(720),r=3194,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<720;e++){for(let n=0;n<3;n++)t[e*3+n]=i()*64;n[e]=.35+i()*.95}let a=new p;a.setAttribute(`position`,new me(t,3)),a.setAttribute(`spark`,new me(n,1));let o={tm:{value:0},intensity:{value:.1},rain:{value:0}},s=new Rt(a,new jt({uniforms:o,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float spark;uniform float tm,rain;varying float shine;void main(){
      vec3 drift=vec3(sin(tm*.51+position.z)*.6,tm*(.65-rain*7.),tm*.16);
      vec3 p=mod(position+drift-cameraPosition,64.)-32.+cameraPosition;
      vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(spark*38./max(1.,-mv.z),1.0,6.);shine=spark*(1.-smoothstep(13.,32.,length(p-cameraPosition)));}
    `,fragmentShader:`varying float shine;uniform float intensity,rain;
      void main(){vec2 p=gl_PointCoord-.5;p.x*=1.+3.*rain;float a=max(0.,1.-2.*length(p));gl_FragColor=vec4(mix(vec3(1.8,.94,.28),vec3(.62,.82,.88),rain),a*a*shine*intensity);}
    `}));s.frustumCulled=!1,e.add(s);let c=new Float32Array(330),l=new Float32Array(110),u=new Float32Array(330);for(let e=0;e<110;e++)l[e]=.4+i(),u.set([i(),i(),i()],e*3);let d=new p;d.setAttribute(`position`,new me(c,3).setUsage(y)),d.setAttribute(`spark`,new me(l,1));let f=new Rt(d,new jt({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float spark;varying float light;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mv;gl_PointSize=clamp(spark*13./max(.3,-mv.z),1.,5.);light=spark;}`,fragmentShader:`varying float light;void main(){float d=length(gl_PointCoord-.5);
    gl_FragColor=vec4(1.65,1.07,.36,pow(max(0.,1.-2.*d),1.3)*light*.9);}`}));f.frustumCulled=!1,e.add(f);let m=new V;return(e,t,n)=>{var r;let i=e.state.railProgress,a=e.pose;if(s.visible=!0,o.tm.value=t,o.rain.value=.68*(((r=e.state.realm)==null?void 0:r.pond)||0),o.intensity.value=n?.89:i>1.12?.43:.22,f.visible=s.visible&&n&&e.view===`chase`&&a.speed>3,f.visible){for(let e=0;e<l.length;e++){let n=e*3,r=(u[n]+t*1.72)%1,i=.06+.6*r;m.copy(a.position).addScaledVector(a.forward,-r*a.speed*.34).addScaledVector(a.right,(e%2?.34:-.34)+(u[n+1]-.5)*i-(a.sideSpeed||0)*r*.21),m.y+=.57+(u[n+2]-.5)*i+.18*Math.sin(5.7*r+t+u[n+2]),m.toArray(c,n)}d.attributes.position.needsUpdate=!0}}}var Ys=2*Math.PI,Xs=new V(0,1,0),Zs=(e,t,n)=>new V(e,t,n);function Qs(e,t,n){let r=new p;return r.setAttribute(`position`,new K(e,3)),t.length&&r.setAttribute(`color`,new K(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function $s(e,n,r,i){let a=[.88,.96,.995,1.012,1.035,1.068,1.11,1.146,1.201,1.26,1.39,1.61],o=[],s=[],c=[];for(let e=0;e<a.length;e++)for(let t=0;t<=192;t++){let n=t%192*Ys/192,r=a[e],i=Nt(n,r);o.push(i.x,tt(n,r),i.z);let l=1-L.smoothstep(r,1,1.06),u=L.smoothstep(r,1.15,1.26),d=.72+.21*Math.sin(n*45+r*31)+.18*Math.sin(n*76-r*25);s.push((.122+l*.094-u*.038)*d,(.182-l*.049-u*.062)*d,(.071+l*.022+.021*u)*d);let f=o.length/3-1;e&&t&&c.push(f-192-2,f-1,f,f-192-2,f,f-192-1)}let l=new U({vertexColors:!0,roughness:.94,side:2});l.onBeforeCompile=e=>{e.vertexShader=`varying vec3 turf;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
turf=position;`),e.fragmentShader=`varying vec3 turf;
float soilHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
    vec2 t=turf.xz*4.;vec2 f=fract(t),i=floor(t);f=f*f*(3.-2.*f);
    float m=mix(mix(soilHash(i),soilHash(i+vec2(1,0)),f.x),mix(soilHash(i+vec2(0,1)),soilHash(i+1.),f.x),f.y);
    diffuseColor.rgb*=.73+.45*m+.11*sin(turf.x*.78+sin(turf.z*.44));`)};let u=new v(Qs(o,s,c),l);u.receiveShadow=!0,e.add(u);let d=[],f=[],p=[],m=[],h=[],g=[];function _(e,t,n,r,i=r,a=7){let o=n.clone().sub(t),s=o.length(),c=new N(i,r,s,a).toNonIndexed();c.applyQuaternion(new nt().setFromUnitVectors(Xs,o.normalize())),c.translate(...t.clone().lerp(n,.5).toArray()),e.push(c)}function y(e,t,n){let r=Nt(e,n),i=Zs(r.x,Ie+.85,r.z),a=(e,n,r)=>Zs(i.x+Math.cos(e*Ys/6+.28)*t*n,i.y+t*r,i.z+Math.sin(e*Ys/6+.28)*t*n),o=new N(t*1.16,t*1.23,t*.12,6,1);o.rotateY(.28+Math.PI*.5/6),f.push(o.toNonIndexed().translate(...i.toArray()));for(let e=0;e<6;e++){let n=a(e,.87,.01),r=a(e,.87,.94);_(f,a(e,.87,-.5),a(e,.87,.07),.34*t,.16*t,8),_(h,n,r,t*.058,t*.046,12),_(d,r,a(e+1,.87,.94),t*.07);for(let n=0;n<3;n++)_(d,a(e,.86,.83+.045*n),a(e,.95+.07*n,.86+.05*n),t*.047);if(e%3!=0){_(d,a(e,.86,.37),a(e+1,.86,.37),t*.038),_(d,a(e,.86,.19),a(e+1,.86,.19),t*.021);for(let n=1;n<=8;n++){let r=n/9;_(h,a(e,.86,.15).lerp(a(e+1,.86,.15),r),a(e,.86,.36).lerp(a(e+1,.86,.36),r),t*.009)}}}let s=[],c=[],l=[];for(let e=0;e<6;e++){let n=s.length/3;for(let r=0;r<=10;r++)for(let i=0;i<=22;i++){let o=r/10,u=i/22,d=L.lerp(1.35,.04,o),f=(Math.abs(u-.5)*2)**4,p=.96+o*.44+o*o*.51+(1-o)**2*f*.25,m=a(e,d,p),h=a(e+1,d,p);m.lerp(h,u),m.y+=.016*t*(i%2)*(1-.8*o),s.push(...m.toArray());let g=i%2*.034;c.push(.059+g,.123+g,.128+g);let _=n+r*23+i;r&&i&&l.push(_-22-2,_,_-1,_-22-2,_-22-1,_)}let r=[a(e,1.35,1.21),a(e,.84,1.19),a(e,.41,1.52),a(e,.04,1.91)];for(let e=0;e<r.length-1;e++)_(p,r[e],r[e+1],t*.027);_(p,a(e,1.35,1.19),a(e,1.45,1.29),t*.034,t*.013)}m.push(Qs(s,c,l)),_(p,a(0,0,1.9),a(0,0,2.14),.11*t,.015*t);let u=Nt(e,1.1),g=Zs(u.x,tt(e,1.1)+.12,u.z),v=i.clone(),y=g.clone().sub(v),b=Zs(-y.z,0,y.x).normalize();for(let e=2;e<=19;e++){let t=v.clone().lerp(g,e/19);_(d,t.clone().addScaledVector(b,-1.3),t.clone().addScaledVector(b,1.3),.17,.17,4)}}y(1.32,7.2,.6),y(2.92,5.1,.968),y(-.77,4.8,.969);function b(e,t){return e.x<-235&&e.x>-321&&Math.abs((e.z-148)*.91-(e.x+269)*.42)<8+t}let x=[],S=[],C=[];function w(e,t,r,i,a){let o=Zs(Math.cos(i)*t,0,Math.sin(i)*t),s=n()*Ys,c=[],l=[],u=[];for(let t=0;t<=a;t++){let d=t/a,f=e.clone().addScaledVector(o,d*.24+Math.sin(d*Math.PI)*.11);f.y-=r*d**1.2,f.x+=Math.sin(d*5+s)*.09;let p=(.065+.19*Math.sin(d*Math.PI))*(.5+.7*n());for(let e=0;e<2;e++){let t=e?1:-1;c.push(f.x+Math.cos(i+1.5)*t*p,f.y-.1*e,f.z+Math.sin(i+1.5)*t*p);let r=n();l.push(.046+r*.047+.031*(1-d),.106+r*.074+.045*(1-d),.032+r*.032)}if(t){let e=t*2;u.push(e-2,e-1,e,e-1,e+1,e)}}x.push(...c),S.push(...l);let d=x.length/3-c.length/3;C.push(...u.map(e=>e+d))}for(let e=0;e<42;e++){let t=(Math.floor(e/4)+.28*Math.sin(e*.52))*Ys/11+n()*.19,r=1.023+n()*.093,i=Nt(t,r),a=Zs(i.x,tt(t,r)-.14,i.z),o=4.3+n()**1.6*10;if(b(i,o*.58))continue;let s=a.clone().add(Zs((n()-.5)*1.8,o*.65,(n()-.5)*2));_(d,a,s,o*.068,o*.039,9);for(let e=0;e<8;e++){let t=e*Ys/8+n()*.6,r=o*(.24+.22*n()),i=s.clone().add(Zs(Math.cos(t)*r,o*(.2+.2*n()),Math.sin(t)*r));_(d,s,i,o*.032,o*.008);for(let e=0;e<10;e++){let e=t+(n()-.5)*1.72;w(i.clone().lerp(s,n()*.36).add(Zs(Math.cos(e)*n()*1.65,n()*.65,Math.sin(e)*n()*1.65)),r,o*(.22+.37*n()),e,6)}}}let T=new v(Qs(x,S,C),new U({vertexColors:!0,side:2,roughness:.89}));e.add(T);let E=[];for(let e=0;e<84;e++){let r=Math.floor(e/6),i=r*Ys/14+n()*.24+.13*Math.sin(r*1.98),a=1.075+n()*.095,o=Nt(i,a),s=7+n()**1.6*13,c=s*(1.25+n()*.72);if(b(o,c*.55))continue;let l=new t(c,s,5,3),u=l.attributes.position;for(let e=0;e<u.count;e++)u.setZ(e,Math.sin(u.getX(e)/c*Math.PI)*.15*c+.035*c*Math.sin(e%6));l.rotateY(-i+Math.PI*.5+(n()-.5)*.48),l.translate(o.x,tt(i,a)+s*.5-.51,o.z),E.push(l)}let D=new v(za(E),new rn({map:r,alphaTest:.38,side:2,color:0xc4d3a8}));e.add(D);let O=[[284,61],[325,64],[365,45],[395,34],[418,45],[455,51],[483,46],[505,54],[538,33],[558,31],[579,13],[603,17],[627,27],[646,45],[668,29],[694,23],[719,17],[740,8],[760,12],[786,28],[809,24],[827,25],[842,39],[872,32],[895,39]],A=new k({map:i,vertexColors:!0,side:2});{let t=[],n=[],r=[],i=[];for(let e=0;e<=32;e++)for(let a=0;a<=140;a++){let o=a/140,s=e/32,c=284+o*611,l=0;for(;l<O.length-2&&O[l+1][0]<c;)l++;let u=O[l],d=O[l+1],f=L.lerp(u[1],d[1],(c-u[0])/(d[0]-u[0])),p=.81+2.18*o,m=Math.sin(o*Math.PI)**.48,h=44+(67-f)*1.05+3.2*Math.sin(o*67)+1.72*Math.cos(o*133),g=s<.64?s/.64:(1-s)/.36,_=Math.sin(13*p+s*4)*.045+Math.sin(32*p+g*1.9)*.017,v=Nt(p,1.4+.91*s+.14*Math.sin(p*4.6)+_),y=Ie-34+m*(h+34)*Math.max(0,g)**.81+_*20;t.push(v.x,y,v.z);let b=L.lerp(173,f+4,g);n.push(c/900,1-b/375);let x=.67+.29*g-.049*Math.sin(o*38+s*1.4);r.push(x*.94,x,x*.95);let S=t.length/3-1;a&&e&&i.push(S-140-2,S-1,S,S-140-2,S,S-140-1)}let a=Qs(t,r,i);a.setAttribute(`uv`,new K(n,2));let o=new v(a,A);o.name=`湖岸山脊`,o.userData.flightObstacle=!0,e.add(o)}for(let e=0;e<398;e++){let e=Ys*n(),t=.988+n()*.066,r=Nt(e,t),i=new St(1,1).scale(.35+n()*1.55,.18+n()*.66,.3+n()*.91);i.rotateY(Ys*n()).translate(r.x,tt(e,t)+.07,r.z),g.push(i)}for(let[t,n]of[[d,{color:5325365}],[p,{color:9728837,metalness:.36}],[f,{color:6777696}],[h,{color:7880241}],[m,{vertexColors:!0,side:2}],[g,{color:6910820}]]){let r=new v(za(t),new U({roughness:.82,...n}));r.receiveShadow=!0,(t===f||t===m||t===h)&&(r.userData.flightObstacle=!0,r.name=`临水亭`),e.add(r)}return e=>A.color.setRGB(e?.14:.92,e?.21:.96,e?.34:1)}var ec=Math.PI*2;function tc(e,t,n){let r=new p;return r.setAttribute(`position`,new K(e,3)),r.setAttribute(`color`,new K(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function nc(){let e=[],t=[],n=[];for(let r=0;r<=9;r++)for(let i=0;i<=56;i++){let a=i/56*(ec-.14),o=(.02+r/9*.98)*(1+.045*Math.sin(a*5));e.push(o*Math.cos(a),.078*o*o+.036*Math.sin(a*5.3)*o*o+.016*Math.cos(a*11)*o,o*Math.sin(a));let s=.048*Math.max(0,Math.cos(a*16))**12*(1-o*.69)+.025*o;t.push(.052+s,.194+s+.12*(1-o),.082+s*.5);let c=e.length/3-1;i&&r&&n.push(c-1,c-56-2,c,c,c-56-2,c-56-1)}return tc(e,t,n)}function rc(){let e=[],t=[],n=[];for(let r=0;r<3;r++)for(let i=0;i<9-r;i++){let a=i*ec/(9-r)+r*.42,o=e.length/3;for(let i=0;i<=8;i++)for(let s=0;s<=4;s++){let c=i/8,l=s/4*2-1,u=Math.sin(Math.PI*c)**.78,d=.035+(1-r*.25)*(.68*c+.11*Math.sin(c*Math.PI))+.07*l*l*u,f=u*l*(.21-r*.026);e.push(Math.cos(a)*d-Math.sin(a)*f,.1+c*(.38+r*.12)+c*c*.06+l*l*u*.085,Math.sin(a)*d+Math.cos(a)*f);let p=c*c*(.74-r*.07)+Math.abs(l)*.09;t.push(1-.12*p,.7-.56*p,.65-.3*p);let m=o+i*5+s;i&&s&&n.push(m-1,m-4-2,m,m,m-4-2,m-4-1)}}return tc(e,t,n)}function ic(e,t,n,r){let i=new Ut(t,r,n.length),a=new Ot;n.forEach(([e,t,n,r,o],s)=>{a.position.set(e,t,n),a.rotation.y=o,a.scale.setScalar(r),a.updateMatrix(),i.setMatrixAt(s,a.matrix)}),e.add(i)}function ac(e){let t=new Mt,n=[],r=[],i=[],a=[],o=[],s=new rt;s.moveTo(-2,.24),s.quadraticCurveTo(-1.62,-.37,0,-.31),s.quadraticCurveTo(1.72,-.25,2.23,.49),s.quadraticCurveTo(2.07,.53,1.85,.39),s.quadraticCurveTo(.12,.095,-1.51,.32),s.closePath();let c=new Oe(s,{depth:.68,curveSegments:12,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.062}),l=new Ot;for(let e=0;e<44;e++){let t=.976+.14*(e*.61803398875%1),s=dt(t),u=(e%2?1:-1)*(6.8+(e*.3127%1)**1.4*25);if(l.position.copy(s.p).addScaledVector(s.right,u),l.position.y=Ie+.14,bt(l.position.x,l.position.z)>.93)continue;l.rotation.y=e*.74,l.updateMatrix();let d=l.matrix.clone();n.push(c.clone().applyMatrix4(d)),n.push(new N(.033,.051,2.12,6).toNonIndexed().translate(1.18,1.19,.34).applyMatrix4(d)),r.push(new N(.029,.028,1.33,6).rotateZ(Math.PI/2-.085).translate(.64,2.15,.34).applyMatrix4(d));for(let t=0;t<2;t++){let n=new V(.13+t*.56,1.7+t*.105,.34);i.push(new ft(.23,14,11).scale(1,1.23,1).translate(...n.toArray()).applyMatrix4(d));for(let e of[-.245,.245])r.push(new N(.112,.115,.07,10).translate(n.x,n.y+e,n.z).applyMatrix4(d));let s=n.applyMatrix4(d);a.push(s.x,s.y,s.z),o.push(1.8);for(let t=0;t<4;t++)a.push(s.x+.13*Math.sin(e+t),Ie+.03,s.z+(t-1.5)*.4),o.push(.8-t*.08)}}let u=new U({color:4597796,roughness:.8}),d=new U({color:0xc48b49,roughness:.46,metalness:.37});t.add(new v(za(n),u),new v(za(r),d));let f=new U({color:0xffb44d,emissive:0xff6e1b,emissiveIntensity:2.7,roughness:.9});t.add(new v(za(i),f));let m=new p;m.setAttribute(`position`,new K(a,3)),m.setAttribute(`size`,new K(o,1));let h=new jt({transparent:!0,blending:2,depthWrite:!1,vertexShader:`attribute float size;varying float surface;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);surface=step(size,1.);
    gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size*620./max(1.,-mv.z),2.,85.);}`,fragmentShader:`varying float surface;void main(){vec2 p=gl_PointCoord-.5;p.y*=1.+surface*2.6;
    float r=dot(p,p);float a=max(0.,exp(-r*19.)-.014)*(.17+.24*surface);
    gl_FragColor=vec4(1.66,.59,.12,a);}`}),g=new Rt(m,h);return g.renderOrder=3,t.add(g),e.add(t),e=>{f.emissiveIntensity=e?2.7:.025,g.visible=!!e}}function oc(e,t,n){let r=83711,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=new Mt;e.add(a),a.name=`LotusLake`;let o=[],s=[],c=[],l=[],u=[];for(let e=0;e<220;e++){let t=.957+i()*.15,n=dt(t),r=(e%2?1:-1)*(2.3+i()**1.35*48),a=n.p.clone().addScaledVector(n.right,r);for(let e=0;e<3;e++){let t=a.x+(i()-.5)*3.6,n=a.z+(i()-.5)*3.6;if(!(bt(t,n)>.985)&&(o.push([t,Ie+.028+i()*.08,n,.43+i()*.92,i()*ec]),e===0&&i()<.69)){let e=.7+i()*1.05;s.push([t,Ie+e,n,.55+i()*.65,i()*ec]),c.push(new N(.024,.03,e,5).translate(t,Ie+e*.5,n))}}if(e%11==0&&Math.abs(r)>9&&bt(a.x,a.z)<.9){let e=Ie+.7;u.push(new ft(1,12,6).scale(2.35,.35,.65).translate(a.x,Ie+.04,a.z)),l.push([a.x,e,a.z,.34,0])}}let f=new U({vertexColors:!0,side:2,roughness:.66});ic(a,nc(),o,f),ic(a,rc(),s,f);let m=new Mt;m.scale.y=-.91,m.position.y=Ie*1.91,a.add(m);let h=new k({color:9790056,side:2});ic(m,rc(),s,h),c.length&&a.add(new v(za(c),new U({color:5076300,roughness:.77})));let g=ac(a),_=new Mt;a.add(_),u.length&&_.add(new v(za(u),new U({color:5454373,roughness:.71}))),ic(_,new ft(1,12,8).scale(1,1.38,1),l,new U({color:0xffbd61,emissive:0xff7b20,emissiveIntensity:2}));let y=$s(a,i,t.userData.willow,t),b={coverage:{value:1},reflection:{value:t},shoreAngle:{value:n},tm:{value:0},night:{value:0},feet:{value:new V},dir:{value:new d},wake:{value:0}},x=[],S=[];x.push(Y.x,Ie,Y.z);for(let e=0;e<=192;e++){let t=Nt(e/192*ec,1.018);x.push(t.x,Ie,t.z),e&&S.push(0,e+1,e)}let C=new p;C.setAttribute(`position`,new K(x,3)),C.setIndex(S);let w=new v(C,new jt({uniforms:b,depthWrite:!0,side:2,vertexShader:`varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 wp;uniform sampler2D reflection;uniform float coverage,shoreAngle,tm,night,wake;uniform vec3 feet;uniform vec2 dir;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){vec2 p=wp.xz;vec3 v=normalize(cameraPosition-wp);
        float dist=length(cameraPosition-wp);
        float wav=sin(p.x*2.1+p.y*.68+tm*1.3+2.*noise(p*.67))*.52+sin(p.y*6.1-p.x*.78-tm*2.+noise(p*.4))*.20;
        float fine=noise(p*4.+tm*.21)-.5;
        float damp=mix(1.,.27,smoothstep(15.,95.,dist));
        vec3 n=normalize(vec3((.053*wav+.027*fine)*damp,1.,(.038*sin(p.x*.72+p.y*3.2+tm+noise(p)*2.)+.018*fine)*damp));
        float f=.10+.82*pow(1.-max(0.,dot(n,v)),3.);
        vec3 refl=reflect(-v,n);
        vec2 skyUV=vec2(.5+.47*sin(atan(refl.x,refl.z)-shoreAngle),clamp(.59+asin(refl.y)/1.34,.003,.994));
        vec3 reflected=texture2D(reflection,skyUV).rgb;
        vec3 col=mix(vec3(.012,.076,.065)*(.76+.55*noise(p*.12)),reflected*.61,f*.87);
        col+=vec3(.96,.65,.26)*pow(max(0.,dot(refl,normalize(vec3(-.85,.19,-.42)))),290.)*.32;
        col=mix(col,col*vec3(.13,.24,.37),night);
        vec2 dp=p-feet.xz;float aft=-dot(dp,dir),across=abs(dot(dp,vec2(-dir.y,dir.x)));
        float wedge=abs(across-aft*.30-.12);
        float foam=exp(-wedge*(5.5-.14*clamp(aft,0.,16.)))*smoothstep(0.,.5,aft)*(1.-smoothstep(2.,14.,aft))*wake;
        col+=vec3(.57,.79,.77)*foam*(.22+.65*noise(p*8.+tm));
        float farFog=.25*smoothstep(95.,380.,distance(wp,cameraPosition));
        gl_FragColor=vec4(mix(col,mix(vec3(.43,.55,.51),vec3(.052,.082,.13),night),farFog),1.);
      }`}));return a.add(w),(e,t,n)=>{let r=e.pose;b.tm.value=t,b.night.value=+n,_.visible=!!n,g(n),y(n),b.feet.value.copy(r.position),b.dir.value.set(r.forward.x,r.forward.z).normalize(),b.wake.value=(1-L.smoothstep(Math.abs(r.position.y-Ie),.55,2.7))*L.smoothstep(r.speed,1,17)}}var sc=2*Math.PI;function cc(e,t,n){let r=new rt,i=(e,t)=>[e*Math.cos(t),e*Math.sin(t)];for(let e=0;e<n;e++)for(let[a,o]of[[0,t],[.18,t],[.27,t*1.057],[.57,t*1.057],[.67,t],[1,t]]){let[t,s]=i(o,(e+a)*sc/n);e===0&&a===0?r.moveTo(t,s):r.lineTo(t,s)}let a=new De;a.absarc(0,0,e,0,sc,!0),r.holes.push(a);let o=new Oe(r,{depth:t*.074,bevelEnabled:!0,bevelThickness:.075,bevelSize:.065,bevelSegments:2,curveSegments:48});return o.center(),o}function lc(e,t,n,r,i){let a=new Mt,o=[],s=[];a.add(new v(cc(e*.78,e,t),n));for(let t of[.79,.84,.96,.987])o.push(new ht(e*t,e*.005,5,128).translate(0,0,e*.044));for(let n=0;n<t*2;n++){let r=n*sc/(t*2),i=n%5==0,a=new Kt(e*.009,e*(i?.087:.044),e*.012);if(a.translate(0,e*.899,e*.045).rotateZ(r),(i?o:s).push(a),n%4==0){let t=new ft(e*.014,8,5);t.translate(0,e*.955,e*.047).rotateZ(r),o.push(t)}}for(let[e,t]of[[o,r],[s,i]]){let n=new v(za(e),t);a.add(n);let r=n.clone();r.rotation.y=Math.PI,a.add(r)}return a}function uc(e,n){let r=new pt().copy(new t(1,1)),i=[],a=[],o=[],s=19713,c=()=>(s=Math.imul(1664525,s)+0x3c6ef35f>>>0)/4294967296;for(let e of n)for(let t=0;t<9;t++)i.push(e.x+(c()-.5)*37,e.y+(c()-.5)*9,e.z+(c()-.5)*30),a.push(29+c()*42,12+c()*16),o.push(c()*32);r.setAttribute(`origin`,new Re(new Float32Array(i),3)),r.setAttribute(`extent`,new Re(new Float32Array(a),2)),r.setAttribute(`seed`,new Re(new Float32Array(o),1)),r.instanceCount=o.length;let l={clock:{value:0},night:{value:0}},u=new jt({transparent:!0,depthWrite:!1,uniforms:l,vertexShader:`attribute vec3 origin;attribute vec2 extent;attribute float seed;uniform float clock;
      varying vec2 tex;varying float phase;void main(){tex=uv;phase=seed;
        vec4 mv=viewMatrix*vec4(origin+vec3(sin(clock*.062+seed)*3.,0.,cos(clock*.07+seed)*1.6),1.);
        mv.xy+=position.xy*extent;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec2 tex;varying float phase;uniform float clock,night;
      float h(vec2 p){return fract(sin(dot(p,vec2(71.7,113.9)))*43758.5453);}
      float noise(vec2 a){vec2 p=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(p),h(p+vec2(1,0)),f.x),mix(h(p+vec2(0,1)),h(p+1.),f.x),f.y);}
      void main(){vec2 p=tex*vec2(4.,2.9)+phase;p.x+=clock*.033;
        float mist=.54*noise(p)+.28*noise(p*2.1)+.13*noise(p*4.1)+.05*noise(p*8.4);
        float edge=dot(2.*tex-1.,2.*tex-1.);
        float alpha=smoothstep(.04,.54,mist-.53*edge);
        vec3 light=mix(vec3(.39,.51,.53),vec3(1.19,1.03,.80),clamp(tex.y*.64+mist*.55,0.,1.));
        gl_FragColor=vec4(light*mix(vec3(1.),vec3(.16,.22,.35),night),alpha*.54);}`}),d=new v(r,u);return d.frustumCulled=!1,e.add(d),l}function dc(e,t){let n=[],r=[],i=[],a=[],o=[[.95,.04],[1.06,-.04],[1.01,-.14],[.91,-.18],[.96,-.28],[.79,-.36],[.76,-.45],[.58,-.5]];for(let s=0;s<o.length;s++){let[c,l]=o[s];for(let o=0;o<=27;o++){let u=o%27*sc/27,d=c*(1+.13*Math.sin(u*3+t)+.09*Math.cos(u*5-t)+.045*Math.sin(u*11+.3*s)),f=l*.34,p=Math.cos(u)*d*.65+f,m=Math.sin(u)*d*.39+l*.16,h=l+.031*Math.sin(u*3+.4*s+t)+.027*Math.cos(u*6-t);n.push(p*e,h*e,m*e);let g=(.5+.5*Math.sin(u*4+t))*(s<2?.32:.08);if(r.push(.62-g*.65,.62-g*.32,.55-g*.48),i.push(o/27*6,1+l*4),s&&o){let e=s*28+o;a.push(e-27-2,e-27-1,e-1,e-27-1,e,e-1)}}}let s=n.length/3;n.push(0,.065*e,0),r.push(.52,.56,.44),i.push(3,1.5);for(let e=0;e<27;e++)a.push(s,e+1,e);let c=new p;return c.setAttribute(`position`,new K(n,3)),c.setAttribute(`color`,new K(r,3)),c.setAttribute(`uv`,new K(i,2)),c.setIndex(a),c.computeVertexNormals(),c}function fc(e,t){let r=new Mt;e.add(r);let i=new U({color:9467456,metalness:.72,roughness:.39}),a=new U({color:0xffda89,metalness:.68,roughness:.28,emissive:5453073,emissiveIntensity:.3}),o=new U({color:3559241,metalness:.53,roughness:.49});i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 castPos;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
castPos=position;`),e.fragmentShader=`varying vec3 castPos;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      float a=atan(castPos.y,castPos.x), r=length(castPos.xy);
      float groove=sin(r*27.+sin(a*83.)*.14)*.5+.5;
      float age=sin(a*29.+sin(a*79.)+r*.9)*sin(r*11.-a*8.);
      diffuseColor.rgb*=.67+.32*groove;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.17,.13),smoothstep(.60,1.,age)*.63);`)};let s=[],c=[],l=new U({color:5465448,roughness:.82,metalness:.14}),u=new U({map:t,vertexColors:!0,roughness:.92,side:2});function d(e,t){let n=[],r=[],i=-t*.4,o=new v(dc(t,t*.37),u);o.position.set(0,-1.74*t,i),e.add(o);for(let e of[-1,1]){let a=e*t*.22;n.push(new N(t*.075,t*.17,t*1.53,8).translate(a,-t*.87,i));for(let e=0;e<3;e++)n.push(new N(t*(.21-e*.027),t*(.24-e*.027),t*.075,8).translate(a,-t*(1.69-e*.079),i)),r.push(new N(t*.084,t*.091,t*.038,8).translate(a,-t*(.21+e*.12),i))}let s=new Kt(t*.65,t*.12,t*.19);s.translate(0,-t*.12,i),n.push(s);let c=new ht(t*.145,t*.042,9,48);c.translate(0,0,i+.01),r.push(c),e.add(new v(za(n),l),new v(za(r),a))}for(let[e,t,l,u,f,p,m]of[[1.155,12,0,1.3,-.23,.14,49],[1.19,22,-26,4,.58,-.094,63],[1.215,10,0,1.2,.29,-.26,54],[1.23,29,31,-4,-.56,.081,72],[1.254,15,0,1.5,-.38,.18,59],[1.276,36,-39,5,.95,.071,84],[1.29,12,0,1.7,.35,-.23,55],[1.31,29,35,2,-.37,.11,67]]){let h=dt(e),g=new Mt;g.position.copy(h.p).addScaledVector(h.right,l),g.position.y+=u,g.lookAt(g.position.clone().sub(h.forward)),g.rotateY(f),g.rotateX(f*.54),r.add(g);let _=lc(t,m,i,a,o);if(g.add(_),s.push({disk:_,rate:p}),l!==0){d(g,t),c.push(g.localToWorld(new V(0,-t*1.61,-t*.4)));let e=[],r=[];for(let r=0;r<8;r++){let i=r*sc/8;for(let r of[-1,1]){let a=new n([new V(t*.14,0,0),new V(t*.38,r*t*.075,0),new V(t*.61,r*t*.19,t*.014),new V(t*.79,r*t*.205,0)]);e.push(new $e(a,13,t*.019,7,!1).rotateZ(i))}}_.add(new v(za(e),i));for(let e of[.12,.18,.4,.62])r.push(new ht(t*e,t*(e<.2?.025:.009),8,96));let s=new N(t*.11,t*.14,t*.75,24);s.rotateX(Math.PI/2),r.push(s),_.add(new v(za(r),a));let l=[],u=[];for(let e of[-1,1]){let n=e*t*.379;l.push(new ht(t*.09,t*.009,6,48).translate(0,0,n)),l.push(new ht(t*.049,t*.006,6,40).translate(0,0,n));let r=new ft(t*.038,12,8).scale(1,1,.52).translate(0,0,n);u.push(r);for(let e=0;e<8;e++){let r=sc*e/8,i=Math.cos(r)*t*.071,a=Math.sin(r)*t*.071;u.push(new ft(.01*t,6,4).scale(1,1,.67).translate(i,a,n))}}_.add(new v(za(l),o),new v(za(u),i))}else{let e=new v(new ht(t*1.155,t*.027,8,128),o);e.rotation.x=.57,g.add(e)}}let f=uc(r,c);return r.name=`CelestialArmillary`,(e,t,n)=>{f.clock.value=t,f.night.value=+n;for(let{disk:e,rate:n}of s)e.rotation.z=t*n}}var pc=new V(-1380,-1140,885),mc=new V(-.45,.84,.29).normalize();function hc(e,t,n){let r={surface:{value:t},space:n,lightDir:{value:mc}},i=new v(new ft(1325,112,72),new jt({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 tc;varying vec3 surfaceN;varying vec3 wp;
      void main(){tc=uv;surfaceN=normalize(mat3(modelMatrix)*normal);
        vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec2 tc;varying vec3 surfaceN;varying vec3 wp;uniform sampler2D surface;uniform vec3 lightDir;uniform float space;
      void main(){vec3 n=normalize(surfaceN),v=normalize(cameraPosition-wp);
        float sun=dot(n,lightDir),day=smoothstep(-.16,.36,sun);
        vec3 albedo=texture2D(surface,tc).rgb;
        vec3 c=albedo*(.045+day*(.43+.81*max(0.,sun)));
        float rim=pow(1.-max(0.,dot(v,n)),3.8);
        c+=vec3(.052,.29,.60)*rim*(.21+.96*day);
        // The surface resolves through blue haze before the upper sky darkens.
        gl_FragColor=vec4(c,smoothstep(.22,.92,space));}`}));i.position.copy(pc),i.rotation.set(1.15,1.94,.47),i.renderOrder=-811,e.add(i);let a=new v(new ft(1340,112,72),new jt({uniforms:r,side:1,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec3 n;varying vec3 wp;void main(){n=normal;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 n;varying vec3 wp;uniform float space;uniform vec3 lightDir;
      void main(){vec3 normal=normalize(n);float edge=pow(clamp(1.+dot(normal,normalize(cameraPosition-wp)),0.,1.),27.);
        float day=smoothstep(-.14,.56,dot(normal,lightDir));gl_FragColor=vec4(.08,.60,1.30,edge*smoothstep(.28,.91,space)*(.14+.77*day));}`}));return a.position.copy(pc),a.renderOrder=-810,e.add(a),e=>{i.visible=a.visible=e}}async function gc(e){var t;let n=new qe,[r,i,a,o,s]=await Promise.all([`hills`,`orbit`,`marsh`,`ocean-world`,`willow-grove`].map(e=>{var t;return n.loadAsync(((t=document.getElementById(`sky-`+e))==null?void 0:t.textContent.trim())||new URL(`art/`+e+`.webp`,document.baseURI).href)}));for(let e of[r,i,a,o,s])e.colorSpace=Ue;a.userData.willow=s,o.wrapS=j;let c=(t=e.userData).orbitalExposure??(t.orbitalExposure={value:0}),l={hills:{value:r},galaxy:{value:i},space:c,night:{value:0},sunDir:{value:mc},globe:{value:pc}},u=hc(e,o,l.space),d=new v(new ft(1800,40,24),new jt({uniforms:l,side:1,depthWrite:!1,depthTest:!1,vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;uniform sampler2D hills,galaxy;uniform float space,night;uniform vec3 sunDir,globe;
      float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      float stars(vec3 d,float freq,float cutoff){
        vec3 p=d*freq,cell=floor(p),b=fract(p);
        vec3 offset=vec3(hash(cell+.6),hash(cell+13.7),hash(cell+21.1))*.6+.2;
        return (1.-smoothstep(.06,.31,length(b-offset)))*step(cutoff,hash(cell));
      }
      void main(){vec3 d=normalize(ray);float lon=atan(d.x,d.z),pitch=asin(clamp(d.y,-1.,1.));
        float u=fract(.553-lon/6.2831853),v=.46+pitch/1.22;
        float x=.14+u*.86;
        vec3 land=texture2D(hills,vec2(x,clamp(v,.005,.995))).rgb;
        if(u>.837){vec3 next=texture2D(hills,vec2(x-.86,clamp(v,.005,.995))).rgb;
          land=mix(land,next,smoothstep(.837,1.,u));}
        land=mix(land,vec3(.37,.54,.68),smoothstep(.80,1.04,v));
        land=mix(land,vec3(.43,.53,.56),1.-smoothstep(-.36,.09,v));
        land*=mix(vec3(1.),vec3(.11,.18,.32),night);

        float dots=stars(d,263.,.987)+.43*stars(d,518.,.966);
        vec3 skyColor=vec3(.0016,.0024,.007)+dots*vec3(.82,.91,1.);
        // Only the upper, star-filled part of the reference is projected.
        // This finite patch occurs once on the celestial sphere. It contains
        // neither source horizon nor sun. The spherical star field fills its perimeter.
        vec3 north=normalize(vec3(-.65,.49,.62));
        vec3 east=normalize(cross(vec3(0.,1.,0.),north)),zenith=cross(north,east);
        float within=dot(north,d);vec2 tangentUV=vec2(dot(d,east),dot(d,zenith))/max(.12,within);
        vec2 uv=vec2(.5+.38*tangentUV.x,.773+.36*tangentUV.y);
        float mask=smoothstep(0.,.10,uv.x)*(1.-smoothstep(.89,1.,uv.x))
          *smoothstep(.53,.64,uv.y)*(1.-smoothstep(.97,1.,uv.y))*smoothstep(.14,.41,within);
        skyColor+=texture2D(galaxy,clamp(uv,vec2(.004,.54),vec2(.996,.996))).rgb*mask*1.29;
        float s=length(sunDir-d);
        skyColor+=vec3(1.78,1.44,.97)*(1.-smoothstep(.012,.015,s)) + vec3(.40,.24,.11)*exp(-s*22.);
        vec3 moonDir=normalize(vec3(-.66,.39,-.43));
        float m=length(d-moonDir);land+=night*(dots*vec3(.7,.82,1.)*smoothstep(.03,.41,d.y)
          +vec3(.77,.87,1.)*(.85*(1.-smoothstep(.019,.021,m))+.11*exp(-m*16.)));
        // Anchor the atmospheric bands to the true tangent of the ocean
        // sphere. A ray grazing it stays blue much longer than one pointed
        // at the zenith. The narrowing band follows the horizon in a turn.
        vec3 toGlobe=globe-cameraPosition;
        float radius=1325./max(1326.,length(toGlobe));
        float limb=sqrt(1.-radius*radius)-dot(d,normalize(toGlobe));
        float rise=smoothstep(.0,.56,space);
        float depth=max(0.,limb)/max(radius,.23);
        float column=exp(-depth*mix(1.02,6.8,space*space*space));
        float sunset=exp(-depth*6.)*(1.-smoothstep(.14,.68,space));
        float sunward=pow(max(0.,dot(d,sunDir)),4.);
        vec3 daylight=vec3(.039,.196,.58)*column+sunward*vec3(.106,.162,.243);
        daylight+=vec3(.76,.41,.17)*sunset;
        vec3 moonlight=vec3(.014,.056,.158)*column+vec3(.069,.041,.111)*sunset;
        vec3 haze=mix(daylight,moonlight,night);
        float fade=smoothstep(.35,1.,space);
        float starsAt=smoothstep(.14,.92,space+min(.11,depth*.15));
        vec3 color=mix(land,haze*(1.-fade)+skyColor*starsAt,rise);
        color+=vec3(.026,.23,.58)*exp(-abs(limb)*mix(5.,64.,fade))*smoothstep(.30,.86,space);
        gl_FragColor=vec4(color,1.);
      }`}));d.renderOrder=-900,d.frustumCulled=!1,e.add(d);let f=(e,t,n,r)=>{var i;let a=e.pose.position,o=((i=e.state.realm)==null?void 0:i.space)??_t(a);return l.space.value=o,l.night.value=+r,u(o>1e-5),d.position.copy(t.position),o};return f.marsh=a,f.shoreAngle=-1.1,f}function _c(){let e=[],t=[],n=[];for(let r=0;r<=12;r++){let i=r/12,a=.42*i,o=.13*Math.sin(Math.PI*i)**.78;for(let s=0;s<=6;s++){let c=s/3-1;if(e.push(o*c,a+.021*c*c,.07+.31*i*i+.065*(1-c*c)*Math.sin(Math.PI*i)),t.push(s/6,i),r&&s){let e=r*7+s;n.push(e-8,e-7,e-1,e-7,e,e-1)}}}let r=new p;return r.setAttribute(`position`,new K(e,3)),r.setAttribute(`uv`,new K(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function vc(e,t){return new s({color:e,emissive:t,emissiveIntensity:.66,metalness:.12,roughness:.22,clearcoat:.8,iridescence:.25,side:2})}function yc(){let e=new Mt;for(let[t,n,r,i,a]of[[8,1,.13,0,vc(8250060,2653813)],[6,.81,-.25,.07,vc(0xb8f5c3,5737593)]]){let o=Array.from({length:t},(e,a)=>_c().scale(n,n,n).rotateX(r).rotateY((a+.36)*Math.PI*2/t).translate(0,i,0));e.add(new v(za(o),a))}let t=new v(new ft(.134,20,14),vc(0xffffc5,0xe4a24f));t.position.y=.28,e.add(t);let n=new v(new ft(.145,15,9),vc(4615267,1396546));return n.scale.y=.48,e.add(n),e}function bc(){let e=new Mt,t=[];for(let[e,n]of[[-.38,.008],[-.12,.14],[.06,.18],[.31,.072],[.46,.005]])t.push(new d(n,e));let n=new v(new Gt(t,7),vc(0x9deaff,5610186));e.add(n);let r=new U({color:0xf9d18a,metalness:.65,roughness:.25,emissive:0xa8762e,emissiveIntensity:.72}),i=[];for(let e of[-.67,.67])i.push(new ht(.265,.014,7,64).scale(1,1.27,1).rotateY(e).rotateZ(.23));return e.add(new v(za(i),r)),e}function xc(e){let n={lotus:yc(),star:bc()},r=new jt({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*1.5*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 v;void main(){float r=length(v);float ray=exp(-18.*abs(v.x))*exp(-5.*abs(v.y))+exp(-32.*abs(v.y))*exp(-6.*abs(v.x));float a=exp(-r*r*9.)*.29+ray*.30;gl_FragColor=vec4(.74,1.,.88,a*(1.-smoothstep(.65,1.,r)));}`}),i=new t(1,1),a=kt.map(t=>{let a=n[t.kind].clone();a.name=t.name;let o=new v(i,r);return o.position.y=.15,a.add(o),e.add(a),a}),o=new V,s=new V;return(e,t,n)=>{let{collectedIds:r=[]}=e.state;o.copy(e.pose.position),o.y+=.88,o.sub(n.position);let i=o.length();o.normalize();for(let l=0;l<a.length;l++){var c;let u=kt[l],d=a[l],f=u.position.distanceTo(e.pose.position);if(d.visible=f<185&&!r.includes(u.id),!d.visible)continue;d.position.copy(u.position);let p=(c=e.pickupOffset)==null?void 0:c.call(e,u.id);p&&d.position.add(p),d.position.y+=.085*Math.sin(t*2+l);let m=1+.65*L.smoothstep(f,6,32);if(f<9&&e.view===`chase`){s.subVectors(d.position,n.position);let e=s.dot(o);if(e>0&&e<i+.45){let t=s.addScaledVector(o,-e).length(),n=1-L.smoothstep(e,i-.35,i+.45),r=1-L.smoothstep(t,.6,1.55);m*=1-.88*n*r}}d.rotation.y=t*.64+l,d.scale.setScalar(m)}}}function Sc(e,t){let{p:n,forward:r}=dt(Vt),i=new Mt;i.name=`落星台`,i.position.copy(n),i.rotation.y=Math.atan2(r.x,r.z),e.add(i);let a=new U({color:7903898,roughness:.43,metalness:.24,map:t}),o=new U({color:0xcba968,metalness:.68,roughness:.31,emissive:0x9a6627,emissiveIntensity:.39}),s=new U({color:0x9fdbdd,metalness:.27,roughness:.22,emissive:4686730,emissiveIntensity:.72}),c=[],l=[],u=[];c.push(new N(12.5,12.1,.7,64).translate(0,-.35,0),new N(12.1,10.9,.95,64).translate(0,-1.17,0));for(let[e,t]of[[12.32,-.34],[11.42,-1.28],[10.8,.025],[6.9,.027],[1.85,.028]])l.push(new ht(e,.041,6,120).rotateX(Math.PI/2).translate(0,t,0));for(let e=0;e<48;e++){let t=e*Math.PI/24;l.push(new Kt(.045,.025,e%4==0?.8:.34).translate(0,.03,10.25).rotateY(t))}for(let e of[-2.1,-1.39,-.72,0,.72,1.39,2.1]){let t=11.5*Math.sin(e),n=11.5*Math.cos(e),r=Math.abs(e)<.2?4.1:1.8;c.push(new N(.48,.7,.3,8).translate(t,.15,n),new N(.18,.35,r,8).translate(t,r*.5+.3,n)),l.push(new ht(.26,.045,6,24).rotateX(Math.PI/2).translate(t,r+.26,n)),u.push(new M(.32).scale(1,1.7,1).translate(t,r+.74,n))}for(let[e,t]of[[c,a],[l,o],[u,s]]){t.transparent=!0,t.alphaTest=.001;let r=new v(za(e.map(e=>e.index?e.toNonIndexed():e)),t);i.add(r),r.onBeforeRender=(e,r,i)=>{t.opacity=1-L.smoothstep(i.position.distanceTo(n),250,435)}}}function Cc(e){let t=new Map,n=new Map,r=e.clone();return wc(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function wc(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)wc(e.children[r],t.children[r],n)}var Tc=class extends ut{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new jc(e)}),this.register(function(e){return new Mc(e)}),this.register(function(e){return new Nc(e)}),this.register(function(e){return new Hc(e)}),this.register(function(e){return new Uc(e)}),this.register(function(e){return new Wc(e)}),this.register(function(e){return new Fc(e)}),this.register(function(e){return new Ic(e)}),this.register(function(e){return new Lc(e)}),this.register(function(e){return new Rc(e)}),this.register(function(e){return new Ac(e)}),this.register(function(e){return new zc(e)}),this.register(function(e){return new Pc(e)}),this.register(function(e){return new Vc(e)}),this.register(function(e){return new Bc(e)}),this.register(function(e){return new Oc(e)}),this.register(function(e){return new Gc(e,$.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Gc(e,$.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Kc(e)})}load(e,t,n,r){let a=this,o;if(this.resourcePath!==``)o=this.resourcePath;else if(this.path!==``){let t=i.extractUrlBase(e);o=i.resolveURL(t,this.path)}else o=i.extractUrlBase(e);this.manager.itemStart(e);let s=function(t){r?r(t):console.error(t),a.manager.itemError(e),a.manager.itemEnd(e)},c=new Ee(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType(`arraybuffer`),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(n){try{a.parse(n,o,function(n){t(n),a.manager.itemEnd(e)},s)}catch(e){s(e)}},n,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===qc){try{a[$.KHR_BINARY_GLTF]=new Xc(e)}catch(e){r&&r(e);return}i=JSON.parse(a[$.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Sl(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case $.KHR_MATERIALS_UNLIT:a[t]=new kc;break;case $.KHR_DRACO_MESH_COMPRESSION:a[t]=new Zc(i,this.dracoLoader);break;case $.KHR_TEXTURE_TRANSFORM:a[t]=new Qc;break;case $.KHR_MESH_QUANTIZATION:a[t]=new $c;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Ec(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Dc(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var $={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Oc=class{constructor(e){this.parser=e,this.name=$.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new I(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],f);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Ce(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new He(s),o.distance=c;break;case`spot`:o=new Ht(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),ml(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},kc=class{constructor(){this.name=$.KHR_MATERIALS_UNLIT}getMaterialType(){return k}extendParams(e,t,n){let r=[];e.color=new I(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],f),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ue))}return Promise.all(r)}},Ac=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},jc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new d(e,e)}return Promise.all(r)}},Mc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Nc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Pc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Fc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new I(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],f)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ue)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Ic=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Lc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new I().setRGB(i[0],i[1],i[2],f),Promise.all(r)}},Rc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IOR}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},zc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new I().setRGB(i[0],i[1],i[2],f),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ue)),Promise.all(r)}},Bc=class{constructor(e){this.parser=e,this.name=$.EXT_MATERIALS_BUMP}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Vc=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dc(this.parser,e,this.name)===null?null:s}extendMaterialParams(e,t){let n=Dc(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Hc=class{constructor(e){this.parser=e,this.name=$.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Uc=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Wc=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Gc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Kc=class{constructor(e){this.name=$.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==rl.TRIANGLES&&e.mode!==rl.TRIANGLE_STRIP&&e.mode!==rl.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new oe,n=new V,a=new nt,s=new V(1,1,1),c=new Ut(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Re(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new p,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Re(t.array,t.itemSize,t.normalized))}Ot.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},qc=`glTF`,Jc=12,Yc={JSON:0x4e4f534a,BIN:5130562},Xc=class{constructor(e){this.name=$.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qc)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Jc,i=new DataView(e,Jc),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Yc.JSON){let r=new Uint8Array(e,Jc+a,t);this.content=n.decode(r)}else if(r===Yc.BIN){let n=Jc+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Zc=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=$.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=cl[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=cl[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=il[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,f,n)})})}},Qc=class{constructor(){this.name=$.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$c=class{constructor(){this.name=$.KHR_MESH_QUANTIZATION}},el=class extends gt{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},tl=new nt,nl=class extends el{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return tl.fromArray(i).normalize().toArray(i),i}},rl={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},il={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},al={9728:be,9729:Jt,9984:S,9985:h,9986:Te,9987:ge},ol={33071:at,33648:E,10497:j},sl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cl={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},ll={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},ul={CUBICSPLINE:void 0,LINEAR:Ze,STEP:et},dl={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function fl(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new U({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function pl(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function ml(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function hl(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function gl(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function _l(e){let t,n=e.extensions&&e.extensions[$.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+vl(n.attributes):e.indices+`:`+vl(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+vl(e.targets[n]);return t}function vl(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function yl(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function bl(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var xl=new oe,Sl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ec,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new qe(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new It(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ee(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return pl(i,a,r),ml(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,a){n.load(i.resolveURL(t.uri,r.path),e,void 0,function(){a(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=sl[r.type],t=il[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new me(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=sl[r.type],o=il[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Je(f,u/s),t.cache.add(n,c)),p=new Tt(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new me(f,a,d);if(r.sparse!==void 0){let t=sl.SCALAR,n=il[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new me(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=al[n.magFilter]||1006,t.minFilter=al[n.minFilter]||1008,t.wrapS=ol[n.wrapS]||1e3,t.wrapT=ol[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let o=r.images[e],s=self.URL||self.webkitURL,c=o.uri||``,l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency(`bufferView`,o.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(o.bufferView!==void 0)c=n.getDependency(`bufferView`,o.bufferView).then(function(e){l=!0;let t=new Blob([e],{type:o.mimeType});return c=s.createObjectURL(t),c});else if(o.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);u=Promise.resolve(c).then(function(e){return new Promise(function(n,r){let o=n;t.isImageBitmapLoader===!0&&(o=function(e){let t=new Ve(e);t.needsUpdate=!0,n(t)}),t.load(i.resolveURL(e,a.path),o,void 0,r)})})}let d=u.then(function(e){return l===!0&&s.revokeObjectURL(c),ml(e,o),e.userData.mimeType=o.mimeType||bl(o.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,c),e});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[$.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[$.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[$.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vt,st.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Zt,st.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return U}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[$.KHR_MATERIALS_UNLIT]){let e=r[$.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new I(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],f),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ue)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||dl.OPAQUE;if(l===dl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===dl.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==k&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new d(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==k&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==k){let e=i.emissiveFactor;o.emissive=new I().setRGB(e[0],e[1],e[2],f)}return i.emissiveTexture!==void 0&&a!==k&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ue)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),ml(n,i),t.associations.set(n,{materials:e}),i.extensions&&pl(r,n,i),n})}createUniqueName(e){let t=At.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[$.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return wl(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=_l(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[$.KHR_DRACO_MESH_COMPRESSION]?i(o):wl(new p,o,t),o.mode===rl.TRIANGLE_STRIP?e=e.then(e=>Va(e,1)):o.mode===rl.TRIANGLE_FAN&&(e=e.then(e=>Va(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?fl(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],d=a[n],f,p=o[n];if(d.mode===rl.TRIANGLES||d.mode===rl.TRIANGLE_STRIP||d.mode===rl.TRIANGLE_FAN||d.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),f=e&&t?new Ft(l,p):new v(l,p),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(d.mode===rl.LINES)f=new u(l,p);else if(d.mode===rl.LINE_STRIP)f=new Fe(l,p);else if(d.mode===rl.LINE_LOOP)f=new pe(l,p);else if(d.mode===rl.POINTS)f=new Rt(l,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&gl(f,i),f.name=t.createUniqueName(i.name||`mesh_`+e),ml(f,i),d.extensions&&pl(r,f,d),t.assignFinalMaterial(f),c.push(f)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&pl(r,c[0],i),c[0];let l=new Mt;i.extensions&&pl(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Ae(L.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ke(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ml(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new oe;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new xt(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Qt(i,void 0,l);return ml(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,xl)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new fe:t.length>1?new Mt:t.length===1?t[0]:new Ot,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),ml(o,i),i.extensions&&pl(n,o,i),i.matrix!==void 0){let e=new oe;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Mt;n.name&&(i.name=r.createUniqueName(n.name)),ml(i,n),n.extensions&&pl(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Cc(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof st||e instanceof Ve)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,i,a){let o=[],s=e.name?e.name:e.uuid,c=[];function l(e){e.morphTargetInfluences&&c.push(e.name?e.name:e.uuid)}ll[a.path]===ll.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(s);let u;switch(ll[a.path]){case ll.weights:u=te;break;case ll.rotation:u=Me;break;case ll.translation:case ll.scale:u=r;break;default:u=n.itemSize===1?te:r}let d=i.interpolation===void 0?Ze:ul[i.interpolation],f=this._getArrayFromAccessor(n);for(let e=0,n=c.length;e<n;e++){let n=new u(c[e]+`.`+ll[a.path],t.array,f,d);i.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),o.push(n)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=yl(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Me?nl:el)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cl(e,t,n){let r=t.attributes,i=new c;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=yl(il[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=yl(il[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Le;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function wl(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=cl[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return R.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${R.workingColorSpace}" not supported.`),ml(e,t),Cl(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:hl(e,t.targets,n)})}function Tl(e){let t=[],n={ponytail:[12,.075],ponytailtip:[8,.13],train:[10,.095],traintip:[7,.16],sleeve:[13,.08]};e.traverse(e=>{if(!e.isBone)return;let r=e.name.toLowerCase().replace(/[^a-z]/g,``),i=n[r.slice(0,-1)];i&&t.push({bone:e,side:r.endsWith(`l`)?1:-1,frequency:i[0],range:i[1],x:0,z:0,vx:0,vz:0,offset:new nt})});let r=new ee,i=new nt,a,o,s;function c(){for(let e of t)e.bone.quaternion.multiply(i.copy(e.offset).invert()),e.offset.identity()}function l(e,n,i,c){let l=Math.min(.09,Math.max(0,i)),u=e.speed||0,d=e.sideSpeed||0,f=e.verticalSpeed||0,p=(e,t,n)=>!c&&l>0&&t!==void 0?L.clamp((e-t)/(n*l),-1,1):0,m=p(u,a,24),h=p(d,o,22),g=p(f,s,30);a=u,o=d,s=f;let _=Math.min(1,u/38),v=Math.max(1,Math.ceil(l*120)),y=l/v;for(let i of t){let t=i.side+i.frequency*.63,a=Math.sin(n*6.2+t)+.46*Math.sin(n*10.7-t),o=i.range*(m*.64+g*.43+_*(.23+.22*a)),s=i.range*(h*.85+(e.turn||0)*.52+.14*a*i.side);c&&(i.x=o,i.z=s,i.vx=i.vz=0);for(let e=0;e<v;e++){let e=i.frequency*i.frequency,t=1.38*i.frequency;i.vx+=((o-i.x)*e-t*i.vx)*y,i.vz+=((s-i.z)*e-t*i.vz)*y,i.x+=i.vx*y,i.z+=i.vz*y}i.offset.setFromEuler(r.set(i.x,0,i.z)),i.bone.quaternion.multiply(i.offset)}}return{release:c,solve:l}}function El(e,t){let n=new Map;t.traverse(e=>{e.isBone&&n.set(e.name.toLowerCase().replace(/[^a-z]/g,``),e)});let r=[];for(let[t,i,a]of[[`l`,-.05,-.214],[`r`,.05,.215]]){let o=n.get(`thigh`+t),s=n.get(`shin`+t),c=n.get(`foot`+t);if(!o||!s||!c)continue;let l=o.getWorldPosition(new V),u=s.getWorldPosition(new V),d=c.getWorldPosition(new V);r.push({thigh:o,shin:s,foot:c,one:l.distanceTo(u),two:u.distanceTo(d),socket:new V(i,e.worldToLocal(d).y,a),soleOrientation:c.getWorldQuaternion(new nt),rest:[new nt,new nt,new nt]})}let i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V,d=new V,f=new nt,p=new nt,m=new nt,h=!1;function g(e,t,n){e.getWorldPosition(i),t.getWorldPosition(a),o.subVectors(a,i).normalize(),s.subVectors(n,i).normalize(),p.setFromUnitVectors(o,s).multiply(e.getWorldQuaternion(f)),e.parent.getWorldQuaternion(f).invert(),e.quaternion.copy(f.multiply(p))}function _(){if(h){for(let e of r)e.thigh.quaternion.copy(e.rest[0]),e.shin.quaternion.copy(e.rest[1]),e.foot.quaternion.copy(e.rest[2]);h=!1}}function v(){h=!0,e.getWorldQuaternion(m);for(let t of r){t.rest[0].copy(t.thigh.quaternion),t.rest[1].copy(t.shin.quaternion),t.rest[2].copy(t.foot.quaternion),e.localToWorld(c.copy(t.socket)),t.thigh.getWorldPosition(i),o.subVectors(c,i);let n=Math.min(Math.max(.001,o.length()),t.one+t.two-1e-5);o.normalize(),d.set(0,0,-1).applyQuaternion(m),u.copy(d).addScaledVector(o,-d.dot(o)).normalize();let r=(t.one*t.one-t.two*t.two+n*n)/(2*n);l.copy(i).addScaledVector(o,r).addScaledVector(u,Math.sqrt(Math.max(0,t.one*t.one-r*r))),g(t.thigh,t.shin,l),g(t.shin,t.foot,c),t.foot.parent.getWorldQuaternion(f).invert(),t.foot.quaternion.copy(f.multiply(m).multiply(t.soleOrientation))}}function y(){return r.map(t=>(t.foot.getWorldPosition(i),e.worldToLocal(i),{bladeX:i.x,bladeZ:i.z,soleGap:i.y-t.socket.y}))}return{plant:v,release:_,contacts:y}}function Dl(e,t,n,r,i,a,o,s){let c=new v(new ft(1,14,10),t);return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function Ol(e,t,r,i){let a=new n(t.map(e=>new V(...e))),o=new v(new $e(a,Math.max(8,t.length*3),r,6,!1),i);return e.add(o),o}function kl(){let e=document.createElement(`canvas`);e.width=128,e.height=512;let t=e.getContext(`2d`),n=t.createImageData(128,512);for(let e=0;e<512;e++)for(let t=0;t<128;t++){let r=e/512,i=217+12*Math.sin(t*.9+4*Math.sin(r*12+t*.055)+2*Math.sin(r*18))+4*Math.sin(2.8*t+r*22),a=4*(128*e+t);n.data.set([i*.92,i*.99,i,255],a)}t.putImageData(n,0,0);let r=new B(e);return r.colorSpace=Ue,r.anisotropy=4,r}function Al(e){let t=new Mt;t.name=`莲心 · 御风剑`,e.add(t);let n=kl(),r=(e,t,r=.72)=>new U({color:e,roughness:t,metalness:r,side:2,map:n}),i=r(`#cadad9`,.24),a=r(`#456470`,.34),o=r(`#f3faf1`,.19),s=r(`#bc955f`,.36),c=r(`#4e9390`,.31,.36),l=new U({color:0xb4e6dd,metalness:.44,roughness:.27,emissive:3243638,emissiveIntensity:.65}),u=new U({color:4073777,roughness:.73}),d=[[.78,.12],[.64,.16],[.48,.15],[-.53,.135],[-1.06,.117],[-1.41,.084],[-1.73,.0015]],f=[-1,-.75,-.14,0,.14,.75,1],m=[-.031,-.018,-.007,0,-.007,-.018,-.031],h=[o,i,a,a,i,o],g=[],_=[],y=[],b=new p;for(let e=0;e<6;e++){let t=y.length;for(let t=0;t<d.length-1;t++){let n=g.length/3;for(let[n,r]of[[t,e],[t,e+1],[t+1,e],[t+1,e+1]]){let[e,t]=d[n];g.push(f[r]*t,m[r]*(.55+.45*t/.16),e),_.push((f[r]+1)*.5,(.78-e)/2.51)}y.push(n,n+1,n+2,n+1,n+3,n+2)}b.addGroup(t,y.length-t,e)}b.setAttribute(`position`,new K(g,3)),b.setAttribute(`uv`,new K(_,2)),b.setIndex(y),b.computeVertexNormals(),t.add(new v(b,h));let x=new v(b,h);x.scale.y=-1,x.position.y=-.062,t.add(x);for(let[e,n]of[[-.05,-.274],[.05,.155]]){let r=new v(new N(.064,.065,.013,24),a);r.scale.z=1.95,r.position.set(e,-.0065,n),t.add(r);let i=new v(new ht(.059,.0017,6,28),s);i.rotation.x=-Math.PI/2,i.scale.y=1.96,i.position.set(e,5e-4,n),t.add(i)}for(let e of[-1,1]){Ol(t,[[.02,.07],[.46,.06],[.54,.09],[.62,.048],[.66,.038]].map(([t,n])=>[n*e,-.008,t]),.004,l),Ol(t,[[-.002,-.002,-1.52],[e*.018,-.002,-1.24],[e*.032,-.002,-1.11],[0,.001,-1.19]],.004,s),Ol(t,[[e*.008,-.018,.77],[e*.122,-.008,.76],[e*.218,.012,.69],[e*.259,.019,.6]],.012,s),Ol(t,[[e*.03,-.014,.815],[e*.131,-.011,.8],[e*.211,.015,.73],[e*.255,.018,.65]],.008,i);let n=new rt;n.moveTo(.012,-.824),n.quadraticCurveTo(.12,-.846,.206,-.744),n.quadraticCurveTo(.26,-.682,.273,-.581),n.quadraticCurveTo(.212,-.651,.107,-.689),n.quadraticCurveTo(.067,-.709,.012,-.718),n.closePath();let r=new De;r.moveTo(.075,-.765),r.quadraticCurveTo(.156,-.793,.227,-.65),r.quadraticCurveTo(.151,-.741,.075,-.749),r.closePath(),n.holes.push(r);let o=new v(new Oe(n,{depth:.024,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005,bevelSegments:2,curveSegments:14}),s);o.rotation.x=-Math.PI/2,o.scale.x=e,o.position.y=-.028,t.add(o);for(let n=0;n<3;n++){let r=n*.021;Ol(t,[[e*(.071+r),.001,.795-r],[e*(.102+r),.001,.774-r],[e*(.126+r),.001,.741-r]],.0031,a)}Dl(t,c,e*.11,.011,.733,.041,.013,.042)}Dl(t,s,0,-.014,.773,.089,.033,.064),Dl(t,c,0,.014,.775,.043,.012,.04);let S=new v(new ct(.034,.335,6,16),u);S.rotation.x=Math.PI/2,S.position.set(0,-.02,.988),t.add(S);for(let e=0;e<8;e++){let n=new v(new ht(e===0||e===7?.04:.036,e===0||e===7?.008:.0033,6,22),e===0||e===7?s:i);n.position.set(0,-.02,.816+e*.049),n.rotation.y=e===0||e===7?0:.35,t.add(n)}let C=new v(new ht(.048,.012,8,28),s);C.rotation.x=Math.PI/2,C.position.set(0,-.023,1.229),t.add(C);let w=new Mt;w.position.set(0,-.024,1.273),t.add(w),Ol(w,[[0,0,0],[.018,-.025,.08],[.064,-.044,.14],[.082,-.06,.23]],.005,u),Dl(w,c,.052,-.036,.13,.012,.012,.016);for(let e=0;e<5;e++)Ol(w,[[.055,-.039,.146],[.072+e*.003,-.06+e*.004,.22],[.09+e*.007,-.067+e*.007,.31+e*.008]],.0027,s);return t.userData.tail=w,t}var jl=new Map([[`Porcelain face pigments`,`face`],[`Warm porcelain`,`skin`],[`Glazed porcelain eyes`,`eye`],[`Soft umber lashes`,`lash`],[`Combed silk hair`,`hair`],[`Feathered fringe fibres`,`hair`],[`Embroidered silk chiffon`,`veil`],[`Ivory floral lace`,`lace`],[`Patterned silk satin`,`satin`],[`Embroidered silk brocade`,`satin`],[`Glazed silk ribbons`,`satin`],[`Blossom enamel`,`petal`],[`Warm pearl lustre`,`jewel`],[`Champagne gold`,`jewel`],[`Garnet`,`jewel`],[`Blush white stockings`,`lining`],[`Ivory satin lining`,`lining`]]),Ml={face:`
    vec3 rose = vec3(1.04, .91, .92);
    float cheek = smoothstep(.18,.98,softKey);
    vec3 bounced = diffuseColor.rgb * rose * (.115 + .39 * cheek);
    outgoingLight = totalDiffuse * .56 + bounced * ambientTint
      + min(totalSpecular,vec3(.08)) * .42 + vec3(.14,.055,.046) * edge * softKey;
  `,skin:`
    outgoingLight = totalDiffuse * .76 + diffuseColor.rgb * vec3(.24,.177,.161)
      * ambientTint * (.62+.55*softKey) + min(totalSpecular, vec3(.13)) * .45
      + vec3(.20,.072,.043) * edge * softKey;
  `,eye:`
    // The tiny highlights painted in the iris must survive a head turn into
    // the sun. A second broad environment reflection used to erase one pupil.
    outgoingLight = diffuseColor.rgb * (.92 + .16*softKey) * mix(ambientTint,vec3(1.),.42)
      + min(totalSpecular,vec3(.025)) * .14;
  `,lash:`outgoingLight = .49*totalDiffuse + .14*diffuseColor.rgb;`,hair:`
    // Reconstruct the comb direction from animated surface derivatives.
    // A pair of shifted lobes follows a lock as the ponytail bends.
    vec3 axis = dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
    axis *= inversesqrt(max(dot(axis,axis),1.e-24));
    vec3 h = normalize(viewRay + vec3(-.45,.59,.53));
    float slope = abs(dot(axis,h));
    float sheen = exp(-38.*pow(abs(slope-.19),2.))+.24*exp(-25.*pow(abs(slope-.41),2.));
    float fibre = smoothstep(.009,.095,diffuseColor.r);
    outgoingLight = totalDiffuse*vec3(.81,.82,.95)+.39*min(totalSpecular,vec3(.29))
       + ambientTint * (vec3(.064,.046,.051)*sheen*(.21+.79*fibre)*softKey
       + vec3(.16,.12,.15)*edge*(.28+.72*softKey));
  `,satin:`
    float thread = smoothstep(.30,.81,diffuseColor.g);
    outgoingLight = totalDiffuse*vec3(1.04,.87,.95) + .68*totalSpecular
      + ambientTint * (diffuseColor.rgb*.125 + edge*vec3(.33,.16,.19)
      + thread*softKey*vec3(.37,.245,.12));
  `,veil:`
    float fold = 1.-abs(dot(normal,viewRay));
    diffuseColor.a *= .80+.18*fold;
    outgoingLight = totalDiffuse*.81 + totalSpecular*.3
      + ambientTint * (diffuseColor.rgb*(.19+.24*fold)+vec3(.37,.15,.16)*edge);
  `,petal:`
    outgoingLight = totalDiffuse*vec3(1.08,.73,.79) + .53*totalSpecular
      + ambientTint * vec3(.33,.145,.132)*(.46+edge);
  `,lace:`outgoingLight = totalDiffuse*.80 + .4*totalSpecular + ambientTint*vec3(.37,.26,.22)*(.75+edge);`,jewel:`outgoingLight += ambientTint * diffuseColor.rgb*(.20+.48*edge);`,lining:`outgoingLight = .86*totalDiffuse+.4*totalSpecular+ambientTint*vec3(.12,.09,.088)*(.64+edge);`};function Nl(){let e={value:0};function t(t,n){let r=jl.get(n.name);r&&([`face`,`eye`,`lash`,`skin`,`hair`].includes(r)&&(t.receiveShadow=!1),n.map&&(n.map.anisotropy=4),r===`eye`&&(n.roughness=.61),r===`hair`&&(n.roughness=.54),n.transparent&&(t.renderOrder=r===`lace`?4:r===`veil`?3:2),n.customProgramCacheKey=()=>`lotus-surface-`+r,n.onBeforeCompile=t=>{t.uniforms.lotusMoon=e,t.fragmentShader=`uniform float lotusMoon;
`+t.fragmentShader.replace(`#include <opaque_fragment>`,`
          vec3 viewRay = normalize(vViewPosition);
          vec3 ambientTint = mix(vec3(1.),vec3(.58,.63,.86),lotusMoon);
          float edge = pow(1.-saturate(dot(normal,viewRay)),3.);
          float softKey = saturate(.51+.49*dot(normal,vec3(-.48,.58,.65)));
          ${Ml[r]}
          #include <opaque_fragment>`)})}return{fit:t,update(t){e.value=Number(t)}}}var Pl=[`Idle`,`Sprint`,`Glide`,`Dive`,`BankLeft`,`BankRight`,`QinggongSpin`];async function Fl(e){let t=e===`ice_blue`?`ice_blue_fairy`:`pink_fairy`,n=`models/`+t+`.glb`,r=document.getElementById(t+`-glb`),i=new Tc;if(r){let e=atob(r.textContent.trim()),t=Uint8Array.from(e,e=>e.charCodeAt(0));return i.parseAsync(t.buffer,``)}let a=new URL(n,document.baseURI);return a.searchParams.set(`v`,{pink_fairy:`c4a1221793a1faa0`}[t]),i.loadAsync(a.href)}function Il(e){if(e.grounded)return e.speed>.65?`Sprint`:`Idle`;if(!e.mounted)return e.falling||e.fallen?`AirFall`:e.qinggongStage===2?`QinggongSpin`:e.qinggongStage===1?`CloudLeap`:`AirFall`;if(e.diving)return`Dive`;let t=Math.abs(e.turn)>.15?e.turn:e.sideSpeed/18;return Math.abs(t)>.17?t>0?`BankRight`:`BankLeft`:`SwordRide`}function Ll(e,n){let r=[];n.traverse(e=>{e.isBone&&/^foot[lr]$/i.test(e.name.replace(/[._]/g,``))&&r.push(e)});let i=document.createElement(`canvas`);i.width=i.height=32;let a=i.getContext(`2d`),o=a.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,`rgba(36,21,26,0.84)`),o.addColorStop(.42,`rgba(45,30,31,0.48)`),o.addColorStop(1,`rgba(54,41,38,0)`),a.fillStyle=o,a.fillRect(0,0,32,32);let s=new B(i);s.colorSpace=Ue;let c=new t(.35,.46),l=r.map(()=>{let t=new k({map:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new v(c,t);return e.add(n),n}),u=new V,d=new V,f=new V,p=new V(0,0,1);return function(e,t){let n=t&&e.grounded;for(let t=0;t<r.length;t++){let i=l[t];if(i.visible=n,!n)continue;f.copy(e.up).normalize(),r[t].getWorldPosition(u);let a=d.subVectors(u,e.position).dot(f);i.position.copy(u).addScaledVector(f,.018-a),i.quaternion.setFromUnitVectors(p,f),i.material.opacity=L.clamp(.76-(a-.1)*1.8,.08,.76),i.scale.setScalar(.76+Math.max(0,a)*.86)}}}async function Rl(e,t=`pink`,n=!1){let r=await Fl(t),i=new Map(r.animations.map(e=>[e.name,e]));for(let e of Pl)if(!i.has(e))throw Error(`Missing `+t+` animation `+e);let a=new Mt,o=new Mt,s=r.scene;a.name=n?`Guide`:`Player`,e.add(a),a.add(o),o.add(s);let l=new c().setFromObject(s,!0),u=l.getSize(new V),d=1.73/u.y;if(!Number.isFinite(d)||u.y<=0)throw Error(`Empty fairy mesh`);s.scale.multiplyScalar(d),s.position.y-=l.min.y*d,o.rotation.y=Math.PI;let f=0,p=0,m=0,h=Nl();if(s.traverse(e=>{var t;if(e.isBone&&p++,!e.isMesh)return;e.isSkinnedMesh&&f++;let n=e.geometry;m+=(((t=n.index)==null?void 0:t.count)??n.attributes.position.count)/3,e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0;for(let t of Array.isArray(e.material)?e.material:[e.material])t.transparent&&(t.depthWrite=!1,e.castShadow=!1),h.fit(e,t)}),!f||!p)throw Error(`Fairy has no working armature`);let g=new Pe(s),_=Tl(s),v=El(a,s),y=Ll(e,s),b=new Map(Pl.map(e=>[e,g.clipAction(i.get(e))]));for(let e of[`CloudLeap`,`AirFall`])i.has(e)&&b.set(e,g.clipAction(i.get(e)));i.has(`SwordRide`)&&b.set(`SwordRide`,g.clipAction(i.get(`SwordRide`)));let x=Al(a);x.visible=!1;let S=new Ot;S.position.y=1.18,a.add(S);let C,w,T=()=>Object.fromEntries([...b].map(([e,t])=>[e,+t.getEffectiveWeight().toFixed(3)]).filter(([e,t])=>b.get(e).isRunning()&&t>.001));function E(e,t,n,r){h.update(n),a.position.copy(e.position),a.visible=r;let i=L.clamp((e.turn||0)+(e.sideSpeed||0)*.024,-1,1);a.rotation.order=`YXZ`,a.rotation.y=Math.atan2(-e.forward.x,-e.forward.z),x.visible=!!e.mounted&&!e.grounded;let o=e.mounted&&e.impulse?L.smoothstep(e.qinggongAge,0,.14):1;x.scale.z=.32+.68*o,a.rotation.x=e.grounded?0:L.clamp((e.verticalSpeed||0)*.009,-.21,.19),a.rotation.z=e.grounded?0:-i*.24;let s=Il(e),c=b.has(s)?s:`Glide`,l=w===void 0?0:t-w,u=l<0||l>.65||w===void 0;if(w=t,u||c!==C){let n=b.get(C),r=b.get(c);u&&g.stopAllAction(),r.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),!u&&n&&n!==r&&n.crossFadeTo(r,e.mounted?.14:.08,!1),u&&(r.time=t%r.getClip().duration),c===`Sprint`&&(r.time=(r.time+.16)%r.getClip().duration),C=c}let d=b.get(c);if(c===`Sprint`&&(d.timeScale=L.clamp(e.speed/7.3,.62,1.5)),c===`CloudLeap`||c===`QinggongSpin`||c===`AirFall`){let t=c===`AirFall`?Math.max(0,-(e.verticalSpeed||0)/21):e.qinggongAge||0;d.paused=!0,d.time=Math.min(t*(c===`QinggongSpin`?1.82:1.12),d.getClip().duration-1e-4)}_.release(),v.release(),g.update(u?0:Math.max(0,l)),x.visible&&v.plant(),_.solve(e,t,l,u),y(e,r),x.userData.tail.rotation.x=.12*Math.sin(t*6.1)+e.speed*.006}return{root:a,sword:x,torso:S,update:E,diagnostics:()=>{var e;return{variant:t,clip:C,phase:((e=b.get(C))==null?void 0:e.time)??0,weights:T(),contacts:v.contacts(),skins:f,bones:p,triangles:m,clips:[...i.keys()]}}}}function zl(e){let t=new Map,n=new V;function r(t){let r=(t?new V(-.19,.405,.95):new V(.41,.31,.88)).normalize(),i=new Float32Array(131072),o=new I(t?2109022:8894162),s=new I(t?7505079:0xffdcac),c=new I(t?1647410:6709068),l=new I;for(let e=0;e<128;e++){let a=((e+.5)/128-.5)*Math.PI,u=Math.sin(a);for(let d=0;d<256;d++){let f=((d+.5)/256-.5)*2*Math.PI;n.set(Math.cos(a)*Math.cos(f),u,Math.cos(a)*Math.sin(f));let p=.035+.09*Math.sin(f*5+.5)+.047*Math.sin(f*11),m=Math.max(0,Math.min(1,(u-p)*9+.4));l.copy(s).lerp(o,Math.sqrt(Math.max(0,u))).lerp(c,1-m);let h=Math.max(0,n.dot(r)),g=(t?4:14)*h**1800+(t?.35:1.9)*h**27,_=(e*256+d)*4;i[_]=l.r+g*(t?.68:1),i[_+1]=l.g+g*(t?.82:.78),i[_+2]=l.b+g*(t?1:.48),i[_+3]=1}}let u=new a(i,256,128,Be,se);u.mapping=303,u.magFilter=Jt,u.minFilter=Jt,u.needsUpdate=!0;let d=new Tn(e),f=d.fromEquirectangular(u);return u.dispose(),d.dispose(),f}return(e,n,i)=>{i===`mobile`?e.environment=null:(t.has(n)||t.set(n,r(n)),e.environment=t.get(n).texture,e.environmentIntensity=n?.33:.49)}}var Bl={uniforms:{tDiffuse:{value:null},surge:{value:0},velocity:{value:0},phase:{value:0},night:{value:0},aspect:{value:1},center:{value:new d(.5,.53)}},vertexShader:`precision highp float;
varying vec2 vUv;
    void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;

    uniform sampler2D tDiffuse;
    uniform float surge,velocity,phase,aspect,night;
    uniform vec2 center;
    varying vec2 vUv;
    float hash(float i){return fract(sin(i*127.17+8.79)*43758.5453);}
    void main(){
      vec2 ray=vUv-center, corrected=ray*vec2(aspect,1.);
      float r=length(corrected);
      float edge=smoothstep(.16,.80,r);
      float power=edge*(.35*velocity+surge);
      vec3 rgb=texture2D(tDiffuse,vUv).rgb;
      if(power>.003){
        float spread=.00145*power;
        vec3 chroma=vec3(texture2D(tDiffuse,vUv+ray*spread).r,rgb.g,texture2D(tDiffuse,vUv-ray*spread).b);
        vec3 blurred=vec3(0.);
        for(int i=1;i<=5;i++) blurred+=texture2D(tDiffuse,vUv-ray*float(i)*power*.009).rgb;
        rgb=mix(chroma,blurred*.20,min(.76,power*.82));
      }
      // Thin, intermittent peripheral wisps. The vanishing point stays clear.
      if(velocity>.03 && edge>.01){
        float angle=atan(corrected.y,corrected.x);
        float index=(angle+3.141593)*34.;
        float cell=floor(index), seed=hash(cell);
        float line=abs(fract(index)-(.18+.64*seed));
        float t=fract(phase*(.66+seed*.84)+seed+cell*.16);
        float head=.24+t*.91;
        float slip=clamp((head-r)/(.045+.17*seed),0.,1.);
        float filament=exp(-line*line*1600.)*sin(slip*3.14159)*smoothstep(.14,.34,r);
        rgb+=mix(vec3(.92,.86,.72),vec3(.71,.86,1.),night)*filament*velocity*velocity*edge*.24;
      }
      float wave=exp(-abs(r-(1.-surge)*1.16)*66.)*surge;
      rgb+=vec3(.86,.64,.24)*wave;
      gl_FragColor=vec4(rgb*(1.-.11*smoothstep(.28,.90,length(vUv-.5))),1.);
    }
  `},Vl={uniforms:Bl.uniforms,vertexShader:Bl.vertexShader,fragmentShader:`precision highp float;
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float surge,velocity,phase,aspect,night;
    uniform vec2 center;
    void main(){
      vec2 ray=vUv-center;
      vec2 corrected=ray*vec2(aspect,1.);
      float r=length(corrected);
      float edge=smoothstep(.17,.78,r);
      float amount=(.3*velocity+surge)*edge;
      vec3 rgb=texture2D(tDiffuse,vUv).rgb;
      if(amount>.012){
        rgb=mix(rgb,texture2D(tDiffuse,vUv-ray*.019*amount).rgb,.42*amount);
        float angle=atan(corrected.y,corrected.x)*27.;
        float filament=pow(max(0.,cos(angle*6.28)),22.);
        float dash=pow(max(0.,cos(r*20.-phase*10.+floor(angle)*7.)),12.);
        rgb+=vec3(.81,.79,.71)*filament*dash*edge*velocity*.12;
      }
      float ring=exp(-abs(r-(1.-surge)*1.16)*58.)*surge;
      gl_FragColor=vec4(rgb+vec3(.86,.64,.24)*ring,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `};function Hl(e){let t=e*e*e,n=new Uint8Array(t*4),r=[],i=73106338;for(let e of[4,8,16,32]){let t=new Float32Array(e**3);for(let e=0;e<t.length;e++)i=Math.imul(i,1664525)+0x3c6ef35f>>>0,t[e]=i/4294967296;r.push({period:e,values:t})}function a(t,n,r,i){let{period:a,values:o}=t,s=n*a/e,c=r*a/e,l=i*a/e,u=Math.floor(s),d=Math.floor(c),f=Math.floor(l),p=a-1,m=e=>e*e*(3-2*e),h=m(s-u),g=m(c-d),_=m(l-f),v=(e,t,n)=>o[((f+n&p)*a+(d+t&p))*a+(u+e&p)],y=v(0,0,0)*(1-h)+v(1,0,0)*h,b=v(0,1,0)*(1-h)+v(1,1,0)*h,x=v(0,0,1)*(1-h)+v(1,0,1)*h,S=v(0,1,1)*(1-h)+v(1,1,1)*h;return(y*(1-g)+b*g)*(1-_)+(x*(1-g)+S*g)*_}let o=[];for(let e=0;e<64;e++){let e=[];for(let t=0;t<3;t++)i=Math.imul(i,1664525)+0x3c6ef35f>>>0,e.push(.18+.64*i/4294967296);o.push(e)}function s(t,n,r){let i=t*4/e,a=n*4/e,s=r*4/e,c=Math.floor(i),l=Math.floor(a),u=Math.floor(s),d=3;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=c+e,f=l+t,p=u+n,m=o[((p&3)*4+(f&3))*4+(r&3)],h=r+m[0]-i,g=f+m[1]-a,_=p+m[2]-s;d=Math.min(d,h*h+g*g+_*_)}return Math.max(0,1-Math.sqrt(d)*.94)}for(let t=0;t<e;t++)for(let i=0;i<e;i++)for(let o=0;o<e;o++){let c=4*((t*e+i)*e+o),l=a(r[0],o,i,t),u=a(r[1],o,i,t),d=a(r[2],o,i,t),f=a(r[3],o,i,t),p=s(o,i,t);n[c]=(l*.51+u*.29+d*.14+f*.06)*255,n[c+1]=(p*.88+u*.08+f*.04)*255,n[c+2]=(u*.43+d*.32+f*.25)*255,n[c+3]=255}let c=e-1,l=new Uint8Array(t);for(let e=0;e<t;e++)l[e]=n[e*4+1];for(let n=0;n<3;n++){let r=new Uint8Array(t);for(let t=0;t<e;t++)for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=0;for(let r=-2;r<=2;r++){let s=a+(n===0?r:0)&c,u=i+(n===1?r:0)&c,d=t+(n===2?r:0)&c;o+=l[(d*e+u)*e+s]*[1,4,6,4,1][r+2]}r[(t*e+i)*e+a]=o/16}l=r}for(let e=0;e<t;e++)n[e*4+1]=l[e];let u=new le(n,e,e,e);return u.format=Be,u.type=$t,u.wrapR=u.wrapT=u.wrapS=j,u.minFilter=u.magFilter=Jt,u.unpackAlignment=1,u.needsUpdate=!0,u}var Ul=`
precision highp float;
uniform sampler2D tDiffuse,tDepth;
uniform highp sampler3D field;
uniform mat4 invProjection,viewToWorld;
uniform float tm,night,cloudOpacity;
varying vec2 vUv;
// Elevation falls away below the gallery and waterfall. A slowly changing
// ceiling creates banks of different heights in the open basin.
float ceilingAt(vec3 p){
  float basin=1.-(smoothstep(-252.,-218.,p.z)*(1.-smoothstep(-151.,-116.,p.z))*(1.-smoothstep(88.,149.,p.x)));
  float weather=textureLod(field,vec3(p.x*.0024,.17,p.z*.0024),0.).r;
  float seaLevel=mix(-51.,-18.+(weather-.45)*68.,basin);
  // The valley continues downriver beyond the arch. Keep a channel between
  // its banks so the cloud deck is seen in depth through the opening.
  float gorge=(1.-smoothstep(27.,108.,abs(p.x+p.z+134.)))*smoothstep(38.,82.,p.x)
              *(1.-smoothstep(290.,430.,p.x));
  float bowl=1.-smoothstep(.44,1.21,length((p.xz-vec2(190.,-23.))/vec2(103.,171.)));
  float east=smoothstep(110.,150.,p.x);
  float clouds=mix(seaLevel,-61.+6.*weather,gorge)+15.*bowl*east;
  // The river drains east below the bridge. Keep inversion cloud below its
  // banks; from under the arch its flank otherwise fills the entire exit.
  float axis=-216.-.31*(p.x-100.)-8.*sin((p.x-70.)*.021);
  float valleyReach=smoothstep(45.,76.,p.x)*(1.-smoothstep(445.,570.,p.x));
  float channel=valleyReach*(1.-smoothstep(46.,106.,abs(p.z-axis)));
  return mix(clouds,min(clouds,-70.+weather*7.),channel);
}
float densityAt(vec3 p){
  float top=ceilingAt(p);
  if(p.y>top+14.)return 0.;
  vec3 uvw=(p+vec3(tm*.21,0.,tm*.065))*.0052;
  vec3 coarse=textureLod(field,uvw,0.).rgb;
  float crisp=textureLod(field,uvw*2.74+vec3(.38,.16,0.),0.).g;
  float fine=textureLod(field,uvw*8.7,0.).g;
  float scallop=(coarse.g-.43)*27.+(coarse.r-.50)*15.+(crisp-.47)*14.+(fine-.51)*4.2;
  return smoothstep(-2.5,9.1,top-p.y+scallop)*(.57+.80*coarse.r);
}
#ifdef MOBILE_CLOUDS
float rollingTop(vec3 p){
  vec2 uv=(p.xz+vec2(tm*.18,tm*.07))*.0048;
  vec3 volume=textureLod(field,vec3(uv.x,.42,uv.y),0.).rgb;
  float folds=textureLod(field,vec3(uv.x*2.7,.68,uv.y*2.7),0.).g;
  return ceilingAt(p)+(volume.g-.44)*20.+(volume.r-.48)*12.+(folds-.46)*6.;
}
// Solve the height of the cloud bank along the viewing ray, then integrate its
// soft outer layer analytically. It is stable at native phone resolution and
// doesn't need the screen-space dithering used by the 34-step desktop volume.
vec4 mobileCloud(vec4 original,vec3 origin,vec3 ray,float farDistance){
  if(ray.y>=-.015)return original;
  float drop=-ray.y;
  float horizon=smoothstep(.015,.11,drop);
  float t=clamp((origin.y-ceilingAt(origin))/drop,0.,650.);
  for(int i=0;i<3;i++){
    float top=rollingTop(origin+ray*t);
    t=mix(t,clamp((origin.y-top)/drop,0.,650.),.70);
  }
  vec3 p=origin+ray*t;
  float top=rollingTop(p);
  vec2 wind=p.xz+vec2(tm*.15,tm*.045);
  vec3 curls=textureLod(field,vec3(wind.x*.017,top*.011+.36,wind.y*.017),0.).rgb;
  float feathery=.54*curls.g+.31*curls.r+.15*curls.b;
  float coverage=smoothstep(-12.,15.,(min(farDistance,655.)-t)*drop+(feathery-.50)*8.)*horizon;
  coverage*=1.-smoothstep(570.,655.,t);
  if(coverage<=.001)return original;
  vec2 light=normalize(mix(vec2(.41,.88),vec2(-.19,.95),night));
  float nearTop=rollingTop(p+vec3(light.x,0.,light.y)*7.);
  float lit=smoothstep(-.60,.73,(top-nearTop)*.105+(feathery-.50)*.71);
  float billow=smoothstep(-37.,9.,top);
  vec3 day=mix(vec3(.19,.29,.36),vec3(1.57,1.26,.87),lit*(.69+.31*billow));
  day+=vec3(.18,.16,.12)*smoothstep(.49,.73,feathery)*(.33+.67*lit);
  vec3 moon=mix(vec3(.025,.041,.093),vec3(.34,.43,.63),lit*(.64+.36*billow));
  return vec4(mix(original.rgb,mix(day,moon,night),coverage*.97),original.a);
}
#endif
// Estimate local contact occlusion in reconstructed view space. Sampling on
// the tangent plane keeps open sloping rock bright and shades its overhangs.
vec3 eyePoint(vec2 uv,float depth){
  vec4 q=invProjection*vec4(uv*2.-1.,depth*2.-1.,1.);
  return q.xyz/max(.00001,q.w);
}
float contactLight(vec3 p,vec2 uv){
  vec3 slope=cross(dFdx(p),dFdy(p));
  vec3 normal=slope*inversesqrt(max(dot(slope,slope),1.e-14));
  float radius=clamp(-p.z*.10,.38,3.6);
  float footprint=clamp(radius/max(1.,-p.z)*.53,.003,.038);
  float cover=0.;
  for(int j=0;j<8;j++){
    float a=float(j)*2.39996,span=(float(j)+2.)/10.;
    vec2 offset=vec2(cos(a)*invProjection[1][1]/invProjection[0][0],sin(a))*span*footprint;
    vec2 at=clamp(uv+offset,vec2(.001),vec2(.999));
    vec3 d=eyePoint(at,texture2D(tDepth,at).r)-p;
    float len=length(d);
    cover+=max(0.,dot(normal,d)/max(.001,len)-.09)*(1.-smoothstep(.05,radius,len));
  }
  return 1.-clamp(cover*.17,0.,.37);
}
// A detached, wind-sheared bank hanging over the last armillary. Its
// opening follows the climb in world space. In reverse the same opening
// reveals the wheels below. Only integrate the part in front of geometry.
vec3 highCloud(vec3 behind, vec3 origin, vec3 ray, float stop){
  float visibility=smoothstep(344.,477.,-origin.x)*smoothstep(94.,148.,origin.y)
                 *(1.-smoothstep(265.,349.,origin.y));
  if(visibility<.001||stop<=4.)return behind;
  float slope=abs(ray.y)>.002?ray.y:.002;
  vec2 crossing=(vec2(164.,265.)-origin.y)/slope;
  float first=max(4.,min(crossing.x,crossing.y));
  float last=min(172.,max(crossing.x,crossing.y));
  if(first>=min(last,stop))return behind;
  #ifdef MOBILE_CLOUDS
    const int count=8;
  #else
    const int count=15;
  #endif
  float stepSize=(last-first)/float(count),trans=1.;
  vec3 scatter=vec3(0.);
  float facing=pow(max(0.,dot(ray,normalize(vec3(-.46,.61,.65)))),5.);
  for(int i=0;i<count;i++){
    float t=first+stepSize*float(i);
    if(t>=stop||trans<.045)break;
    float stepLen=min(stepSize,stop-t);
    vec3 p=origin+ray*(t+stepLen*.5);
    vec2 axis=vec2(-552.,142.)+vec2(-.68,.38)*(p.y-215.);
    vec3 uvw=(p+vec3(tm*.58,0.,tm*.23))*vec3(.0075,.0086,.0085);
    vec3 low=textureLod(field,uvw,0.).rgb;
    vec3 mid=textureLod(field,uvw*2.71+.13,0.).rgb;
    vec3 detail=textureLod(field,uvw*7.28+low.r*.17,0.).rgb;
    float height=p.y-207.-53.*(low.r-.48)-15.*(mid.b-.5);
    float gap=length((p.xz-axis)*vec2(.83,1.13))+34.*(mid.r-.48)+47.*(low.r-.53)+7.*(detail.b-.5);
    float falloff=(1.-smoothstep(5.,31.,abs(height)))*smoothstep(8.,31.,gap);
    float vapour=low.g*.37+low.r*.31+mid.g*.19+detail.g*.13;
    float body=falloff*smoothstep(.47,.68,vapour)*(1.-smoothstep(102.,170.,t));
    if(body<.003)continue;
    float lit=smoothstep(-.18,.96,.17+height*.014+.85*(mid.r-.5)-.52*body+.54*facing+.45*(detail.r-.5));
    vec3 sun=mix(vec3(.069,.125,.24),vec3(1.32,.87,.51),lit);
    sun=mix(sun,sun*vec3(.42,.65,1.05),smoothstep(162.,270.,origin.y));
    vec3 moon=mix(vec3(.009,.021,.064),vec3(.24,.36,.57),lit);
    float opacity=1.-exp(-stepLen*body*.055);
    scatter+=mix(sun,moon,night)*trans*opacity;
    trans*=1.-opacity;
  }
  return mix(behind,behind*trans+scatter,visibility);
}
void main(){
  vec4 original=texture2D(tDiffuse,vUv);
  float depth=texture2D(tDepth,vUv).r;
  vec2 uvNdc=vUv*2.-1.;
  vec4 pos=invProjection*vec4(uvNdc,depth*2.-1.,1.);
  float farDistance=length(pos.xyz/max(.00001,pos.w));
  #ifndef MOBILE_CLOUDS
  // The pass is skipped in orbit. Let the contact term tend to neutral
  // alongside the clouds so that the rider never flickers at that boundary.
  if(depth<.9999)original.rgb*=mix(1.,contactLight(pos.xyz/max(.00001,pos.w),vUv),smoothstep(.001,.18,cloudOpacity));
  #endif
  vec3 origin=viewToWorld[3].xyz;
  vec4 eye=invProjection*vec4(uvNdc,1.,1.);
  vec3 ray=normalize(mat3(viewToWorld)*eye.xyz);
  original.rgb=highCloud(original.rgb,origin,ray,farDistance);
  #ifdef MOBILE_CLOUDS
  gl_FragColor=mix(original,mobileCloud(original,origin,ray,farDistance),cloudOpacity);
  #else
  float top=39.,bottom=-68.;
  if((origin.y>=top&&ray.y>=-.001)||(origin.y<=bottom&&ray.y<=.001)){gl_FragColor=original;return;}
  float slope=abs(ray.y)<.001?(.001*sign(ray.y+.000001)):ray.y;
  float a=(top-origin.y)/slope,b=(bottom-origin.y)/slope;
  float start=max(0.,min(a,b)),endOfSlab=min(max(a,b),690.);
  float stop=min(endOfSlab,farDistance);
  if(stop<=start){gl_FragColor=original;return;}
  // Keep the sample lattice identical across rock silhouettes. Only the last
  // segment is clipped to the depth buffer; earlier lit fog stays continuous.
  float domain=endOfSlab-start;
  float jitter=.5+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.24;
  vec3 sun=normalize(mix(vec3(.41,.31,.88),vec3(-.19,.405,.95),night));
  float trans=1.;vec3 radiance=vec3(0.);
  float toward=pow(max(dot(ray,sun),0.),4.);
  const int steps=34;
  for(int i=0;i<steps;i++){
    float u=float(i)/float(steps),v=(float(i)+1.)/float(steps);
    float t0=start+domain*u*(.44+.56*u),t1=start+domain*v*(.44+.56*v);
    if(t0>=stop)break;
    float h=min(t1,stop)-t0;
    vec3 p=origin+ray*(t0+jitter*h);
    // Integrate both halves of grazing samples. Sparse depth bands used to
    // form horizontal stripes where the far bank was seen through the arch.
    float density=densityAt(p);
    if(h>5.5 && abs(ray.y)<.23){
      density=.5*(densityAt(p-ray*h*.24)+densityAt(p+ray*h*.24));
    }
    if(density>.01){
      float shade=densityAt(p+sun*4.9)*.58+densityAt(p+sun*12.5)*.42;
      float sunlit=exp(-shade*3.4);
      float silver=pow(max(1.-density,0.),3.)*toward;
      vec3 c=mix(vec3(.145,.242,.31),vec3(1.66,1.28,.83),sunlit)+vec3(.66,.48,.26)*silver;
      vec3 moon=mix(vec3(.017,.028,.069),vec3(.34,.45,.65),sunlit)+silver*vec3(.11,.13,.23);
      c=mix(c,moon,night);
      float scatter=1.-exp(-h*density*.154);
      radiance+=trans*scatter*c;trans*=1.-scatter;
      if(trans<.02)break;
    }
  }
  gl_FragColor=vec4(mix(original.rgb,original.rgb*trans+radiance,cloudOpacity),original.a);
  #endif
}`,Wl=class extends ba{constructor(e,t=`high`){super({uniforms:{cloudOpacity:{value:1},tDiffuse:{value:null},tDepth:{value:null},field:{value:null},invProjection:{value:new oe},viewToWorld:{value:new oe},tm:{value:0},night:{value:0}},vertexShader:`precision highp float;
varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Ul}),this.camera=e,this.setQuality(t),this.material.depthTest=!1,this.material.depthWrite=!1}setQuality(e){var t;if(e===this.preset)return;let n=e===`mobile`;(t=this.uniforms.field.value)==null||t.dispose(),this.uniforms.field.value=Hl(n?32:64),this.material.defines=n?{MOBILE_CLOUDS:1}:{},this.material.needsUpdate=!0,this.preset=e}setConditions(e,t,n=1){this.uniforms.cloudOpacity.value=n,this.uniforms.tm.value=e,this.uniforms.night.value=Number(t)}render(e,t,n,r,i){if(!n.depthTexture)throw Error(`Cloud volume requires scene depth.`);this.uniforms.tDepth.value=n.depthTexture,this.uniforms.invProjection.value.copy(this.camera.projectionMatrixInverse),this.uniforms.viewToWorld.value.copy(this.camera.matrixWorld),super.render(e,t,n,r,i)}dispose(){this.uniforms.field.value.dispose(),super.dispose()}},Gl=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0)));async function Kl(t,n,r,i){let a=t.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`high-performance`});if(!a)return null;let o=new ma({canvas:t,context:a,antialias:!1,alpha:!1}),s=!!a.getExtension(`EXT_color_buffer_float`),c=s?r:`mobile`,u=null,f=1;o.shadowMap.enabled=!0,o.shadowMap.type=1,o.shadowMap.autoUpdate=!1,o.outputColorSpace=Ue,o.toneMapping=4;let p=new yt;p.add(n);let m=Aa(n),h=Ya(p,n,c);p.fog=new e(0xb2c0b6,.0028);let g=new Ce(0xffdfa9,2.55);g.position.set(105,210,185),p.add(g),g.castShadow=!0,g.shadow.mapSize.set(1536,1536),Object.assign(g.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:390}),g.shadow.camera.updateProjectionMatrix(),g.shadow.normalBias=.044,g.shadow.bias=-16e-5,p.add(g.target);let _=new V(1e6,1e6,1e6),v=new V(51,79,185),y=Array.from({length:3},()=>{let e=new He(0xff984a,0,13,2);return p.add(e),e}),x=new Ne(0xd5e6f1,5466977,1.75);p.add(x);let S=new Ce(9749459,.7);S.position.set(-120,75,-130),p.add(S),await Gl();let C=new Mt;p.add(C);{var w;let e=((w=document.getElementById(`sky-limestone`))==null?void 0:w.textContent.trim())||new URL(`art/limestone.webp`,document.baseURI).href,t=await new qe().loadAsync(e);t.wrapS=t.wrapT=j,t.colorSpace=Ue,t.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),C.userData.rockScan=t}let T=await es(C,q,c);Ra(C),await Gl();let E=await Ks(C,q,c,c===`mobile`&&!i);await Gl();let D=zl(o),O=await Rl(p,`pink`),k=await gc(p),A=xc(p),M=Js(p),ee=oc(p,k.marsh,k.shoreAngle),te=fc(p,C.userData.rockScan);Sc(p,C.userData.rockScan),await Gl();let N=new Ca(o,new ne(1,1,{type:s?it:$t,depthTexture:new _e(1,1,l)}));N.addPass(new wa(p,n));let P=new Wl(n,c);N.addPass(P);let F=new Ea(new d(256,144),.24,.55,1.12);N.addPass(F);let I=new ba(Bl),R=new Oa,re=new ba(ka),z=new ba(Vl);N.addPass(I),N.addPass(R),N.addPass(re),N.addPass(z);function B(e){D(p,e,c),e?v.set(-.19,.405,.95):v.set(.41,.31,.88),v.normalize().multiplyScalar(207),_.setScalar(1e6),p.fog.color.setHex(e?3491682:0xafc1bc),p.fog.density=e?.00265:.0017,g.color.setHex(e?0xb6d2ff:0xffdaac),g.intensity=e?1.74:2.81,x.color.setHex(e?9940960:0xd4e9f2),x.groundColor.setHex(e?3622236:6583916),x.intensity=e?.92:1.28,S.color.setHex(e?7443148:0xa1c9d9),S.intensity=e?.35:.65,o.toneMappingExposure=e?.86:1.02,F.strength=e?.35:.245,F.radius=.69,F.threshold=e?.95:1.11}function H(){let e=innerWidth,t=innerHeight,r=i?1:Lt(c,e,t,devicePixelRatio)*f;o.setPixelRatio(r),o.setSize(e,t,!1),N.setPixelRatio(r),N.setSize(e,t),F.setSize(Math.max(96,e*r*(c===`mobile`?.25:.65)),Math.max(64,t*r*(c===`mobile`?.25:.65))),re.uniforms.resolution.value.set(1/(e*r),1/(t*r)),I.uniforms.aspect.value=z.uniforms.aspect.value=n.aspect}function ie(e,t=!1){var n;let r=s?e:`mobile`;if(!t&&r===c)return c;let i=r===`mobile`;c=r,f=1;for(let e of[F,I,R,re])e.enabled=!i;z.enabled=i,T.setQuality(c),E.setQuality(c),P.setQuality(c),h.setQuality(c),(n=O.setQuality)==null||n.call(O,c);let a=i?512:1536;return g.shadow.mapSize.set(a,a),g.shadow.map&&(g.shadow.map.dispose(),g.shadow.map=null),u=null,H(),c}function ae(e,t,r,i,a=!1){var s;(s=e.bindWorld)==null||s.call(e,p),u!==r&&(B(r),u=r);let l=e.state;_.distanceToSquared(n.position)>100&&(_.copy(n.position),g.target.position.copy(_),g.position.copy(_).add(v),o.shadowMap.needsUpdate=!0);let d=E.lanterns.map(e=>({p:e,d:e.distanceToSquared(n.position)})).filter(e=>e.d<1089).sort((e,t)=>e.d-t.d);y.forEach((e,n)=>{let i=d[n];i&&e.position.copy(i.p),e.intensity=i?(r?51:13)*E.lanternFlame(t,i.p):0}),T.update(t,r,n),E.update(t,r,n,l.u);let f=k(e,n,t,r);p.fog.density=(r?.0027:.0018)*(1-f)+5e-5,M(e,t,r),ee(e,t,r),te(l.railProgress,t,r),A(e,t,n),P.enabled=f<.999;let b=i||a?e.pose:{...e.pose,stride:t*9.7+.74};O.update(b,t,r,e.view===`chase`),m(e.view===`first`&&b.mounted,b),h.update(e,t,O.sword.userData.tail);let x=c===`mobile`?z:I;x.uniforms.surge.value=l.boom,x.uniforms.velocity.value=L.smoothstep(l.speed,19,45),x.uniforms.night.value=Number(r),x.uniforms.phase.value=t,P.setConditions(t,r,1-f),N.render()}function oe(e){var t;let r=q(e.state.u),i=O.root.getWorldPosition(new V),s=O.torso.getWorldPosition(new V).project(n),c=a.getExtension(`WEBGL_debug_renderer_info`);return{renderer:a.getParameter((c==null?void 0:c.UNMASKED_RENDERER_WEBGL)||a.RENDERER),gpuError:a.getError(),model:O.diagnostics(),steps:h.diagnostics(),pixelRatio:o.getPixelRatio(),resources:{wood:E.textureSize,granite:T.textureSize,mist:T.mistCount,shadow:g.shadow.mapSize.x,singlePass:z.enabled},player:{visible:O.root.visible,world:i.toArray(),screen:[(1+s.x)/2,(1-s.y)/2],side:i.clone().sub(r.p).dot(r.right),height:i.y-e.pose.groundY},actors:p.children.filter(e=>e.name===`Player`||e.name===`Guide`).length,sword:e.view===`first`?!!e.pose.mounted:!!((t=O.sword)!=null&&t.visible&&O.root.visible)}}function se(){let e=O.torso.getWorldPosition(new V).sub(n.position),t=e.length(),r=new b(n.position,e.normalize(),.08,Math.max(.08,t-.08)),i=[];if(p.traverseVisible(e=>{e.userData.flightObstacle&&i.push(e)}),!i.length)throw Error(`Flight clearance check needs the generated rock surfaces`);return r.intersectObjects(i,!1).map(e=>Number(e.distance.toFixed(3)))}ie(c,!0);function ce(){f<=.64||(f=Math.max(.64,f*.84),H())}function le(){let e=O.root.visible;try{O.root.visible=!1,N.render(0)}finally{O.root.visible=e}}return{paint:ae,renderWithoutActor:le,resize:H,setQuality:ie,reduceResolution:ce,diagnostics:oe,blockedSightline:se,waterfallSources:T.waterfallSources,get preset(){return c}}}export{Kl as createDetailedView};