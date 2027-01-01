(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Vl(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Pe={},cs=[],Zt=()=>{},Ed=()=>!1,Mo=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Do=t=>t.startsWith("onUpdate:"),Je=Object.assign,jl=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},cm=Object.prototype.hasOwnProperty,ye=(t,e)=>cm.call(t,e),Y=Array.isArray,Ln=t=>si(t)==="[object Map]",Yr=t=>si(t)==="[object Set]",du=t=>si(t)==="[object Date]",ie=t=>typeof t=="function",He=t=>typeof t=="string",Et=t=>typeof t=="symbol",ke=t=>t!==null&&typeof t=="object",Sd=t=>(ke(t)||ie(t))&&ie(t.then)&&ie(t.catch),Id=Object.prototype.toString,si=t=>Id.call(t),um=t=>si(t).slice(8,-1),Td=t=>si(t)==="[object Object]",Lo=t=>He(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Ei=Vl(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),hm=1e4,Fo=t=>{let e=Object.create(null),n=0;return s=>{const i=e[s];return i!==void 0?i:(++n>hm&&(e=Object.create(null),n=1),e[s]=t(s))}},dm=/-\w/g,ft=Fo(t=>t.replace(dm,e=>e.slice(1).toUpperCase())),fm=/\B([A-Z])/g,Yn=Fo(t=>t.replace(fm,"-$1").toLowerCase()),$o=Fo(t=>t.charAt(0).toUpperCase()+t.slice(1)),va=Fo(t=>t?`on${$o(t)}`:""),Jt=(t,e)=>!Object.is(t,e),Br=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},kd=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},zl=t=>{const e=parseFloat(t);return isNaN(e)?t:e},pm=t=>{const e=He(t)?Number(t):NaN;return isNaN(e)?t:e};let fu;const Uo=()=>fu||(fu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ur(t){if(Y(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=He(s)?ym(s):ur(s);if(i)for(const r in i)e[r]=i[r]}return e}else if(He(t)||ke(t))return t}const gm=/;(?![^(]*\))/g,mm=/:([^]+)/,_m=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function ym(t){const e={};return t.replace(_m,n=>n.startsWith("/*")?"":n).split(gm).forEach(n=>{if(n){const s=n.split(mm);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function le(t){let e="";if(He(t))e=t;else if(Y(t))for(let n=0;n<t.length;n++){const s=le(t[n]);s&&(e+=s+" ")}else if(ke(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const vm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",wm=Vl(vm);function Ad(t){return!!t||t===""}function bm(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let i=0;s&&i<t.length;i++)s=Bo(t[i],e[i],n);return s}function pu(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),i=new Uint8Array(s.length);for(const r of t){let o=-1;for(let a=0;a<s.length;a++)if(!i[a]&&Bo(r,s[a],n)){o=a;break}if(o<0)return!1;i[o]=1}return!0}function xm(t,e,n){let s=Ln(t),i=Ln(e);if(s||i||(s=Yr(t),i=Yr(e),s||i))return s&&i?pu(t,e,n):!1;const r=Object.keys(t).length,o=Object.keys(e).length;if(r!==o)return!1;for(const a in t){const l=ye(t,a),u=ye(e,a);if(l&&!u||!l&&u||!Bo(t[a],e[a],n))return!1}return mu(t)===mu(e)}function gu(t,e,n,s){n||(n=[new Map,new Map]);const[i,r]=n;if(i.has(t)||r.has(e))return i.get(t)===e&&r.get(e)===t;i.set(t,e),r.set(e,t);const o=s(t,e,n);return i.delete(t),r.delete(e),o}function Bo(t,e,n){if(t===e)return!0;let s=du(t),i=du(e);return s||i?s&&i?t.getTime()===e.getTime():!1:(s=Et(t),i=Et(e),s||i?t===e:(s=Y(t),i=Y(e),s||i?s&&i?gu(t,e,n,bm):!1:(s=ke(t),i=ke(e),s||i?!s||!i?!1:gu(t,e,n,xm):String(t)===String(e))))}function mu(t){return Object.getPrototypeOf(t)===null&&t[Symbol.toPrimitive]==null&&typeof t.toString!="function"&&typeof t.valueOf!="function"?si(t):String(t)}const Rd=t=>!!(t&&t.__v_isRef===!0),A=t=>He(t)?t:t==null?"":Y(t)||ke(t)&&(t.toString===Id||!ie(t.toString))?Rd(t)?A(t.value):JSON.stringify(t,Nd,2):String(t),Nd=(t,e)=>Rd(e)?Nd(t,e.value):Ln(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],r)=>(n[wa(s,r)+" =>"]=i,n),{})}:Yr(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>wa(n))}:Et(e)?wa(e):ke(e)&&!Y(e)&&!Td(e)?String(e):e,wa=(t,e="")=>{var n;return Et(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Qe;class ql{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Qe&&(Qe.active?(this.parent=Qe,this.index=(Qe.scopes||(Qe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const i=this.scopes.slice();for(e=0,n=i.length;e<n;e++)i[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=Qe;try{return Qe=this,e()}finally{Qe=n}}}on(){++this._on===1&&(this.prevScope=Qe,Qe=this)}off(){if(this._on>0&&--this._on===0){if(Qe===this)Qe=this.prevScope;else{let e=Qe;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,s=i.length;n<s;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function Pd(t){return new ql(t)}function Gl(){return Qe}function Od(t,e=!1){Qe&&(Qe.active?Qe.cleanups.push(t):t())}let De;const ba=new WeakSet;class Md{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Qe&&(Qe.active?Qe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ba.has(this)&&(ba.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ld(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,_u(this),Fd(this);const e=De,n=Ut;De=this,Ut=!0;try{return this.fn()}finally{$d(this),De=e,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ql(e);this.deps=this.depsTail=void 0,_u(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ba.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){sl(this)&&this.run()}get dirty(){return sl(this)}}let Dd=0,Si,Ii;function Ld(t,e=!1){if(t.flags|=8,e){t.next=Ii,Ii=t;return}t.next=Si,Si=t}function Kl(){Dd++}function Yl(){if(--Dd>0)return;if(Ii){let e=Ii;for(Ii=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Si;){let e=Si;for(Si=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function Fd(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function $d(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),Ql(s),Cm(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function sl(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Ud(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Ud(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Wi)||(t.globalVersion=Wi,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!sl(t))))return;t.flags|=2;const e=t.dep,n=De,s=Ut;De=t,Ut=!0;try{Fd(t);const i=t.fn(t._value);(e.version===0||Jt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{De=n,Ut=s,$d(t),t.flags&=-3}}function Ql(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Ql(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Cm(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Ut=!0;const Bd=[];function tn(){Bd.push(Ut),Ut=!1}function nn(){const t=Bd.pop();Ut=t===void 0?!0:t}function _u(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=De;De=void 0;try{e()}finally{De=n}}}let Wi=0;class Em{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Jl{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!De||!Ut||De===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==De)n=this.activeLink=new Em(De,this),De.deps?(n.prevDep=De.depsTail,De.depsTail.nextDep=n,De.depsTail=n):De.deps=De.depsTail=n,Hd(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=De.depsTail,n.nextDep=void 0,De.depsTail.nextDep=n,De.depsTail=n,De.deps===n&&(De.deps=s)}return n}trigger(e){this.version++,Wi++,this.notify(e)}notify(e){Kl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Yl()}}}function Hd(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)Hd(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Qr=new WeakMap,hs=Symbol(""),il=Symbol(""),zs=Symbol("");function it(t,e,n){if(Ut&&De){let s=Qr.get(t);s||Qr.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new Jl),i.map=s,i.key=n),i.track()}}function fn(t,e,n,s,i,r){const o=Qr.get(t);if(!o){Wi++;return}const a=l=>{l&&l.trigger()};if(Kl(),e==="clear")o.forEach(a);else{const l=Y(t),u=l&&Lo(n);if(l&&n==="length"){const c=Number(s);o.forEach((h,f)=>{(f==="length"||f===zs||!Et(f)&&f>=c)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),u&&a(o.get(zs)),e){case"add":l?u&&a(o.get("length")):(a(o.get(hs)),Ln(t)&&a(o.get(il)));break;case"delete":l||(a(o.get(hs)),Ln(t)&&a(o.get(il)));break;case"set":Ln(t)&&a(o.get(hs));break}}Yl()}function Sm(t,e){const n=Qr.get(t);return n&&n.get(e)}function Rs(t){const e=_e(t);return e===t||(it(e,"iterate",zs),vt(t))?e:Vt(t)?Bt(t)?e.map(n=>Wn(St(n))):e.map(Wn):e.map(St)}function Ho(t){return it(t=_e(t),"iterate",zs),t}const Im=t=>Wn(St(t));function dn(t){return Vt(t)?Bt(t)?Im:Wn:St}const Tm={__proto__:null,[Symbol.iterator](){return xa(this,Symbol.iterator,dn(this))},concat(...t){return Rs(this).concat(...t.map(e=>Y(e)?Rs(e):e))},entries(){const t=dn(this);return xa(this,"entries",e=>(e[1]=t(e[1]),e))},every(t,e){return an(this,"every",t,e,void 0,arguments)},filter(t,e){return an(this,"filter",t,e,n=>n.map(dn(this)),arguments)},find(t,e){return an(this,"find",t,e,n=>dn(this)(n),arguments)},findIndex(t,e){return an(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return an(this,"findLast",t,e,n=>dn(this)(n),arguments)},findLastIndex(t,e){return an(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return an(this,"forEach",t,e,void 0,arguments)},includes(...t){return Ca(this,"includes",t)},indexOf(...t){return Ca(this,"indexOf",t)},join(t){return Rs(this).join(t)},lastIndexOf(...t){return Ca(this,"lastIndexOf",t)},map(t,e){return an(this,"map",t,e,void 0,arguments)},pop(){return di(this,"pop")},push(...t){return di(this,"push",t)},reduce(t,...e){return vu(this,"reduce",t,e)},reduceRight(t,...e){return vu(this,"reduceRight",t,e)},shift(){return di(this,"shift")},some(t,e){return an(this,"some",t,e,void 0,arguments)},splice(...t){return di(this,"splice",t)},toReversed(){return Rs(this).toReversed()},toSorted(t){return Rs(this).toSorted(t)},toSpliced(...t){return Rs(this).toSpliced(...t)},unshift(...t){return di(this,"unshift",t)},values(){return xa(this,"values",dn(this))}};function xa(t,e,n){const s=Ho(t),i=s[e],r=i.call(s);if(s!==t&&!vt(t)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>yu(r.next(),n),i!==Wd[e]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>yu(r._next(),n)}return r}function yu(t,e){return t.done||(t.value=e(t.value)),t}const Wd=Array.prototype;function an(t,e,n,s,i,r){const o=Ho(t),a=o!==t&&!vt(t),l=o[e];if(l!==Wd[e]){const h=l.apply(t,r);return a?St(h):h}let u=n;if(o!==t)if(a){const h=dn(t);u=function(f,w){return n.call(this,h(f),w,t)}}else n.length>2&&(u=function(h,f){return n.call(this,h,f,t)});const c=l.call(o,u,s);return a&&i?i(c):c}function vu(t,e,n,s){const i=Ho(t),r=i!==t&&!vt(t);let o=n,a=!1;if(i!==t)if(r){const u=dn(t);a=s.length===0,o=function(c,h,f){return a&&(a=!1,c=u(c)),n.call(this,c,u(h),f,t)}}else n.length>3&&(o=function(u,c,h){return n.call(this,u,c,h,t)});const l=i[e](o,...s);return a?dn(t)(l):l}function Ca(t,e,n){const s=_e(t);it(s,"iterate",zs);const i=s[e](...n);return(i===-1||i===!1)&&Vo(n[0])?(n[0]=_e(n[0]),s[e](...n)):i}function di(t,e,n=[]){tn(),Kl();const s=_e(t)[e].apply(t,n);return Yl(),nn(),s}const km=Vl("__proto__,__v_isRef,__isVue"),Vd=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Et));function Am(t){Et(t)||(t=String(t));const e=_e(this);return it(e,"has",t),e.hasOwnProperty(t)}class jd{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?Um:Kd:r?Gd:qd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=Y(e);if(!i){let l;if(o&&(l=Tm[n]))return l;if(n==="hasOwnProperty")return Am}const a=Reflect.get(e,n,qe(e)?e:s);if((Et(n)?Vd.has(n):km(n))||(i||it(e,"get",n),r))return a;if(qe(a)){const l=o&&Lo(n)?a:a.value;return i&&ke(l)?ol(l):l}return ke(a)?i?ol(a):Wo(a):a}}class zd extends jd{constructor(e=!1){super(!1,e)}set(e,n,s,i){let r=e[n];const o=Y(e)&&Lo(n);if(!this._isShallow){const u=Vt(r);if(!vt(s)&&!Vt(s)&&(r=_e(r),s=_e(s)),!o&&qe(r)&&!qe(s))return u||(r.value=s),!0}const a=o?Number(n)<e.length:ye(e,n),l=Reflect.set(e,n,s,qe(e)?e:i);return e===_e(i)&&l&&(a?Jt(s,r)&&fn(e,"set",n,s):fn(e,"add",n,s)),l}deleteProperty(e,n){const s=ye(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&fn(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!Et(n)||!Vd.has(n))&&it(e,"has",n),s}ownKeys(e){return it(e,"iterate",Y(e)?"length":hs),Reflect.ownKeys(e)}}class Rm extends jd{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Nm=new zd,Pm=new Rm,Om=new zd(!0);const rl=t=>t,Ar=t=>Reflect.getPrototypeOf(t);function Mm(t,e,n){return function(...s){const i=this.__v_raw,r=_e(i),o=Ln(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,u=i[t](...s),c=n?rl:e?Wn:St;return!e&&it(r,"iterate",l?il:hs),Je(Object.create(u),{next(){const{value:h,done:f}=u.next();return f?{value:h,done:f}:{value:a?[c(h[0]),c(h[1])]:c(h),done:f}}})}}function Rr(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Dm(t,e){const n={get(i){const r=this.__v_raw,o=_e(r),a=_e(i);t||(Jt(i,a)&&it(o,"get",i),it(o,"get",a));const{has:l}=Ar(o),u=e?rl:t?Wn:St;if(l.call(o,i))return u(r.get(i));if(l.call(o,a))return u(r.get(a));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&it(_e(i),"iterate",hs),i.size},has(i){const r=this.__v_raw,o=_e(r),a=_e(i);return t||(Jt(i,a)&&it(o,"has",i),it(o,"has",a)),i===a?r.has(i):r.has(i)||r.has(a)},forEach(i,r){const o=this,a=o.__v_raw,l=_e(a),u=e?rl:t?Wn:St;return!t&&it(l,"iterate",hs),a.forEach((c,h)=>i.call(r,u(c),u(h),o))}};return Je(n,t?{add:Rr("add"),set:Rr("set"),delete:Rr("delete"),clear:Rr("clear")}:{add(i){const r=_e(this),o=Ar(r),a=_e(i),l=!e&&!vt(i)&&!Vt(i)?a:i;return o.has.call(r,l)||Jt(i,l)&&o.has.call(r,i)||Jt(a,l)&&o.has.call(r,a)||(r.add(l),fn(r,"add",l,l)),this},set(i,r){!e&&!vt(r)&&!Vt(r)&&(r=_e(r));const o=_e(this),{has:a,get:l}=Ar(o);let u=a.call(o,i);u||(i=_e(i),u=a.call(o,i));const c=l.call(o,i);return o.set(i,r),u?Jt(r,c)&&fn(o,"set",i,r):fn(o,"add",i,r),this},delete(i){const r=_e(this),{has:o,get:a}=Ar(r);let l=o.call(r,i);l||(i=_e(i),l=o.call(r,i)),a&&a.call(r,i);const u=r.delete(i);return l&&fn(r,"delete",i,void 0),u},clear(){const i=_e(this),r=i.size!==0,o=i.clear();return r&&fn(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=Mm(i,t,e)}),n}function Xl(t,e){const n=Dm(t,e);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_isShallow"?e:i==="__v_raw"?s:Reflect.get(ye(n,i)&&i in s?n:s,i,r)}const Lm={get:Xl(!1,!1)},Fm={get:Xl(!1,!0)},$m={get:Xl(!0,!1)};const qd=new WeakMap,Gd=new WeakMap,Kd=new WeakMap,Um=new WeakMap;function Bm(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Wo(t){return Vt(t)?t:Zl(t,!1,Nm,Lm,qd)}function Hm(t){return Zl(t,!1,Om,Fm,Gd)}function ol(t){return Zl(t,!0,Pm,$m,Kd)}function Zl(t,e,n,s,i){if(!ke(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=i.get(t);if(r)return r;const o=Bm(um(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return i.set(t,a),a}function Bt(t){return Vt(t)?Bt(t.__v_raw):!!(t&&t.__v_isReactive)}function Vt(t){return!!(t&&t.__v_isReadonly)}function vt(t){return!!(t&&t.__v_isShallow)}function Vo(t){return t?!!t.__v_raw:!1}function _e(t){const e=t&&t.__v_raw;return e?_e(e):t}function ec(t){return!ye(t,"__v_skip")&&Object.isExtensible(t)&&kd(t,"__v_skip",!0),t}const St=t=>ke(t)?Wo(t):t,Wn=t=>ke(t)?ol(t):t;function qe(t){return t?t.__v_isRef===!0:!1}function tc(t){return Wm(t,!1)}function Wm(t,e){return qe(t)?t:new Vm(t,e)}class Vm{constructor(e,n){this.dep=new Jl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:_e(e),this._value=n?e:St(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||vt(e)||Vt(e);e=s?e:_e(e),Jt(e,n)&&(this._rawValue=e,this._value=s?e:St(e),this.dep.trigger())}}function d(t){return qe(t)?t.value:t}const jm={get:(t,e,n)=>e==="__v_raw"?t:d(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return qe(i)&&!qe(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function Yd(t){return Bt(t)?t:new Proxy(t,jm)}function zm(t){const e=Y(t)?new Array(t.length):{};for(const n in t)e[n]=Gm(t,n);return e}class qm{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=Et(n)?n:String(n),this._raw=_e(e);let i=!0,r=e;if(!Y(e)||Et(this._key)||!Lo(this._key))do i=!Vo(r)||vt(r);while(i&&(r=r.__v_raw));this._shallow=i}get value(){let e=this._object[this._key];return this._shallow&&(e=d(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&qe(this._raw[this._key])){const n=this._object[this._key];if(qe(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return Sm(this._raw,this._key)}}function Gm(t,e,n){return new qm(t,e,n)}class Km{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Jl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Wi-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&De!==this)return Ld(this,!0),!0}get value(){const e=this.dep.track();return Ud(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Ym(t,e,n=!1){let s,i;return ie(t)?s=t:(s=t.get,i=t.set),new Km(s,i,n)}const Nr={},Jr=new WeakMap;let is;function Qm(t,e=!1,n=is){if(n){let s=Jr.get(n);s||Jr.set(n,s=[]),s.push(t)}}function Jm(t,e,n=Pe){const{immediate:s,deep:i,once:r,scheduler:o,augmentJob:a,call:l,onStop:u}=n,c=ne=>i?ne:vt(ne)||i===!1||i===0?Gt(ne,1):Gt(ne);let h,f,w,y,v=!1,b=!1;if(qe(t)?(f=()=>t.value,v=vt(t)):Bt(t)?(f=()=>c(t),v=!0):Y(t)?(b=!0,v=t.some(ne=>Bt(ne)||vt(ne)),f=()=>t.map(ne=>{if(qe(ne))return ne.value;if(Bt(ne))return c(ne);if(ie(ne))return l?l(ne,2):ne()})):ie(t)?e?f=l?()=>l(t,2):t:f=()=>{if(w){tn();try{w()}finally{nn()}}const ne=is;is=h;try{return l?l(t,3,[y]):t(y)}finally{is=ne}}:f=Zt,e&&i){const ne=f,ue=i===!0?1/0:i;f=()=>Gt(ne(),b?ue+1:ue)}const P=Gl(),k=()=>{h.stop(),P&&P.active&&jl(P.effects,h)};let B=!1;if(r&&e){const ne=e;e=(...ue)=>{B=!0;try{return ne(...ue)}finally{k()}}}let V=b?new Array(t.length).fill(Nr):Nr;const se=ne=>{if(!(B||!(h.flags&1)||!h.dirty&&!ne))if(e){const ue=h.run();if(ne||i||v||(b?ue.some((H,z)=>Jt(H,V[z])):Jt(ue,V))){const H=is;tn();try{w&&w(),is=h;const z=[ue,V===Nr?void 0:b&&V[0]===Nr?[]:V,y];V=ue,l?l(e,3,z):e(...z)}finally{is=H,nn()}}}else h.run()};return a&&a(se),h=new Md(f),h.scheduler=o?()=>o(se,!1):se,y=ne=>Qm(ne,!1,h),w=h.onStop=()=>{const ne=Jr.get(h);if(ne){if(l)l(ne,4);else for(const ue of ne)ue();Jr.delete(h)}},u&&(h.onStop=()=>{w(),u()}),e?s?se(!0):V=h.run():o?o(se.bind(null,!0),!0):h.run(),k.pause=h.pause.bind(h),k.resume=h.resume.bind(h),k.stop=k,k}function Gt(t,e=1/0,n){if(e<=0||!ke(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,qe(t))Gt(t.value,e,n);else if(Y(t))if(Bt(t)&&!Vt(t)&&!vt(t)){const s=_e(t);it(s,"iterate",zs);for(let i=0;i<s.length;i++){const r=s[i];Gt(qe(r)?r:St(r),e,n)}}else for(let s=0;s<t.length;s++)Gt(t[s],e,n);else if(Yr(t)||Ln(t))t.forEach(s=>{Gt(s,e,n)});else if(Td(t)){for(const i in t)Gt(t[i],e,n);const s=_e(t);for(const i of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,i)&&Gt(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function hr(t,e,n,s){try{return s?t(...s):t()}catch(i){jo(i,e,n)}}function Rt(t,e,n,s){if(ie(t)){const i=hr(t,e,n,s);return i&&Sd(i)&&i.catch(r=>{jo(r,e,n,void 0,!0)}),i}if(Y(t)){const i=[];for(let r=0;r<t.length;r++)i.push(Rt(t[r],e,n,s));return i}}function jo(t,e,n,s=!0,i=!1){const r=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Pe;if(e){let l=e.parent;const u=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!i||l.scope.active)){for(let f=0;f<h.length;f++)if(h[f](t,u,c)===!1)return}l=l.parent}if(o){tn(),hr(o,null,10,[t,u,c]),nn();return}}Xm(t,n,r,s,a)}function Xm(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const ht=[];let Ot=-1;const Kt=[];let In=null,Ds=0;const Qd=Promise.resolve();let Xr=null;function nc(t){const e=Xr||Qd;return t?e.then(this?t.bind(this):t):e}function Zm(t){let e=Ot+1,n=ht.length;for(;e<n;){const s=e+n>>>1,i=ht[s],r=Vi(i);r<t||r===t&&i.flags&2?e=s+1:n=s}return e}function zo(t){if(!(t.flags&1)){const e=Vi(t),n=ht[ht.length-1];!n||!(t.flags&2)&&e>=Vi(n)?ht.push(t):ht.splice(Zm(e),0,t),t.flags|=1,Jd()}}function Jd(){Xr||(Xr=Qd.then(ef))}function e_(t){if(!Y(t))In&&t.id===-1?In.splice(Ds+1,0,t):t.flags&1||(Kt.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Kt.push(t[e]);Jd()}function Xd(t,e,n,s=Ot+1){for(;s<ht.length;s++){const i=ht[s];if(i&&i.flags&2){if(t&&i.id!==t.uid||e!==void 0&&!(i.id>=e))continue;ht.splice(s,1),s=t?s-1:Ot,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Zd(t,e,n=0){if(Kt.length){let s=Kt,i=0;if(e){s=[];for(let o=0;o<Kt.length;o++){const a=Kt[o];(a.i!==void 0?!a.i||a.i.uid<n:e.has(a))?Kt[i++]=a:s.push(a)}}const r=[...new Set(s)].sort((o,a)=>Vi(o)-Vi(a));if(Kt.length=i,In){for(let o=0;o<r.length;o++)In.push(r[o]);return}for(In=r,Ds=0;Ds<In.length;Ds++){const o=In[Ds];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}In=null,Ds=0}}let Ea=!1;function t_(t,e){if(Ea){t();return}const n=e===void 0?void 0:new Set(Kt);t(),Ea=!0;try{Xd(void 0,e),Zd(void 0,n,e)}finally{Ea=!1}}const Vi=t=>t.id==null?t.flags&2?-1:1/0:t.id;function ef(t){try{for(Ot=0;Ot<ht.length;Ot++){const e=ht[Ot];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),hr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Ot<ht.length;Ot++){const e=ht[Ot];e&&(e.flags&=-2)}Ot=-1,ht.length=0,Zd(),Xr=null,(ht.length||Kt.length)&&ef()}}let rt=null,tf=null;function Zr(t){const e=rt;return rt=t,tf=t&&t.type.__scopeId||null,e}function Me(t,e=rt,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&so(-1);const r=Zr(e),o=yn.length;let a;try{a=t(...i)}finally{for(let l=yn.length;l>o;l--)oc();Zr(r),s._d&&so(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Pn(t,e){if(rt===null)return t;const n=Qo(rt),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){const r=e[i];let o=r[0];const a=r[1],l=r[2],u=r[3]===void 0?Pe:r[3];o&&(ie(o)&&(o={mounted:o,updated:o}),o.deep&&Gt(a),s.push({dir:o,instance:n,value:a,oldValue:void 0,arg:l,modifiers:u}))}return t}function Xn(t,e,n,s){let i=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=t,t._mount=a)}else if(s==="mounted"){const a=t._latest;t._mount=t._latest=void 0,a&&(i=a,a._mount=void 0)}const r=i.dirs,o=e&&e.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:s==="mounted"&&l.oldValue!==void 0&&(l=Je({},l,{oldValue:void 0}));let u=l.dir[s];u&&(tn(),Rt(u,n,8,[t.el,l,i,e]),nn())}}function n_(t,e){if(at){let n=at.provides;const s=at.parent&&at.parent.provides;s===n&&(n=at.provides=Object.create(s)),n[t]=e}}function Ti(t,e,n=!1){const s=ac();if(s||fs){let i=fs?fs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&ie(e)?e.call(s&&s.proxy):e}}function s_(){return!!(ac()||fs)}const i_=Symbol.for("v-scx"),r_=()=>Ti(i_);function ki(t,e,n){return nf(t,e,n)}function nf(t,e,n=Pe){const{immediate:s,deep:i,flush:r,once:o}=n,a=Je({},n),l=e&&s||!e&&r!=="post";let u;if(Ki){if(r==="sync"){const y=r_();u=y.__watcherHandles||(y.__watcherHandles=[])}else if(!l){const y=()=>{};return y.stop=Zt,y.resume=Zt,y.pause=Zt,y}}let c=at,h;if(c&&Gl()!==c.scope)if(c.scope.active){const y=c.scope.run(()=>new ql);y.run(()=>Od(()=>Promise.resolve().then(()=>{c=null,h&&(h.i=null)}))),a.onStop=()=>y.stop()}else c=null;a.call=(y,v,b)=>Rt(y,c,v,b);let f=!1;r==="post"?a.scheduler=y=>{y.i=c,ut(y,c&&c.suspense)}:r!=="sync"&&(f=!0,a.scheduler=(y,v)=>{v?y():zo(y)}),a.augmentJob=y=>{h=y,e&&(y.flags|=4),f&&(y.flags|=2,c&&(y.id=c.uid,y.i=c))};const w=Jm(t,e,a);return Ki&&(u?u.push(w):l&&w()),w}function o_(t,e,n){const s=this.proxy,i=He(t)?t.includes(".")?sf(s,t):()=>s[t]:t.bind(s,s);let r;ie(e)?r=e:(r=e.handler,n=e);const o=fr(this),a=nf(i,r.bind(s),n);return o(),a}function sf(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const a_=Symbol("_vte"),qo=t=>t.__isTeleport,xt=Symbol("_leaveCb"),fi=Symbol("_enterCb");function l_(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return dr(()=>{t.isMounted=!0}),sc(()=>{t.isUnmounting=!0}),t}const Tt=[Function,Array],rf={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Tt,onEnter:Tt,onAfterEnter:Tt,onEnterCancelled:Tt,onBeforeLeave:Tt,onLeave:Tt,onAfterLeave:Tt,onLeaveCancelled:Tt,onBeforeAppear:Tt,onAppear:Tt,onAfterAppear:Tt,onAppearCancelled:Tt},c_={name:"BaseTransition",props:rf,setup(t,{slots:e}){const n=ac(),s=l_();return()=>{const i=e.default&&lf(e.default(),!0),r=i&&i.length?of(i):n.subTree?Ee():void 0;if(!r)return;const o=_e(t),{mode:a}=o;if(s.isLeaving)return Sa(r);const l=eo(r);if(!l)return Sa(r);const u=al(l,o,s,n);l.type!==ot&&ds(l,u);let c=n.subTree&&eo(n.subTree);if(c&&c.type!==ot&&!as(c,l)&&ji(n.subTree)){let h=al(c,o,s,n);if(ds(c,h),a==="out-in"&&l.type!==ot)return s.isLeaving=!0,h.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const f=()=>{n.job.flags&8||n.update()};f.i=n,zo(f)}else n.update();delete h.afterLeave,c=void 0},Sa(r);a==="in-out"&&l.type!==ot?h.delayLeave=(f,w,y)=>{const v=af(s,c);v[String(c.key)]=c,f[xt]=()=>{w(),f[xt]=void 0,delete u.delayedLeave,delete h.delayLeave,c=void 0},u.delayedLeave=()=>{y(),delete u.delayedLeave,delete h.delayLeave,c=void 0}}:c=void 0}else c&&(c=void 0);return r}}};function of(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==ot){e=n;break}}return e}const u_=c_;function af(t,e){const{leavingVNodes:n}=t;let s=n.get(e.type);return s||(s=Object.create(null),n.set(e.type,s)),s}function al(t,e,n,s){const{appear:i,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:u,onEnterCancelled:c,onBeforeLeave:h,onLeave:f,onAfterLeave:w,onLeaveCancelled:y,onBeforeAppear:v,onAppear:b,onAfterAppear:P,onAppearCancelled:k}=e,B=String(t.key),V=af(n,t),se=(H,z)=>{H&&Rt(H,s,9,z)},ne=(H,z)=>{const re=z[1];se(H,z),Y(H)?H.every(ve=>ve.length<=1)&&re():H.length<=1&&re()},ue={mode:r,persisted:o,beforeEnter(H){let z=a;if(!n.isMounted)if(i)z=v||a;else return;H[xt]&&H[xt](!0);const re=V[B];if(re&&as(t,re)){let ve=re.el[xt];if(!ve){const $=ji(re);ve=$&&$.el[xt]}ve&&ve()}se(z,[H])},enter(H){if(H[xt]){ue.delayedLeave&&ue.delayedLeave();return}let z=l,re=u,ve=c;if(!n.isMounted)if(i)z=b||l,re=P||u,ve=k||c;else return;let $=!1;H[fi]=Ke=>{$||($=!0,Ke?se(ve,[H]):se(re,[H]),ue.delayedLeave&&ue.delayedLeave(),H[fi]=void 0)};const we=H[fi].bind(null,!1);z?ne(z,[H,we]):we()},leave(H,z){const re=String(t.key);if(H[fi]&&H[fi](!0),n.isUnmounting)return z();se(h,[H]);let ve=!1;H[xt]=we=>{ve||(ve=!0,z(),we?se(y,[H]):se(w,[H]),H[xt]=void 0,V[re]===t&&delete V[re])};const $=H[xt].bind(null,!1);V[re]=t,f?ne(f,[H,$]):$()},clone(H){const z=al(H,e,n,s);return z.afterLeave=()=>{ue.afterLeave&&ue.afterLeave()},z.delayLeave=(re,ve,$)=>{ue.delayLeave?ue.delayLeave(re,ve,$):$()},z.delayedLeave=()=>{ue.delayedLeave&&ue.delayedLeave()},z}};return ue}function Sa(t){if(Go(t))return t=Vn(t),t.children=null,t}function eo(t){if(!Go(t))return qo(t.type)&&t.children?of(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&ie(n.default))return n.default()}}function ds(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;ds(qo(n.type)&&eo(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&ds(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===q&&Y(t.children)){const n=_f(t.children,!1);n&&ds(n,e)}}function lf(t,e=!1,n){let s=[],i=0;for(let r=0;r<t.length;r++){let o=t[r];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:r);o.type===q?(o.patchFlag&128&&i++,s=s.concat(lf(o.children,e,a))):(e||o.type!==ot)&&s.push(a!=null?Vn(o,{key:a}):o)}if(i>1)for(let r=0;r<s.length;r++)s[r].patchFlag=-2;return s}function ji(t){if(t.component)return ji(t.component.subTree);if(t.type===q){const e=Y(t.children)&&_f(t.children,!1);return e?ji(e):void 0}if(t.type!==ot)return t}function cf(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function wu(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const to=new WeakMap;function Ai(t,e,n,s,i=!1){if(Y(t)){t.forEach((v,b)=>Ai(v,e&&(Y(e)?e[b]:e),n,s,i));return}if($s(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ai(t,e,n,s.component.subTree);return}const r=s.shapeFlag&4?Qo(s.component):s.el,o=i?null:r,{i:a,r:l}=t,u=e&&e.r,c=a.refs===Pe?a.refs={}:a.refs,h=a.setupState,f=_e(h),w=h===Pe?Ed:v=>wu(c,v)?!1:ye(f,v),y=(v,b)=>!(b&&wu(c,b));if(u!=null&&u!==l){if(bu(e),He(u))c[u]=null,w(u)&&(h[u]=null);else if(qe(u)){const v=e;y(u,v.k)&&(u.value=null),v.k&&(c[v.k]=null)}}if(ie(l))hr(l,a,12,[o,c]);else{const v=He(l),b=qe(l);if(v||b){const P=()=>{if(t.f){const k=v?w(l)?h[l]:c[l]:y()||!t.k?l.value:c[t.k];if(i)Y(k)&&jl(k,r);else if(Y(k))k.includes(r)||k.push(r);else if(v)c[l]=[r],w(l)&&(h[l]=c[l]);else{const B=[r];y(l,t.k)&&(l.value=B),t.k&&(c[t.k]=B)}}else v?(c[l]=o,w(l)&&(h[l]=o)):b&&(y(l,t.k)&&(l.value=o),t.k&&(c[t.k]=o))};if(o){const k=()=>{P(),to.delete(t)};k.id=-1,to.set(t,k),ut(k,n)}else bu(t),P()}}}function bu(t){const e=to.get(t);e&&(e.flags|=8,to.delete(t))}Uo().requestIdleCallback;Uo().cancelIdleCallback;const $s=t=>!!t.type.__asyncLoader,Go=t=>t.type.__isKeepAlive;function h_(t,e){uf(t,"a",e)}function d_(t,e){uf(t,"da",e)}function uf(t,e,n=at){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(zi(e,s,n),n){let i=n.parent;for(;i&&i.parent;)Go(i.parent.vnode)&&f_(s,e,n,i),i=i.parent}}function f_(t,e,n,s){const i=zi(e,t,s,!0),r=zi("um",()=>jl(s[e],i),n);r.flags=16}function zi(t,e,n=at,s=!1){if(n){const i=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{tn();const a=fr(n),l=Rt(e,n,t,o);return a(),nn(),l});return s?i.unshift(r):i.push(r),r}}const bn=t=>(e,n=at)=>{(!Ki||t==="sp")&&zi(t,(...s)=>e(...s),n)},p_=bn("bm"),dr=bn("m"),g_=bn("bu"),m_=bn("u"),sc=bn("bum"),__=bn("um"),y_=bn("sp"),v_=bn("rtg"),w_=bn("rtc");function b_(t,e=at){zi("ec",t,e)}const x_="components",hf=Symbol.for("v-ndc");function C_(t){return He(t)?E_(x_,t,!1)||t:t||hf}function E_(t,e,n=!0,s=!1){const i=rt||at;if(i){const r=i.type;{const a=cy(r,!1);if(a&&(a===e||a===ft(e)||a===$o(ft(e))))return r}const o=xu(i[t]||r[t],e)||xu(i.appContext[t],e);return!o&&s?r:o}}function xu(t,e){return t&&(t[e]||t[ft(e)]||t[$o(ft(e))])}function Fe(t,e,n,s){let i;const r=n,o=Y(t);if(o||He(t)){const a=o&&Bt(t);let l=!1,u=!1;a&&(l=!vt(t),u=Vt(t),t=Ho(t)),i=new Array(t.length);for(let c=0,h=t.length;c<h;c++)i[c]=e(l?u?Wn(St(t[c])):St(t[c]):t[c],c,void 0,r)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)i=[];else{i=new Array(t);for(let a=0;a<t;a++)i[a]=e(a+1,a,void 0,r)}else if(ke(t))if(t[Symbol.iterator])i=Array.from(t,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(t);i=new Array(a.length);for(let l=0,u=a.length;l<u;l++){const c=a[l];i[l]=e(t[c],c,l,r)}}else i=[];return i}function S_(t,e,n,s,i,r){if(n==null&&(n={}),rt.ce||rt.parent&&$s(rt.parent)&&rt.parent.ce){const u=n,c=Object.keys(u).length>0;return E(),gs(q,null,[O("slot",u,s)],c?-2:64)}let o=t[e];o&&o._c&&(o._d=!1);const a=yn.length;E();let l;try{const u=o&&df(o(n)),c=n.key||r||u&&u.key;l=gs(q,{key:(c&&!Et(c)?c:`_${e}`)+(!u&&s?"_fb":"")},u||(s?s():[]),u&&t._===1?64:-2)}catch(u){for(let c=yn.length;c>a;c--)oc();throw u}finally{o&&o._c&&(o._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function df(t){return t.some(e=>qs(e)?!(e.type===ot||e.type===q&&!df(e.children)):!0)?t:null}const ll=t=>t?Of(t)?Qo(t):ll(t.parent):null,Ri=Je(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>ll(t.parent),$root:t=>ll(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>pf(t),$forceUpdate:t=>t.f||(t.f=()=>{zo(t.update)}),$nextTick:t=>t.n||(t.n=nc.bind(t.proxy)),$watch:t=>o_.bind(t)}),Ia=(t,e)=>t!==Pe&&!t.__isScriptSetup&&ye(t,e),I_={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return r[e]}else{if(Ia(s,e))return o[e]=1,s[e];if(i!==Pe&&ye(i,e))return o[e]=2,i[e];if(ye(r,e))return o[e]=3,r[e];if(n!==Pe&&ye(n,e))return o[e]=4,n[e];cl&&(o[e]=0)}}const u=Ri[e];let c,h;if(u)return e==="$attrs"&&it(t.attrs,"get",""),u(t);if((c=a.__cssModules)&&(c=c[e]))return c;if(n!==Pe&&ye(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,ye(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:r}=t;return Ia(i,e)?(i[e]=n,!0):s!==Pe&&ye(s,e)?(s[e]=n,!0):ye(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:r,type:o}},a){let l;return!!(n[a]||t!==Pe&&a[0]!=="$"&&ye(t,a)||Ia(e,a)||ye(r,a)||ye(s,a)||ye(Ri,a)||ye(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:ye(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Cu(t){return Y(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let cl=!0;function T_(t){const e=pf(t),n=t.proxy,s=t.ctx;cl=!1,e.beforeCreate&&Eu(e.beforeCreate,t,"bc");const{data:i,computed:r,methods:o,watch:a,provide:l,inject:u,created:c,beforeMount:h,mounted:f,beforeUpdate:w,updated:y,activated:v,deactivated:b,beforeDestroy:P,beforeUnmount:k,destroyed:B,unmounted:V,render:se,renderTracked:ne,renderTriggered:ue,errorCaptured:H,serverPrefetch:z,expose:re,inheritAttrs:ve,components:$,directives:we,filters:Ke}=e;if(u&&k_(u,s,null),o)for(const fe in o){const Re=o[fe];ie(Re)&&(s[fe]=Re.bind(n))}if(i){const fe=i.call(n,n);ke(fe)&&(t.data=Wo(fe))}if(cl=!0,r)for(const fe in r){const Re=r[fe],on=ie(Re)?Re.bind(n,n):ie(Re.get)?Re.get.bind(n,n):Zt,C=!ie(Re)&&ie(Re.set)?Re.set.bind(n):Zt,_=Ue({get:on,set:C});Object.defineProperty(s,fe,{enumerable:!0,configurable:!0,get:()=>_.value,set:j=>_.value=j})}if(a)for(const fe in a)ff(a[fe],s,n,fe);if(l){const fe=ie(l)?l.call(n):l;Reflect.ownKeys(fe).forEach(Re=>{n_(Re,fe[Re])})}c&&Eu(c,t,"c");function Se(fe,Re){Y(Re)?Re.forEach(on=>fe(on.bind(n))):Re&&fe(Re.bind(n))}if(Se(p_,h),Se(dr,f),Se(g_,w),Se(m_,y),Se(h_,v),Se(d_,b),Se(b_,H),Se(w_,ne),Se(v_,ue),Se(sc,k),Se(__,V),Se(y_,z),Y(re))if(re.length){const fe=t.exposed||(t.exposed={});re.forEach(Re=>{Object.defineProperty(fe,Re,{get:()=>n[Re],set:on=>n[Re]=on,enumerable:!0})})}else t.exposed||(t.exposed={});se&&t.render===Zt&&(t.render=se),ve!=null&&(t.inheritAttrs=ve),$&&(t.components=$),we&&(t.directives=we),z&&cf(t)}function k_(t,e,n=Zt){Y(t)&&(t=ul(t));for(const s in t){const i=t[s];let r;ke(i)?"default"in i?r=Ti(i.from||s,i.default,!0):r=Ti(i.from||s):r=Ti(i),qe(r)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[s]=r}}function Eu(t,e,n){Rt(Y(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function ff(t,e,n,s){let i=s.includes(".")?sf(n,s):()=>n[s];if(He(t)){const r=e[t];ie(r)&&ki(i,r)}else if(ie(t))ki(i,t.bind(n));else if(ke(t))if(Y(t))t.forEach(r=>ff(r,e,n,s));else{const r=ie(t.handler)?t.handler.bind(n):e[t.handler];ie(r)&&ki(i,r,t)}}function pf(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!i.length&&!n&&!s?l=e:(l={},i.length&&i.forEach(u=>no(l,u,o,!0)),no(l,e,o)),ke(e)&&r.set(e,l),l}function no(t,e,n,s=!1){const{mixins:i,extends:r}=e;r&&no(t,r,n,!0),i&&i.forEach(o=>no(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=A_[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const A_={data:Su,props:Iu,emits:Iu,methods:xi,computed:xi,beforeCreate:ct,created:ct,beforeMount:ct,mounted:ct,beforeUpdate:ct,updated:ct,beforeDestroy:ct,beforeUnmount:ct,destroyed:ct,unmounted:ct,activated:ct,deactivated:ct,errorCaptured:ct,serverPrefetch:ct,components:xi,directives:xi,watch:N_,provide:Su,inject:R_};function Su(t,e){return e?t?function(){return Je(ie(t)?t.call(this,this):t,ie(e)?e.call(this,this):e)}:e:t}function R_(t,e){return xi(ul(t),ul(e))}function ul(t){if(Y(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function ct(t,e){return t?[...new Set([].concat(t,e))]:e}function xi(t,e){return t?Je(Object.create(null),t,e):e}function Iu(t,e){return t?Y(t)&&Y(e)?[...new Set([...t,...e])]:Je(Object.create(null),Cu(t),Cu(e??{})):e}function N_(t,e){if(!t)return e;if(!e)return t;const n=Je(Object.create(null),t);for(const s in e)n[s]=ct(t[s],e[s]);return n}function gf(){return{app:null,config:{isNativeTag:Ed,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let P_=0;function O_(t,e){return function(s,i=null){ie(s)||(s=Je({},s)),i!=null&&!ke(i)&&(i=null);const r=gf(),o=new WeakSet,a=[];let l=!1;const u=r.app={_uid:P_++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:dy,get config(){return r.config},set config(c){},use(c,...h){return o.has(c)||(c&&ie(c.install)?(o.add(c),c.install(u,...h)):ie(c)&&(o.add(c),c(u,...h))),u},mixin(c){return r.mixins.includes(c)||r.mixins.push(c),u},component(c,h){return h?(r.components[c]=h,u):r.components[c]},directive(c,h){return h?(r.directives[c]=h,u):r.directives[c]},mount(c,h,f){if(!l){const w=u._ceVNode||O(s,i);return w.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),t(w,c,f),l=!0,u._container=c,c.__vue_app__=u,Qo(w.component)}},onUnmount(c){a.push(c)},unmount(){l&&(Rt(a,u._instance,16),t(null,u._container),delete u._container.__vue_app__)},provide(c,h){return r.provides[c]=h,u},runWithContext(c){const h=fs;fs=u;try{return c()}finally{fs=h}}};return u}}let fs=null;const M_=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${ft(e)}Modifiers`]||t[`${Yn(e)}Modifiers`];function D_(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Pe;let i=n;const r=e.startsWith("update:"),o=r&&M_(s,e.slice(7));o&&(o.trim&&(i=n.map(c=>He(c)?c.trim():c)),o.number&&(i=i.map(zl)));let a,l=s[a=va(e)]||s[a=va(ft(e))];!l&&r&&(l=s[a=va(Yn(e))]),l&&Rt(l,t,6,i);const u=s[a+"Once"];if(u){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Rt(u,t,6,i)}}const L_=new WeakMap;function mf(t,e,n=!1){const s=n?L_:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const r=t.emits;let o={},a=!1;if(!ie(t)){const l=u=>{const c=mf(u,e,!0);c&&(a=!0,Je(o,c))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(ke(t)&&s.set(t,null),null):(Y(r)?r.forEach(l=>o[l]=null):Je(o,r),ke(t)&&s.set(t,o),o)}function Ko(t,e){return!t||!Mo(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),ye(t,e[0].toLowerCase()+e.slice(1))||ye(t,Yn(e))||ye(t,e))}function Tu(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:o,attrs:a,emit:l,render:u,renderCache:c,props:h,data:f,setupState:w,ctx:y,inheritAttrs:v}=t,b=Zr(t);let P,k;try{if(n.shapeFlag&4){const V=i||s,se=V;P=Yt(u.call(se,V,c,h,w,f,y)),k=a}else{const V=e;P=Yt(V.length>1?V(h,{attrs:a,slots:o,emit:l}):V(h,null)),k=e.props?a:F_(a)}}catch(V){yn.length=0,jo(V,t,1),P=O(ot)}let B=P;if(k&&v!==!1){const V=Object.keys(k),{shapeFlag:se}=B;V.length&&se&7&&(r&&V.some(Do)&&(k=$_(k,r)),B=Vn(B,k,!1,!0))}if(n.dirs&&(B=Vn(B,null,!1,!0),B.dirs=B.dirs?B.dirs.concat(n.dirs):n.dirs),n.transition){const V=qo(B.type)&&eo(B)||B;ds(V,n.transition)}return P=B,Zr(b),P}function _f(t,e=!0){let n;for(let s=0;s<t.length;s++){const i=t[s];if(qs(i)){if(i.type!==ot||i.children==="v-if"){if(n)return;n=i}}else return}return n}const F_=t=>{let e;for(const n in t)(n==="class"||n==="style"||Mo(n))&&((e||(e={}))[n]=t[n]);return e},$_=(t,e)=>{const n={};for(const s in t)(!Do(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function U_(t,e,n){const{props:s,children:i,component:r}=t,{props:o,children:a,patchFlag:l}=e,u=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?ku(s,o,u):!!o;if(l&8){const c=e.dynamicProps;for(let h=0;h<c.length;h++){const f=c[h];if(yf(o,s,f)&&!Ko(u,f))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?ku(s,o,u):!0:!!o;return!1}function ku(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(!ye(t,r)||yf(e,t,r)&&!Ko(n,r))return!0}return!1}function yf(t,e,n){const s=t[n],i=e[n];return n==="style"&&ke(s)&&ke(i)?!Bo(s,i):s!==i}function B_({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const vf={},wf=()=>Object.create(vf),bf=t=>Object.getPrototypeOf(t)===vf;function H_(t,e,n,s=!1){const i={},r=wf();t.propsDefaults=Object.create(null),xf(t,e,i,r);for(const o in t.propsOptions[0])o in i||(i[o]=void 0);n?t.props=s?i:Hm(i):t.type.props?t.props=i:t.props=r,t.attrs=r}function W_(t,e,n,s){const{props:i,attrs:r,vnode:{patchFlag:o}}=t,a=_e(i),[l]=t.propsOptions;let u=!1;if((s||o>0)&&!(o&16)){if(o&8){const c=t.vnode.dynamicProps;for(let h=0;h<c.length;h++){let f=c[h];if(Ko(t.emitsOptions,f))continue;const w=e[f];if(l)if(ye(r,f))w!==r[f]&&(r[f]=w,u=!0);else{const y=ft(f);i[y]=hl(l,a,y,w,t,!1)}else w!==r[f]&&(r[f]=w,u=!0)}}}else{xf(t,e,i,r)&&(u=!0);let c;for(const h in a)(!e||!ye(e,h)&&((c=Yn(h))===h||!ye(e,c)))&&(l?n&&(n[h]!==void 0||n[c]!==void 0)&&(i[h]=hl(l,a,h,void 0,t,!0)):delete i[h]);if(r!==a)for(const h in r)(!e||!ye(e,h))&&(delete r[h],u=!0)}u&&fn(t.attrs,"set","")}function xf(t,e,n,s){const[i,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(Ei(l))continue;const u=e[l];let c;i&&ye(i,c=ft(l))?!r||!r.includes(c)?n[c]=u:(a||(a={}))[c]=u:Ko(t.emitsOptions,l)||(!(l in s)||u!==s[l])&&(s[l]=u,o=!0)}if(r){const l=_e(n),u=a||Pe;for(let c=0;c<r.length;c++){const h=r[c];n[h]=hl(i,l,h,u[h],t,!ye(u,h))}}return o}function hl(t,e,n,s,i,r){const o=t[n];if(o!=null){const a=ye(o,"default");if(a&&s===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ie(l)){const{propsDefaults:u}=i;if(n in u)s=u[n];else{const c=fr(i);s=u[n]=l.call(null,e),c()}}else s=l;i.ce&&i.ce._setProp(n,s)}o[0]&&(r&&!a?s=!1:o[1]&&(s===""||s===Yn(n))&&(s=!0))}return s}const V_=new WeakMap;function Cf(t,e,n=!1){const s=n?V_:e.propsCache,i=s.get(t);if(i)return i;const r=t.props,o={},a=[];let l=!1;if(!ie(t)){const c=h=>{l=!0;const[f,w]=Cf(h,e,!0);Je(o,f),w&&a.push(...w)};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}if(!r&&!l)return ke(t)&&s.set(t,cs),cs;if(Y(r))for(let c=0;c<r.length;c++){const h=ft(r[c]);Au(h)&&(o[h]=Pe)}else if(r)for(const c in r){const h=ft(c);if(Au(h)){const f=r[c],w=o[h]=Y(f)||ie(f)?{type:f}:Je({},f),y=w.type;let v=!1,b=!0;if(Y(y))for(let P=0;P<y.length;++P){const k=y[P],B=ie(k)&&k.name;if(B==="Boolean"){v=!0;break}else B==="String"&&(b=!1)}else v=ie(y)&&y.name==="Boolean";w[0]=v,w[1]=b,(v||ye(w,"default"))&&a.push(h)}}const u=[o,a];return ke(t)&&s.set(t,u),u}function Au(t){return t[0]!=="$"&&!Ei(t)}const ic=t=>t==="_"||t==="_ctx"||t==="$stable",rc=t=>Y(t)?t.map(Yt):[Yt(t)],j_=(t,e,n)=>{if(e._n)return e;const s=Me((...i)=>rc(e(...i)),n);return s._c=!1,s},Ef=(t,e,n)=>{const s=t._ctx;for(const i in t){if(ic(i))continue;const r=t[i];if(ie(r))e[i]=j_(i,r,s);else if(r!=null){const o=rc(r);e[i]=()=>o}}},Sf=(t,e)=>{const n=rc(e);t.slots.default=()=>n},If=(t,e,n)=>{for(const s in e)(n||!ic(s))&&(t[s]=e[s])},z_=(t,e,n)=>{const s=t.slots=wf();if(t.vnode.shapeFlag&32){const i=e._;i?(If(s,e,n),n&&kd(s,"_",i,!0)):Ef(e,s)}else e&&Sf(t,e)},q_=(t,e,n)=>{const{vnode:s,slots:i}=t;let r=!0,o=Pe;if(s.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:If(i,e,n):(r=!e.$stable,Ef(e,i)),o=e}else e&&(Sf(t,e),o={default:1});if(r)for(const a in i)!ic(a)&&o[a]==null&&delete i[a]},ut=X_;function G_(t){return K_(t)}function K_(t,e){const n=Uo();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:o,createText:a,createComment:l,setText:u,setElementText:c,parentNode:h,nextSibling:f,setScopeId:w=Zt,insertStaticContent:y}=t,v=(p,m,x,S=null,T=null,N=null,M=void 0,D=null,L=!!m.dynamicChildren)=>{if(p===m)return;p&&!as(p,m)&&(S=Q(p),j(p,T,N,!0),p=null),m.patchFlag===-2&&(L=!1,m.dynamicChildren=null),m.dynamicChildren&&p&&p.dynamicChildren&&p.dynamicChildren.hasOnce&&(m.dynamicChildren===cs&&(m.dynamicChildren=[]),m.dynamicChildren.hasOnce=!0);const{type:R,ref:G,shapeFlag:U}=m;switch(R){case Yo:b(p,m,x,S);break;case ot:P(p,m,x,S);break;case Pi:p==null&&k(m,x,S,M);break;case q:$(p,m,x,S,T,N,M,D,L);break;default:U&1?se(p,m,x,S,T,N,M,D,L):U&6?we(p,m,x,S,T,N,M,D,L):(U&64||U&128)&&R.process(p,m,x,S,T,N,M,D,L,be)}G!=null&&T?Ai(G,p&&p.ref,N,m||p,!m):G==null&&p&&p.ref!=null&&Ai(p.ref,null,N,p,!0)},b=(p,m,x,S)=>{if(p==null)s(m.el=a(m.children),x,S);else{const T=m.el=p.el;m.children!==p.children&&u(T,m.children)}},P=(p,m,x,S)=>{p==null?s(m.el=l(m.children||""),x,S):m.el=p.el},k=(p,m,x,S)=>{[p.el,p.anchor]=y(p.children,m,x,S,p.el,p.anchor)},B=({el:p,anchor:m},x,S)=>{let T;for(;p&&p!==m;)T=f(p),s(p,x,S),p=T;s(m,x,S)},V=({el:p,anchor:m})=>{let x;for(;p&&p!==m;)x=f(p),i(p),p=x;i(m)},se=(p,m,x,S,T,N,M,D,L)=>{if(m.type==="svg"?M="svg":m.type==="math"&&(M="mathml"),p==null)ne(m,x,S,T,N,M,D,L);else{const R=p.el&&p.el._isVueCE?p.el:null;try{R&&R._beginPatch(),z(p,m,T,N,M,D,L)}finally{R&&R._endPatch()}}},ne=(p,m,x,S,T,N,M,D)=>{let L,R;const{props:G,shapeFlag:U,transition:K,dirs:X}=p;if(L=p.el=o(p.type,N,G&&G.is,G),U&8?c(L,p.children):U&16&&H(p.children,L,null,S,T,Ta(p,N),M,D),X&&Xn(p,null,S,"created"),ue(L,p,p.scopeId,M,S),G){for(const Ie in G)Ie!=="value"&&!Ei(Ie)&&r(L,Ie,null,G[Ie],N,S);"value"in G&&r(L,"value",null,G.value,N),(R=G.onVnodeBeforeMount)&&qt(R,S,p)}X&&Xn(p,null,S,"beforeMount");const me=Y_(T,K);me?K.beforeEnter(L):K&&!K.persisted&&(L[J_]=!0),s(L,m,x),((R=G&&G.onVnodeMounted)||me||X)&&ut(()=>{try{R&&qt(R,S,p),me&&K.enter(L),X&&Xn(p,null,S,"mounted")}finally{}},T)},ue=(p,m,x,S,T)=>{if(x&&w(p,x),S)for(let N=0;N<S.length;N++)w(p,S[N]);if(T){let N=T.subTree;if(m===N||Af(N.type)&&(N.ssContent===m||N.ssFallback===m)){const M=T.vnode;ue(p,M,M.scopeId,M.slotScopeIds,T.parent)}}},H=(p,m,x,S,T,N,M,D,L=0)=>{for(let R=L;R<p.length;R++){const G=p[R]=D?Qt(p[R]):Yt(p[R]);v(null,G,m,x,S,T,N,M,D)}},z=(p,m,x,S,T,N,M)=>{const D=m.el=p.el;let{patchFlag:L,dynamicChildren:R,dirs:G}=m;L|=p.patchFlag&16;const U=p.props||Pe,K=m.props||Pe;let X;if(x&&Zn(x,!1),(X=K.onVnodeBeforeUpdate)&&qt(X,x,m,p),G&&Xn(m,p,x,"beforeUpdate"),x&&Zn(x,!0),R&&(!p.dynamicChildren||p.dynamicChildren.length!==R.length)&&(L=0,M=!1,R=null),(U.innerHTML&&K.innerHTML==null||U.textContent&&K.textContent==null)&&c(D,""),R?re(p.dynamicChildren,R,D,x,S,Ta(m,T),N):M||Re(p,m,D,null,x,S,Ta(m,T),N,!1),L>0){if(L&16)ve(D,U,K,x,T);else if(L&2&&U.class!==K.class&&r(D,"class",null,K.class,T),L&4&&r(D,"style",U.style,K.style,T),L&8){const me=m.dynamicProps;for(let Ie=0;Ie<me.length;Ie++){const Te=me[Ie],Ge=U[Te],Ye=K[Te];(Ye!==Ge||Te==="value")&&r(D,Te,Ge,Ye,T,x)}}L&1&&p.children!==m.children&&c(D,m.children)}else!M&&R==null&&ve(D,U,K,x,T);((X=K.onVnodeUpdated)||G)&&ut(()=>{X&&qt(X,x,m,p),G&&Xn(m,p,x,"updated")},S)},re=(p,m,x,S,T,N,M)=>{for(let D=0;D<m.length;D++){const L=p[D],R=m[D],G=L.el||Ni(L),U=G&&(L.type===q||!as(L,R)||L.shapeFlag&198)?h(G):x;v(L,R,U,null,S,T,N,M,!0)}},ve=(p,m,x,S,T)=>{if(m!==x){if(m!==Pe)for(const N in m)!Ei(N)&&!(N in x)&&r(p,N,m[N],null,T,S);for(const N in x){if(Ei(N))continue;const M=x[N],D=m[N];M!==D&&N!=="value"&&r(p,N,D,M,T,S)}"value"in x&&r(p,"value",m.value,x.value,T)}},$=(p,m,x,S,T,N,M,D,L)=>{const R=m.el=p?p.el:a(""),G=m.anchor=p?p.anchor:a("");let{patchFlag:U,dynamicChildren:K,slotScopeIds:X}=m;X&&(D=D?D.concat(X):X),p==null?(s(R,x,S),s(G,x,S),H(m.children||[],x,G,T,N,M,D,L)):U>0&&U&64&&K&&p.dynamicChildren&&p.dynamicChildren.length===K.length?(re(p.dynamicChildren,K,x,T,N,M,D),(m.key!=null||T&&m===T.subTree)&&Tf(p,m,!0)):Re(p,m,x,G,T,N,M,D,L)},we=(p,m,x,S,T,N,M,D,L)=>{m.slotScopeIds=D,p==null?m.shapeFlag&512?T.ctx.activate(m,x,S,M,L):Ke(m,x,S,T,N,M,L):wt(p,m,L)},Ke=(p,m,x,S,T,N,M)=>{const D=p.component=iy(p,S,T);if(Go(p)&&(D.ctx.renderer=be),ry(D,!1,M),D.asyncDep){if(T&&T.registerDep(D,Se,M,N),!p.el){const L=D.subTree=O(ot);P(null,L,m,x),p.placeholder=L.el}}else Se(D,p,m,x,T,N,M)},wt=(p,m,x)=>{const S=m.component=p.component;if(U_(p,m,x))if(S.asyncDep&&!S.asyncResolved){m.el=p.el,m.placeholder=p.placeholder,fe(S,m,x);return}else S.next=m,S.update();else m.el=p.el,m.placeholder=p.placeholder,S.vnode=m},Se=(p,m,x,S,T,N,M)=>{const D=()=>{if(p.isMounted){let{next:U,bu:K,u:X,parent:me,vnode:Ie}=p;{const _t=kf(p);if(_t){U&&(U.el=Ie.el,fe(p,U,M)),_t.asyncDep.then(()=>{const Pt=()=>{p.job.flags&8||(T&&T.pendingBranch?ut(Pt,T):R())};Pt.flags=48,ut(Pt,T)});return}}let Te=U,Ge;Zn(p,!1),U?(U.el=Ie.el,fe(p,U,M)):U=Ie,K&&Br(K),(Ge=U.props&&U.props.onVnodeBeforeUpdate)&&qt(Ge,me,U,Ie),Zn(p,!0);const Ye=Tu(p),mt=p.subTree;p.subTree=Ye,v(mt,Ye,h(mt.el||Ni(mt)),Q(mt),p,T,N),U.el=Ye.el,Te===null&&B_(p,Ye.el),X&&ut(X,T),(Ge=U.props&&U.props.onVnodeUpdated)&&ut(()=>qt(Ge,me,U,Ie),T)}else{let U;const{el:K,props:X}=m,{bm:me,m:Ie,parent:Te,root:Ge,type:Ye}=p,mt=$s(m);Zn(p,!1),me&&Br(me),!mt&&(U=X&&X.onVnodeBeforeMount)&&qt(U,Te,m),Zn(p,!0);{Ge.ce&&Ge.ce._hasShadowRoot()&&Ge.ce._injectChildStyle(Ye,p.parent?p.parent.type:void 0);const _t=p.subTree=Tu(p);v(null,_t,x,S,p,T,N),m.el=_t.el}if(Ie&&ut(Ie,T),!mt&&(U=X&&X.onVnodeMounted)){const _t=m;ut(()=>qt(U,Te,_t),T)}(m.shapeFlag&256||Te&&$s(Te.vnode)&&Te.vnode.shapeFlag&256)&&p.a&&ut(p.a,T),p.isMounted=!0,m=x=S=null}};p.scope.on();const L=p.effect=new Md(D);p.scope.off();const R=p.update=L.run.bind(L),G=p.job=L.runIfDirty.bind(L);G.i=p,G.id=p.uid,L.scheduler=()=>zo(G),Zn(p,!0),R()},fe=(p,m,x)=>{m.component=p;const S=p.vnode.props;p.vnode=m,p.next=null,W_(p,m.props,S,x),q_(p,m.children,x),tn(),Xd(p),nn()},Re=(p,m,x,S,T,N,M,D,L=!1)=>{const R=p&&p.children,G=p?p.shapeFlag:0,U=m.children,{patchFlag:K,shapeFlag:X}=m;if(K>0){if(K&128){C(R,U,x,S,T,N,M,D,L);return}else if(K&256){on(R,U,x,S,T,N,M,D,L);return}}X&8?(G&16&&ae(R,T,N),U!==R&&c(x,U)):G&16?X&16?C(R,U,x,S,T,N,M,D,L):ae(R,T,N,!0):(G&8&&c(x,""),X&16&&H(U,x,S,T,N,M,D,L))},on=(p,m,x,S,T,N,M,D,L)=>{p=p||cs,m=m||cs;const R=p.length,G=m.length,U=Math.min(R,G);let K;for(K=0;K<U;K++){const X=m[K]=L?Qt(m[K]):Yt(m[K]);v(p[K],X,x,null,T,N,M,D,L)}R>G?ae(p,T,N,!0,!1,U):H(m,x,S,T,N,M,D,L,U)},C=(p,m,x,S,T,N,M,D,L)=>{let R=0;const G=m.length;let U=p.length-1,K=G-1;for(;R<=U&&R<=K;){const X=p[R],me=m[R]=L?Qt(m[R]):Yt(m[R]);if(as(X,me))v(X,me,x,null,T,N,M,D,L);else break;R++}for(;R<=U&&R<=K;){const X=p[U],me=m[K]=L?Qt(m[K]):Yt(m[K]);if(as(X,me))v(X,me,x,null,T,N,M,D,L);else break;U--,K--}if(R>U){if(R<=K){const X=K+1,me=X<G?m[X].el:S;for(;R<=K;)v(null,m[R]=L?Qt(m[R]):Yt(m[R]),x,me,T,N,M,D,L),R++}}else if(R>K)for(;R<=U;)j(p[R],T,N,!0),R++;else{const X=R,me=R,Ie=new Map;for(R=me;R<=K;R++){const bt=m[R]=L?Qt(m[R]):Yt(m[R]);bt.key!=null&&Ie.set(bt.key,R)}let Te,Ge=0;const Ye=K-me+1;let mt=!1,_t=0;const Pt=new Array(Ye);for(R=0;R<Ye;R++)Pt[R]=0;for(R=X;R<=U;R++){const bt=p[R];if(Ge>=Ye){j(bt,T,N,!0);continue}let zt;if(bt.key!=null)zt=Ie.get(bt.key);else for(Te=me;Te<=K;Te++)if(Pt[Te-me]===0&&as(bt,m[Te])){zt=Te;break}zt===void 0?j(bt,T,N,!0):(Pt[zt-me]=R+1,zt>=_t?_t=zt:mt=!0,v(bt,m[zt],x,null,T,N,M,D,L),Ge++)}const kr=mt?Q_(Pt):cs;for(Te=kr.length-1,R=Ye-1;R>=0;R--){const bt=me+R,zt=m[bt],uu=m[bt+1],hu=bt+1<G?uu.el||Ni(uu):S;Pt[R]===0?v(null,zt,x,hu,T,N,M,D,L):mt&&(Te<0||R!==kr[Te]?_(zt,x,hu,2):Te--)}}},_=(p,m,x,S,T=null)=>{const{el:N,type:M,transition:D,children:L,shapeFlag:R}=p;if(R&6){_(p.component.subTree,m,x,S);return}if(R&128){p.suspense.move(m,x,S);return}if(R&64){M.move(p,m,x,be);return}if(M===q){s(N,m,x);for(let U=0;U<L.length;U++)_(L[U],m,x,S);s(p.anchor,m,x);return}if(M===Pi){B(p,m,x);return}if(S!==2&&R&1&&D)if(S===0)D.persisted&&!N[xt]?s(N,m,x):(D.beforeEnter(N),s(N,m,x),ut(()=>D.enter(N),T));else{const{leave:U,delayLeave:K,afterLeave:X}=D,me=()=>{p.ctx.isUnmounted?i(N):s(N,m,x)},Ie=()=>{const Te=N._isLeaving||!!N[xt];N._isLeaving&&N[xt](!0),D.persisted&&!Te?me():U(N,()=>{me(),X&&X()})};K?K(N,me,Ie):Ie()}else s(N,m,x)},j=(p,m,x,S=!1,T=!1)=>{const{type:N,props:M,ref:D,children:L,dynamicChildren:R,shapeFlag:G,patchFlag:U,dirs:K,cacheIndex:X,memo:me}=p;if((U===-2||R&&R.hasOnce)&&(T=!1),D!=null&&(tn(),Ai(D,null,x,p,!0),nn()),X!=null&&(!p.ctx||p.ctx===m)&&(m.renderCache[X]=void 0),G&256&&m.ctx.deactivate(p))return;const Ie=G&1&&K,Te=!$s(p);let Ge;if(Te&&(Ge=M&&M.onVnodeBeforeUnmount)&&qt(Ge,m,p),G&6)ce(p.component,x,S);else{if(G&128){p.suspense.unmount(x,S);return}Ie&&Xn(p,null,m,"beforeUnmount"),G&64?p.type.remove(p,m,x,be,S):R&&!R.hasOnce&&(N!==q||U>0&&U&64)?ae(R,m,x,!1,!0):(N===q&&U&384||!T&&G&16)&&ae(L,m,x),S&&ee(p)}const Ye=me!=null&&X==null;(Te&&(Ge=M&&M.onVnodeUnmounted)||Ie||Ye)&&ut(()=>{Ge&&qt(Ge,m,p),Ie&&Xn(p,null,m,"unmounted"),Ye&&(p.el=null)},x)},ee=p=>{const{type:m,el:x,anchor:S,transition:T}=p,N=m===q;if(N&&!T){oe(x,S);return}if(m===Pi){V(p),T&&!T.persisted&&T.afterLeave&&T.afterLeave();return}const M=N?ji(p):p,D=()=>{N?h(x)&&oe(x,S):i(x),T&&!T.persisted&&T.afterLeave&&T.afterLeave()};if(M&&M.shapeFlag&1&&T&&!T.persisted){const{leave:L,delayLeave:R}=T,G=M.el,U=()=>L(G,D);R?R(G,D,U):U()}else D()},oe=(p,m)=>{let x;for(;p!==m;)x=f(p),i(p),p=x;i(m)},ce=(p,m,x)=>{const{bum:S,scope:T,job:N,subTree:M,um:D,m:L,a:R}=p;Ru(L),Ru(R),S&&Br(S),T.stop(),N?(N.flags|=8,j(M,p,m,x)):M&&(M.transition=p.vnode.transition,j(M,p,m,x)),D&&ut(D,m);const G=()=>{p.isUnmounted=!0};G.flags=16,ut(G,m)},ae=(p,m,x,S=!1,T=!1,N=0)=>{for(let M=N;M<p.length;M++)j(p[M],m,x,S,T)},Q=p=>{if(p.shapeFlag&6)return Q(p.component.subTree);if(p.shapeFlag&128)return p.suspense.next();const m=f(p.anchor||p.el),x=m&&m[a_];return x?f(x):m},he=(p,m,x)=>{const S=p&&m._vnode?void 0:p&&p.component?p.component.uid:sy();t_(()=>{p==null?m._vnode&&j(m._vnode,null,null,!0):v(m._vnode||null,p,m,null,null,null,x),m._vnode=p},S)},be={p:v,um:j,m:_,r:ee,mt:Ke,mc:H,pc:Re,pbc:re,n:Q,o:t};return{render:he,hydrate:void 0,createApp:O_(he)}}function Ta({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Zn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function Y_(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Tf(t,e,n=!1){const s=t.children,i=e.children;if(Y(s)&&Y(i))for(let r=0;r<s.length;r++){const o=s[r];let a=i[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[r]=Qt(i[r]),a.el=o.el),!n&&a.patchFlag!==-2&&Tf(o,a)),a.type===Yo&&(a.patchFlag===-1&&(a=i[r]=Qt(a)),a.el=o.el),a.type===Pi&&(a=i[r]=Qt(a),a.el=o.el,a.anchor=o.anchor),a.type===ot&&!a.el&&(a.el=o.el)}}function Q_(t){const e=t.slice(),n=[0];let s,i,r,o,a;const l=t.length;for(s=0;s<l;s++){const u=t[s];if(u!==0){if(i=n[n.length-1],t[i]<u){e[s]=i,n.push(s);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<u?r=a+1:o=a;u<t[n[r]]&&(r>0&&(e[s]=n[r-1]),n[r]=s)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function kf(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:kf(e)}function Ru(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Ni(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return Ni(e.subTree);const n=t.suspense;return n&&n.activeBranch?Ni(n.activeBranch):null}const Af=t=>t.__isSuspense,J_=Symbol("_deferredEnter");function X_(t,e){e&&e.pendingBranch?Y(t)?e.effects.push(...t):e.effects.push(t):e_(t)}const q=Symbol.for("v-fgt"),Yo=Symbol.for("v-txt"),ot=Symbol.for("v-cmt"),Pi=Symbol.for("v-stc"),yn=[];let Ct=null;function E(t=!1){yn.push(Ct=t?null:[])}function oc(){yn.pop(),Ct=yn[yn.length-1]||null}let qi=1;function so(t,e=!1){qi+=t,t<0&&Ct&&e&&(Ct.hasOnce=!0)}function Rf(t){return t.dynamicChildren=qi>0?Ct||cs:null,oc(),qi>0&&Ct&&Ct.push(t),t}function I(t,e,n,s,i,r){return Rf(g(t,e,n,s,i,r,!0))}function gs(t,e,n,s,i){return Rf(O(t,e,n,s,i,!0))}function qs(t){return t?t.__v_isVNode===!0:!1}function as(t,e){return t.type===e.type&&t.key===e.key}const Nf=({key:t})=>t??null,Hr=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?He(t)||qe(t)||ie(t)?{i:rt,r:t,k:e,f:!!n}:t:null);function g(t,e=null,n=null,s=0,i=null,r=t===q?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Nf(e),ref:e&&Hr(e),scopeId:tf,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:rt};return a?(io(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=He(n)?8:16),qi>0&&!o&&Ct&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Ct.push(l),l}const O=Z_;function Z_(t,e=null,n=null,s=0,i=null,r=!1){if((!t||t===hf)&&(t=ot),qs(t)){const a=Vn(t,e,!0);if(n&&io(a,n),qi>0&&!r&&Ct){const l=a.shapeFlag&6?Ct.indexOf(t):-1;l>-1?Ct[l]=a:Ct.push(a)}return a.patchFlag=-2,a}if(uy(t)&&(t=t.__vccOpts),e){e=ey(e);let{class:a,style:l}=e;a&&!He(a)&&(e.class=le(a)),ke(l)&&(Vo(l)&&!Y(l)&&(l=Je({},l)),e.style=ur(l))}const o=He(t)?1:Af(t)?128:qo(t)?64:ke(t)?4:ie(t)?2:0;return g(t,e,n,s,i,o,r,!0)}function ey(t){return t?Vo(t)?Je({},t):bf(t)?Je({},t[Df]||t):t:null}function Vn(t,e,n=!1,s=!1){const{props:i,ref:r,patchFlag:o,children:a,transition:l}=t,u=e?ty(i||{},e):i,c={__v_isVNode:!0,__v_skip:!0,type:t.type,props:u,key:u&&Nf(u),ref:e&&e.ref?n&&r?Y(r)?r.concat(Hr(e)):[r,Hr(e)]:Hr(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==q?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Vn(t.ssContent),ssFallback:t.ssFallback&&Vn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return l&&s&&ds(c,l.clone(c)),c}function W(t=" ",e=0){return O(Yo,null,t,e)}function dl(t,e){const n=O(Pi,null,t);return n.staticCount=e,n}function Ee(t="",e=!1){return e?(E(),gs(ot,null,t)):O(ot,null,t)}function Yt(t){return t==null||typeof t=="boolean"?O(ot):Y(t)?O(q,null,t.slice()):qs(t)?Qt(t):O(Yo,null,String(t))}function Qt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Vn(t)}function io(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(Y(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),io(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!bf(e)?e._ctx=rt:i===3&&rt&&(rt.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(ie(e)){if(s&65){io(t,{default:e});return}e={default:e,_ctx:rt},n=32}else e=String(e),s&64?(n=16,e=[W(e)]):n=8;t.children=e,t.shapeFlag|=n}function ty(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=le([e.class,s.class]));else if(i==="style")e.style=ur([e.style,s.style]);else if(Mo(i)){const r=e[i],o=s[i];o&&r!==o&&!(Y(r)&&r.includes(o))?e[i]=r?[].concat(r,o):o:o==null&&r==null&&!Do(i)&&(e[i]=o)}else i!==""&&(e[i]=s[i])}return e}function qt(t,e,n,s=null){Rt(t,e,7,[n,s])}const ny=gf();let Pf=0;function sy(){return Pf}function iy(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||ny,r={uid:Pf++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ql(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Cf(s,i),emitsOptions:mf(s,i),emit:null,emitted:null,propsDefaults:Pe,inheritAttrs:s.inheritAttrs,ctx:Pe,data:Pe,props:Pe,attrs:Pe,slots:Pe,refs:Pe,setupState:Pe,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=D_.bind(null,r),t.ce&&t.ce(r),r}let at=null;const ac=()=>at||rt;let ro,Gi;{const t=Uo(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),r=>{i.length>1?i.forEach(o=>o(r)):i[0](r)}};ro=e("__VUE_INSTANCE_SETTERS__",n=>at=n),Gi=e("__VUE_SSR_SETTERS__",n=>Ki=n)}const fr=t=>{const e=at;return ro(t),t.scope.on(),()=>{t.scope.off(),ro(e)}},Nu=()=>{at&&at.scope.off(),ro(null)};function Of(t){return t.vnode.shapeFlag&4}let Ki=!1;function ry(t,e=!1,n=!1){e&&Gi(e);const{props:s,children:i}=t.vnode,r=Of(t);H_(t,s,r,e),z_(t,i,n||e);const o=r?oy(t,e):void 0;return e&&Gi(!1),o}function oy(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,I_);const{setup:s}=n;if(s){tn();const i=t.setupContext=s.length>1?ly(t):null,r=fr(t),o=hr(s,t,0,[t.props,i]),a=Sd(o);if(nn(),r(),(a||t.sp)&&!$s(t)&&cf(t),a){if(o.then(Nu,Nu),e)return o.then(l=>{Gi(!0);try{Pu(t,l,e)}finally{Gi(!1)}}).catch(l=>{jo(l,t,0,void 0,!0),t.ssrRender=(u,c)=>c("<!---->")});t.asyncDep=o}else Pu(t,o)}else Mf(t)}function Pu(t,e,n){ie(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:ke(e)&&(t.setupState=Yd(e)),Mf(t)}function Mf(t,e,n){const s=t.type;t.render||(t.render=s.render||Zt);{const i=fr(t);tn();try{T_(t)}finally{nn(),i()}}}const Df=Symbol(),ay={get(t,e){return it(t,"get",""),e===Df?t:t[e]}};function ly(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,ay),slots:t.slots,emit:t.emit,expose:e}}function Qo(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Yd(ec(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Ri)return Ri[n](t)},has(e,n){return n in e||n in Ri}})):t.proxy}function cy(t,e=!0){return ie(t)?t.displayName||t.name:t.name||e&&t.__name}function uy(t){return ie(t)&&"__vccOpts"in t}const Ue=(t,e)=>Ym(t,e,Ki);function hy(t,e,n){try{so(-1);const s=arguments.length;return s===2?ke(e)&&!Y(e)?qs(e)?O(t,null,[e]):O(t,e):O(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&qs(n)&&(n=[n]),O(t,e,n))}finally{so(1)}}const dy="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let fl;const Ou=typeof window<"u"&&window.trustedTypes;if(Ou)try{fl=Ou.createPolicy("vue",{createHTML:t=>t})}catch{}const Lf=fl?t=>fl.createHTML(t):t=>t,fy="http://www.w3.org/2000/svg",py="http://www.w3.org/1998/Math/MathML",hn=typeof document<"u"?document:null,Mu=hn&&hn.createElement("template"),gy={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?hn.createElementNS(fy,t):e==="mathml"?hn.createElementNS(py,t):n?hn.createElement(t,{is:n}):hn.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>hn.createTextNode(t),createComment:t=>hn.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>hn.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,r){const o=n?n.previousSibling:e.lastChild;if(i&&(i===r||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{Mu.innerHTML=Lf(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=Mu.content;if(s==="svg"||s==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Cn="transition",pi="animation",Yi=Symbol("_vtc"),Ff={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},my=Je({},rf,Ff),_y=t=>(t.displayName="Transition",t.props=my,t),ka=_y((t,{slots:e})=>hy(u_,yy(t),e)),es=(t,e=[])=>{Y(t)?t.forEach(n=>n(...e)):t&&t(...e)},Du=t=>t?Y(t)?t.some(e=>e.length>1):t.length>1:!1;function yy(t){const e={};for(const $ in t)$ in Ff||(e[$]=t[$]);if(t.css===!1)return e;const{name:n="v",type:s,duration:i,enterFromClass:r=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:u=o,appearToClass:c=a,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:f=`${n}-leave-active`,leaveToClass:w=`${n}-leave-to`}=t,y=vy(i),v=y&&y[0],b=y&&y[1],{onBeforeEnter:P,onEnter:k,onEnterCancelled:B,onLeave:V,onLeaveCancelled:se,onBeforeAppear:ne=P,onAppear:ue=k,onAppearCancelled:H=B}=e,z=($,we,Ke,wt)=>{$._enterResolve=void 0,$._enterCancelled=wt,ts($,we?c:a),ts($,we?u:o),Ke&&Ke()},re=($,we)=>{$._leaveResolve=void 0,$._isLeaving=!1,ts($,h),ts($,w),ts($,f),we&&we()},ve=$=>(we,Ke)=>{const wt=$?ue:k,Se=()=>{we._enterResolve===Se&&z(we,$,Ke)};we._enterResolve=Se,es(wt,[we,Se]),Lu(()=>{ts(we,$?l:r),we._enterResolve===Se&&(ln(we,$?c:a),Du(wt)||Fu(we,s,v,Se))})};return Je(e,{onBeforeEnter($){es(P,[$]),ln($,r),ln($,o)},onBeforeAppear($){es(ne,[$]),ln($,l),ln($,u)},onEnter:ve(!1),onAppear:ve(!0),onLeave($,we){$._isLeaving=!0;const Ke=()=>{$._leaveResolve===Ke&&re($,we)};$._leaveResolve=Ke,ln($,h),$._enterCancelled?(ln($,f),Bu($)):(Bu($),ln($,f)),Lu(()=>{$._leaveResolve===Ke&&(ts($,h),ln($,w),Du(V)||Fu($,s,b,Ke))}),es(V,[$,Ke])},onEnterCancelled($){z($,!1,void 0,!0),es(B,[$])},onAppearCancelled($){z($,!0,void 0,!0),es(H,[$])},onLeaveCancelled($){re($),es(se,[$])}})}function vy(t){if(t==null)return null;if(ke(t))return[Aa(t.enter),Aa(t.leave)];{const e=Aa(t);return[e,e]}}function Aa(t){return pm(t)}function ln(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[Yi]||(t[Yi]=new Set)).add(e)}function ts(t,e){e.split(/\s+/).forEach(s=>s&&t.classList.remove(s));const n=t[Yi];n&&(n.delete(e),n.size||(t[Yi]=void 0))}function Lu(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let wy=0;function Fu(t,e,n,s){const i=t._endId=++wy,r=()=>{i===t._endId&&s()};if(n!=null)return setTimeout(r,n);const{type:o,timeout:a,propCount:l}=by(t,e);if(!o)return s();const u=o+"end";let c=0;const h=()=>{t.removeEventListener(u,f),r()},f=w=>{w.target===t&&++c>=l&&h()};setTimeout(()=>{c<l&&h()},a+1),t.addEventListener(u,f)}function by(t,e){const n=window.getComputedStyle(t),s=y=>(n[y]||"").split(", "),i=s(`${Cn}Delay`),r=s(`${Cn}Duration`),o=$u(i,r),a=s(`${pi}Delay`),l=s(`${pi}Duration`),u=$u(a,l);let c=null,h=0,f=0;e===Cn?o>0&&(c=Cn,h=o,f=r.length):e===pi?u>0&&(c=pi,h=u,f=l.length):(h=Math.max(o,u),c=h>0?o>u?Cn:pi:null,f=c?c===Cn?r.length:l.length:0);const w=c===Cn&&/\b(?:transform|all)(?:,|$)/.test(s(`${Cn}Property`).toString());return{type:c,timeout:h,propCount:f,hasTransform:w}}function $u(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,s)=>Uu(n)+Uu(t[s])))}function Uu(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function Bu(t){return(t?t.ownerDocument:document).body.offsetHeight}function xy(t,e,n){const s=t[Yi];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const Hu=Symbol("_vod"),Cy=Symbol("_vsh"),Ey=Symbol(""),Sy=/(?:^|;)\s*display\s*:/;function Iy(t,e,n){const s=t.style,i=He(n);let r=!1;if(n&&!i){if(e)if(He(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&Ci(s,a,"")}else for(const o in e)n[o]==null&&Ci(s,o,"");for(const o in n){o==="display"&&(r=!0);const a=n[o];a!=null?ky(t,o,!He(e)&&e?e[o]:void 0,a)||Ci(s,o,a):Ci(s,o,"")}}else if(i){if(e!==n){const o=s[Ey];o&&(n+=";"+o),s.cssText=n,r=Sy.test(n)}}else e&&t.removeAttribute("style");Hu in t&&((!i||e!==n)&&(t[Hu]=r?s.display:""),t[Cy]&&(s.display="none"))}const Pr=/\s*!important$/;function Ci(t,e,n){if(Y(n))n.forEach(s=>Ci(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))Pr.test(n)?t.setProperty(e,n.replace(Pr,""),"important"):t.setProperty(e,n);else{const s=Ty(t,e);Pr.test(n)?t.setProperty(Yn(s),n.replace(Pr,""),"important"):t[s]=n}}const Wu=["Webkit","Moz","ms"],Ra={};function Ty(t,e){const n=Ra[e];if(n)return n;let s=ft(e);if(s!=="filter"&&s in t)return Ra[e]=s;s=$o(s);for(let i=0;i<Wu.length;i++){const r=Wu[i]+s;if(r in t)return Ra[e]=r}return e}function ky(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&He(s)&&n===s}const Vu="http://www.w3.org/1999/xlink";function ju(t,e,n,s,i,r=wm(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Vu,e.slice(6,e.length)):t.setAttributeNS(Vu,e,n):n==null||r&&!Ad(n)?t.removeAttribute(e):t.setAttribute(e,r?"":Et(n)?String(n):n)}function zu(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?Lf(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=Ad(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(i||e)}function Ls(t,e,n,s){t.addEventListener(e,n,s)}function Ay(t,e,n,s){t.removeEventListener(e,n,s)}const qu=Symbol("_vei");function Ry(t,e,n,s,i=null){const r=t[qu]||(t[qu]={}),o=r[e];if(s&&o)o.value=s;else{const[a,l]=Oy(e);if(s){const u=r[e]=Ly(s,i);Ls(t,a,u,l)}else o&&(Ay(t,a,o,l),r[e]=void 0)}}const Ny=/(Once|Passive|Capture)$/,Py=/^on:?(?:Once|Passive|Capture)$/;function Oy(t){let e,n;for(;(n=t.match(Ny))&&!Py.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):Yn(t.slice(2)),e]}let Na=0;const My=Promise.resolve(),Dy=()=>Na||(My.then(()=>Na=0),Na=Date.now());function Ly(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(Y(i)){const r=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{r.call(s),s._stopped=!0};const o=i.slice(),a=[s];for(let l=0;l<o.length&&!s._stopped;l++){const u=o[l];u&&Rt(u,e,5,a)}}else Rt(i,e,5,[s])};return n.value=t,n.attached=Dy(),n}const Gu=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Fy=(t,e,n,s,i,r)=>{const o=i==="svg";e==="class"?xy(t,s,o):e==="style"?Iy(t,n,s):Mo(e)?Do(e)||Ry(t,e,n,s,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):$y(t,e,s,o))?(zu(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&ju(t,e,s,o,r,e!=="value")):t._isVueCE&&(Uy(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!He(s)))?zu(t,ft(e),s,r,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),ju(t,e,s,o))};function $y(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&Gu(e)&&ie(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return Gu(e)&&He(n)?!1:e in t}function Uy(t,e){const n=t._def.props;if(!n)return!1;const s=ft(e);return Array.isArray(n)?n.some(i=>ft(i)===s):Object.keys(n).some(i=>ft(i)===s)}const Ku=t=>{const e=t.props["onUpdate:modelValue"]||!1;return Y(e)?n=>Br(e,n):e};function By(t){t.target.composing=!0}function Yu(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Or=Symbol("_assign"),Mr=Symbol("_initialValue");function Pa(t,e,n){return e&&(t=t.trim()),n&&(t=zl(t)),t}const On={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t.parentNode&&(t.type==="text"?t[Mr]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[Mr]=t.defaultValue.replace(/\r\n?/g,`
`))),t[Or]=Ku(i);const r=s||i.props&&i.props.type==="number";Ls(t,e?"change":"input",o=>{o.target.composing||t[Or](Pa(t.value,n,r))}),(n||r)&&Ls(t,"change",()=>{t.value=Pa(t.value,n,r)}),e||(Ls(t,"compositionstart",By),Ls(t,"compositionend",Yu),Ls(t,"change",Yu))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const i=e??"",r=t[Mr];delete t[Mr],r!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==r?t[Or](Pa(t.value,n,s)):t.value=i},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},o){if(t[Or]=Ku(o),t.composing)return;const a=(r||t.type==="number")&&!/^0\d/.test(t.value)?zl(t.value):t.value,l=e??"";if(a===l)return;const u=t.getRootNode();(u instanceof Document||u instanceof ShadowRoot)&&u.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===l)||(t.value=l)}},Hy={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Us=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join("."),i=n[s];if(i)return i;const r=e.some(o=>o==="left"||o==="right");return n[s]=o=>{if(!("key"in o))return r?t(o):void 0;const a=Yn(o.key);if(e.some(l=>l===a||Hy[l]===a))return t(o)}},Wy=Je({patchProp:Fy},gy);let Qu;function Vy(){return Qu||(Qu=G_(Wy))}const jy=(...t)=>{const e=Vy().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=qy(s);if(!i)return;const r=e._component;!ie(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,zy(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e};function zy(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function qy(t){return He(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let $f;const Jo=t=>$f=t,Uf=Symbol();function pl(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var Oi;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(Oi||(Oi={}));function Gy(){const t=Pd(!0),e=t.run(()=>tc({}));let n=[],s=[];const i=ec({install(r){Jo(i),i._a=r,r.provide(Uf,i),r.config.globalProperties.$pinia=i,s.forEach(o=>n.push(o)),s=[]},use(r){return this._a?n.push(r):s.push(r),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return i}const Bf=()=>{};function Ju(t,e,n,s=Bf){t.push(e);const i=()=>{const r=t.indexOf(e);r>-1&&(t.splice(r,1),s())};return!n&&Gl()&&Od(i),i}function Ns(t,...e){t.slice().forEach(n=>{n(...e)})}const Ky=t=>t(),Xu=Symbol(),Oa=Symbol();function gl(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],i=t[n];pl(i)&&pl(s)&&t.hasOwnProperty(n)&&!qe(s)&&!Bt(s)?t[n]=gl(i,s):t[n]=s}return t}const Yy=Symbol();function Qy(t){return!pl(t)||!t.hasOwnProperty(Yy)}const{assign:Sn}=Object;function Jy(t){return!!(qe(t)&&t.effect)}function Xy(t,e,n,s){const{state:i,actions:r,getters:o}=e,a=n.state.value[t];let l;function u(){a||(n.state.value[t]=i?i():{});const c=zm(n.state.value[t]);return Sn(c,r,Object.keys(o||{}).reduce((h,f)=>(h[f]=ec(Ue(()=>{Jo(n);const w=n._s.get(t);return o[f].call(w,w)})),h),{}))}return l=Hf(t,u,e,n,s,!0),l}function Hf(t,e,n={},s,i,r){let o;const a=Sn({actions:{}},n),l={deep:!0};let u,c,h=[],f=[],w;const y=s.state.value[t];!r&&!y&&(s.state.value[t]={});let v;function b(H){let z;u=c=!1,typeof H=="function"?(H(s.state.value[t]),z={type:Oi.patchFunction,storeId:t,events:w}):(gl(s.state.value[t],H),z={type:Oi.patchObject,payload:H,storeId:t,events:w});const re=v=Symbol();nc().then(()=>{v===re&&(u=!0)}),c=!0,Ns(h,z,s.state.value[t])}const P=r?function(){const{state:z}=n,re=z?z():{};this.$patch(ve=>{Sn(ve,re)})}:Bf;function k(){o.stop(),h=[],f=[],s._s.delete(t)}const B=(H,z="")=>{if(Xu in H)return H[Oa]=z,H;const re=function(){Jo(s);const ve=Array.from(arguments),$=[],we=[];function Ke(fe){$.push(fe)}function wt(fe){we.push(fe)}Ns(f,{args:ve,name:re[Oa],store:se,after:Ke,onError:wt});let Se;try{Se=H.apply(this&&this.$id===t?this:se,ve)}catch(fe){throw Ns(we,fe),fe}return Se instanceof Promise?Se.then(fe=>(Ns($,fe),fe)).catch(fe=>(Ns(we,fe),Promise.reject(fe))):(Ns($,Se),Se)};return re[Xu]=!0,re[Oa]=z,re},V={_p:s,$id:t,$onAction:Ju.bind(null,f),$patch:b,$reset:P,$subscribe(H,z={}){const re=Ju(h,H,z.detached,()=>ve()),ve=o.run(()=>ki(()=>s.state.value[t],$=>{(z.flush==="sync"?c:u)&&H({storeId:t,type:Oi.direct,events:w},$)},Sn({},l,z)));return re},$dispose:k},se=Wo(V);s._s.set(t,se);const ue=(s._a&&s._a.runWithContext||Ky)(()=>s._e.run(()=>(o=Pd()).run(()=>e({action:B}))));for(const H in ue){const z=ue[H];if(qe(z)&&!Jy(z)||Bt(z))r||(y&&Qy(z)&&(qe(z)?z.value=y[H]:gl(z,y[H])),s.state.value[t][H]=z);else if(typeof z=="function"){const re=B(z,H);ue[H]=re,a.actions[H]=z}}return Sn(se,ue),Sn(_e(se),ue),Object.defineProperty(se,"$state",{get:()=>s.state.value[t],set:H=>{b(z=>{Sn(z,H)})}}),s._p.forEach(H=>{Sn(se,o.run(()=>H({store:se,app:s._a,pinia:s,options:a})))}),y&&r&&n.hydrate&&n.hydrate(se.$state,y),u=!0,c=!0,se}/*! #__NO_SIDE_EFFECTS__ */function Wf(t,e,n){let s,i;const r=typeof e=="function";typeof t=="string"?(s=t,i=r?n:e):(i=t,s=t.id);function o(a,l){const u=s_();return a=a||(u?Ti(Uf,null):null),a&&Jo(a),a=$f,a._s.has(s)||(r?Hf(s,e,i,a):Xy(s,i,a)),a._s.get(s)}return o.$id=s,o}const Ma={ASK:1,CAUGHT:1,GOT_AWAY:1},Mi=40,lc=2,oo=120;function pr(t){return String(t??"").trim().toLowerCase().replace(/^(?:the|a|an)\s+/,"").replace(/[^a-z0-9]+/g,"")}function Nt(t){return pr(t).length>0}function ms(t){return String(t??"").trim().replace(/\s+/g," ").slice(0,Mi)}function Vf(t){return String(t??"").trim().replace(/\s+/g," ").slice(0,oo)}function Gs(t){return ms(t).split(" ").filter(Boolean).length}function Xt(t){return Nt(t)?Gs(t)>lc?`One or two words only — that's ${Gs(t)}.`:null:"Type an answer first."}function Zy(t={},{order:e=[],creatorUid:n=null}={}){const s=new Map(e.map((o,a)=>[o,a])),i=o=>s.has(o)?s.get(o):Number.MAX_SAFE_INTEGER,r=new Map;for(const[o,a]of Object.entries(t)){const l=ms(a==null?void 0:a.text);if(!Nt(l))continue;const u=pr(l),c=r.get(u)??{key:u,uids:[],texts:{}};c.uids.push(o),c.texts[o]=l,r.set(u,c)}return[...r.values()].map(o=>{const a=[...o.uids].sort((u,c)=>i(u)-i(c)),l=a.includes(n)?n:a[0];return{key:o.key,label:o.texts[l],uids:a,size:a.length,withCreator:n?a.includes(n):!1}}).sort((o,a)=>Number(a.withCreator)-Number(o.withCreator)||a.size-o.size||i(o.uids[0])-i(a.uids[0]))}function jf(t={},e=null){var n;return e?pr((n=t[e])==null?void 0:n.text):""}function zf(t={},e,n){var i;const s=jf(t,n);return!s||e===n?!1:pr((i=t[e])==null?void 0:i.text)===s}function cc(t={},{order:e=[],creatorUid:n=null}={}){var r;const s={};for(const o of e)s[o]=0;const i=jf(t,n);for(const o of e)o!==n&&Nt((r=t[o])==null?void 0:r.text)&&(i&&pr(t[o].text)===i?s[n]=(s[n]??0)+Ma.CAUGHT:s[o]=Ma.GOT_AWAY);return n&&e.includes(n)&&(s[n]=(s[n]??0)+Ma.ASK),s}function uc(t={},{order:e=[],creatorUid:n=null,players:s={}}={}){const i=cc(t,{order:e,creatorUid:n});return e.map(r=>{var o,a,l;return{uid:r,name:((o=s[r])==null?void 0:o.name)??"",answer:ms((a=t[r])==null?void 0:a.text),answered:Nt((l=t[r])==null?void 0:l.text),isAuthor:r===n,caught:zf(t,r,n),points:i[r]??0}})}function qf(t={},{order:e=[],creatorUid:n=null}={}){return e.filter(s=>zf(t,s,n)).length}function hc(t=[],e=1){return t.length?t[(Math.max(1,e)-1)%t.length]:null}function ev(t){var n;const e=((n=t==null?void 0:t.round)==null?void 0:n.answers)??{};return((t==null?void 0:t.order)??[]).filter(s=>{var i;return!Nt((i=e[s])==null?void 0:i.text)})}function Gf(t){return((t==null?void 0:t.order)??[]).length>0&&ev(t).length===0}const Xo=5,ml=[3,5,8,10],tv=[0,30,45,60,90],Qi=3,nv=8;class Xe extends Error{constructor(e,n){super(n),this.code=e}}function sv(t,e=Date.now()){var s;const n=((s=t==null?void 0:t.settings)==null?void 0:s.answerSeconds)??0;return n>0?(e||Date.now())+n*1e3:null}function iv(t,e=Date.now()){var s;const n=(s=t==null?void 0:t.round)==null?void 0:s.deadline;return!!n&&e>n&&(t==null?void 0:t.status)==="answering"}function Kf(t){return{creatorUid:t??null,question:"",answers:{},openedAt:0,deadline:null}}function _s(t){var e;return((e=t==null?void 0:t.round)==null?void 0:e.creatorUid)??hc((t==null?void 0:t.order)??[],(t==null?void 0:t.roundNo)??1)}function rv(t,e){return!!e&&_s(t)===e}function ov(t,e){var n,s,i;return((i=(s=(n=t==null?void 0:t.round)==null?void 0:n.answers)==null?void 0:s[e])==null?void 0:i.text)??""}function av(t,e){return Nt(ov(t,e))}function dc(t,{roundNo:e=1,at:n=0}={}){const s=(t==null?void 0:t.order)??[];if(s.length<Qi)throw new Xe("too-few",`You need at least ${Qi} players.`);return{...t,status:"writing",roundNo:e,totals:(t==null?void 0:t.totals)??{},scores:{},round:{...Kf(hc(s,e)),openedAt:n}}}function Yf(t,{at:e=0}={}){return dc({...t,totals:{},history:[]},{roundNo:1,at:e})}function _l(t,{by:e,question:n,answer:s,at:i=0}){if((t==null?void 0:t.status)!=="writing")throw new Xe("not-writing","The question is already out.");if(!rv(t,e))throw new Xe("not-author","Someone else is writing this round.");const r=Vf(n),o=ms(s);if(!r)throw new Xe("empty-question","Type a question for the room.");const a=Xt(o);if(a)throw new Xe(Nt(o)?"long-answer":"empty-answer",Nt(o)?a:"Type your own answer to it.");return{...t,status:"answering",round:{...t.round,creatorUid:e,question:r,answers:{[e]:{text:o,at:i}},openedAt:i,deadline:sv(t,i)}}}function yl(t,{by:e,text:n,at:s=0},{autoClose:i=!0}={}){var l;if((t==null?void 0:t.status)!=="answering")throw new Xe("not-answering","No question is open.");if(!(t.order??[]).includes(e))throw new Xe("not-playing","You are not in this room.");if(av(t,e))throw new Xe("already-answered","You have already answered.");const r=ms(n),o=Xt(r);if(o)throw new Xe(Nt(r)?"long-answer":"empty-answer",o);const a={...t,round:{...t.round,answers:{...((l=t.round)==null?void 0:l.answers)??{},[e]:{text:r,at:s}}}};return i&&Gf(a)?Zo(a,{at:s}):a}function Zo(t,{at:e=0}={}){var h,f,w,y,v,b;const n=(t==null?void 0:t.order)??[],s=_s(t),i=((h=t==null?void 0:t.round)==null?void 0:h.answers)??{},r=cc(i,{order:n,creatorUid:s}),o={...(t==null?void 0:t.totals)??{}};for(const P of n)o[P]=(o[P]??0)+(r[P]??0);const a=uc(i,{order:n,creatorUid:s,players:(t==null?void 0:t.players)??{}}),l=Zy(i,{order:n,creatorUid:s}).map(P=>({label:P.label,size:P.size,withCreator:P.withCreator,names:P.uids.map(k=>{var B,V;return((V=(B=t==null?void 0:t.players)==null?void 0:B[k])==null?void 0:V.name)??""})})),u={roundNo:(t==null?void 0:t.roundNo)??1,creatorUid:s,creatorName:((w=(f=t==null?void 0:t.players)==null?void 0:f[s])==null?void 0:w.name)??"",question:((y=t==null?void 0:t.round)==null?void 0:y.question)??"",answer:((v=i[s])==null?void 0:v.text)??"",caught:qf(i,{order:n,creatorUid:s}),rows:a,groups:l,missed:n.filter(P=>{var k;return!Nt((k=i[P])==null?void 0:k.text)}).length,at:e},c=((t==null?void 0:t.roundNo)??1)>=(((b=t==null?void 0:t.settings)==null?void 0:b.rounds)??Xo);return{...t,status:c?"done":"reveal",scores:r,totals:o,history:[...(t==null?void 0:t.history)??[],u],round:{...t.round,deadline:null}}}function Qf(t,{at:e=0}={}){if((t==null?void 0:t.status)!=="reveal")throw new Xe("not-reveal","The round is still running.");return dc(t,{roundNo:(t.roundNo??1)+1,at:e})}function Jf(t){const e=(t==null?void 0:t.totals)??{},n=(t==null?void 0:t.scores)??{};return((t==null?void 0:t.order)??[]).map((s,i)=>{var r,o,a,l,u;return{uid:s,seat:i,name:((o=(r=t==null?void 0:t.players)==null?void 0:r[s])==null?void 0:o.name)??"",total:e[s]??0,round:n[s]??0,answer:((u=(l=(a=t==null?void 0:t.round)==null?void 0:a.answers)==null?void 0:l[s])==null?void 0:u.text)??""}}).sort((s,i)=>i.total-s.total||s.seat-i.seat)}function lv(t){const e=Jf(t);if(!e.length)return[];const n=e[0].total;return n<=0?[]:e.filter(s=>s.total===n)}function Xf(t,{by:e,uid:n,at:s=0}){var u,c;if(e!==(t==null?void 0:t.hostId))throw new Xe("not-host","Only the host can remove a player.");if(n===(t==null?void 0:t.hostId))throw new Xe("not-self","You cannot remove yourself.");if(!((u=t==null?void 0:t.players)!=null&&u[n]))throw new Xe("no-player","They have already left.");const i={...t.players};delete i[n];const r=(t.order??[]).filter(h=>h!==n),o={...t.totals??{}};delete o[n];const a={...((c=t.round)==null?void 0:c.answers)??{}};delete a[n];const l={...t,players:i,order:r,totals:o,round:{...t.round??Kf(null),answers:a}};return["writing","answering"].includes(t.status)?r.length<Qi?{...l,status:"done"}:t.status==="writing"||_s(t)===n?dc(l,{roundNo:l.roundNo??1,at:s}):Gf(l)?Zo(l,{at:s}):l:l}function vl({uid:t,name:e,text:n,at:s=0}){const i=String(n??"").trim();return i?{uid:t,name:String(e??"").slice(0,14),text:i.slice(0,200),at:s}:null}const Ji=["Name a popular superhero.","Name something you find in a kitchen drawer.","Name a fruit that is hard to eat politely.","Name a colour you would never paint a bedroom.","Name a film everyone says is good.","Name an animal you would not want as a pet.","Name something people lie about on a CV.","Name a city you have never been to but could describe.","Name a sandwich filling that starts an argument.","Name something in your bag right now.","Name a song played at every wedding.","Name a board game that ruins friendships.","Name something you always forget to pack.","Name a chore nobody volunteers for.","Name a cartoon character with no trousers.","Name an excuse for being late that nobody believes.","Name something that is better cold than hot.","Name a sport that looks easy on television.","Name a vegetable children refuse to eat.","Name something you would grab if the house flooded.","Name an app you open without meaning to.","Name a biscuit that survives a cup of tea.","Name something you own but have never used.","Name a smell that takes you straight back to school.","Name a famous duo.","Name something you would never buy second hand.","Name a job that sounds made up.","Name a programming language people complain about.","Name something that is always broken at the office.","Name a snack that makes too much noise."],Ps=3,Zu=8;function fc(t,e=Math.random){const n=[...t];for(let s=n.length-1;s>0;s--){const i=Math.floor(e()*(s+1));[n[s],n[i]]=[n[i],n[s]]}return n}function cv(t){return{name:String(t??"").slice(0,14),score:0}}function uv(t=[]){return t.map((e,n)=>({...e,seat:n})).sort((e,n)=>n.score-e.score||e.seat-n.seat)}function hv(t=[]){if(!t.length)return[];const e=Math.max(...t.map(n=>n.score));return e<=0?[]:t.filter(n=>n.score===e)}const dv=["Priya","Arjun","Meera","Rohit","Divya","Karthik","Anjali"],Da=[["Spider-Man","Batman","Hulk","Iron Man","Superman"],["Pizza","Pasta","Biryani","Burger","Dosa"],["Blue","Red","Green","Yellow","Purple"],["Dog","Cat","Elephant","Tiger","Horse"],["Monday","Sunday","Friday","Saturday"],["Coffee","Tea","Water","Juice"]];function fv({myName:t="You",settings:e={},botCount:n=5,think:s=900}={}){const i="me",r=new Set,o=new Set;let a=!1;const l=fc(dv).slice(0,Math.max(2,Math.min(7,n))),u={[i]:{name:t.slice(0,14),joinedAt:1,online:!0}};l.forEach((k,B)=>{u[`bot${B}`]={name:k,joinedAt:2+B,online:!0}});let c={code:"DEMO42",status:"lobby",hostId:i,settings:{rounds:5,answerSeconds:0,...e},roundNo:1,totals:{},scores:{},players:u,order:Object.keys(u),round:{creatorUid:null,question:"",openedAt:0,deadline:null,answered:{},answers:{}},history:[],chat:[]};const h=()=>c.order.filter(k=>k!==i),f=()=>{if(a)return;const k={...c,round:{...c.round}};r.forEach(B=>B(k))};function w(){const k={};for(const B of Object.keys(c.round.answers??{}))k[B]=!0;c.round={...c.round,answered:k}}const y=(k,B)=>{const V=setTimeout(()=>{o.delete(V),a||k()},B);return o.add(V),V},v=k=>k[Math.floor(Math.random()*k.length)];function b(k){return Math.random()<.62?k[0]:v(k.slice(1))}function P(){if(a)return;if(c.status==="writing"){const V=_s(c);if(V===i||!V)return;const se=v(Da);y(()=>{a||c.status!=="writing"||(c=_l(c,{by:V,question:v(Ji),answer:se[0],at:Date.now()}),c.pool=se,w(),f(),P())},s);return}if(c.status!=="answering")return;const k=c.pool??Da[0];h().filter(V=>{var se;return!((se=c.round.answers)!=null&&se[V])}).forEach((V,se)=>{y(()=>{var ne;a||c.status!=="answering"||(ne=c.round.answers)!=null&&ne[V]||(c=yl(c,{by:V,text:b(k),at:Date.now()}),w(),f())},s+se*420+Math.random()*500)})}return{get me(){return i},get code(){return c.code},subscribe(k){return r.add(k),k({...c}),()=>r.delete(k)},async create(k){return c.players[i].name=String(k||"You").slice(0,14),f(),c.code},async join(){return f(),c.code},async start(){c=Yf(c,{at:Date.now()}),w(),f(),P()},async submitQuestion(k,B){c=_l(c,{by:i,question:k,answer:B,at:Date.now()}),c.pool=[B,...v(Da).slice(1)],w(),f(),P()},async submitAnswer(k){c=yl(c,{by:i,text:k,at:Date.now()}),w(),f()},everyoneAnswered(){return c.order.every(k=>{var B;return!!((B=c.round.answers)!=null&&B[k])})},answeredCount(){return c.order.filter(k=>{var B;return(B=c.round.answers)==null?void 0:B[k]}).length},async closeNow(){["answering","reveal"].includes(c.status)&&(c=Zo(c,{at:Date.now()}),f())},async nextRound(){c=Qf(c,{at:Date.now()}),delete c.pool,w(),f(),P()},async kick(k){c=Xf(c,{by:i,uid:k,at:Date.now()}),w(),f(),P()},async setSettings(k){c={...c,settings:{...c.settings,...k}},f()},async sendChat(k){const B=vl({uid:i,name:c.players[i].name,text:k,at:Date.now()});B&&(c={...c,chat:[...c.chat,B]},f(),y(()=>{const V=v(h());V&&(c={...c,chat:[...c.chat,vl({uid:V,name:c.players[V].name,text:v(["Good one","Hmm","No chance","Easy","Who wrote that?"]),at:Date.now()})]},f())},1400))},async claimHost(){return!1},async leave(){},destroy(){a=!0,o.forEach(k=>clearTimeout(k)),o.clear(),r.clear()},get authorUid(){return _s(c)}}}const pv=()=>{};var eh={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zf={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F=function(t,e){if(!t)throw ii(e)},ii=function(t){return new Error("Firebase Database ("+Zf.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ep=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},gv=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},pc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,u=l?t[i+2]:0,c=r>>2,h=(r&3)<<4|a>>4;let f=(a&15)<<2|u>>6,w=u&63;l||(w=64,o||(f=64)),s.push(n[c],n[h],n[f],n[w])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(ep(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):gv(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const u=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||u==null||h==null)throw new mv;const f=r<<2|a>>4;if(s.push(f),u!==64){const w=a<<4&240|u>>2;if(s.push(w),h!==64){const y=u<<6&192|h;s.push(y)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class mv extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const tp=function(t){const e=ep(t);return pc.encodeByteArray(e,!0)},ao=function(t){return tp(t).replace(/\./g,"")},lo=function(t){try{return pc.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _v(t){return np(void 0,t)}function np(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!yv(n)||(t[n]=np(t[n],e[n]));return t}function yv(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wv=()=>vv().__FIREBASE_DEFAULTS__,bv=()=>{if(typeof process>"u"||typeof eh>"u")return;const t=eh.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},xv=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Cv=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,th=new Set;function La(t){th.has(t)||(th.add(t),console.warn(`[@firebase/util] ${t}`))}function Ev(t){if(typeof t!="string")return!1;const e=Cv.exec(t);if(!e)return!1;const n=Number(e[1]);return n>=1&&n<=65535}function Sv(t){var n;if(!t||typeof t!="object"||Array.isArray(t))return;const e=t;if("forceEnvironment"in e&&(La("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(n=document.location)==null?void 0:n.hostname;if(!s||!xv.test(s))La(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const i of Object.keys(e.emulatorHosts)){const r=e.emulatorHosts[i];Ev(r)||(La(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const Iv=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&lo(t[1]);return e?Sv(JSON.parse(e)):void 0},gc=()=>{try{return pv()||wv()||bv()||Iv()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},sp=t=>{var e,n;return(n=(e=gc())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},Tv=t=>{const e=sp(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},ip=()=>{var t;return(t=gc())==null?void 0:t.config},rp=t=>{var e;return(e=gc())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kv(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...t};return[ao(JSON.stringify(n)),ao(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function mc(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(gt())}function Av(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Rv(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function op(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Nv(){const t=gt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Pv(){return Zf.NODE_ADMIN===!0}function Ov(){try{return typeof indexedDB=="object"}catch{return!1}}function Mv(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dv="FirebaseError";class xn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=Dv,Object.setPrototypeOf(this,xn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,gr.prototype.create)}}class gr{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?Lv(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new xn(i,a,s)}}function Lv(t,e){try{let n=0,s="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){s+=t.substring(n);break}const r=t.indexOf("}",i+2);if(r===-1){s+=t.substring(n);break}const o=t.substring(i+2,r),a=e[o];s+=t.substring(n,i)+(a!=null?String(a):`<${o}?>`),n=r+1}return s}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xi(t){return JSON.parse(t)}function Ze(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ap=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=Xi(lo(r[0])||""),n=Xi(lo(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},Fv=function(t){const e=ap(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},$v=function(t){const e=ap(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ys(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function co(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function uo(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function vs(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(nh(r)&&nh(o)){if(!vs(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function nh(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ri(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uv{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let h=0;h<16;h++)s[h]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let h=16;h<80;h++){const f=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(f<<1|f>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],u,c;for(let h=0;h<80;h++){h<40?h<20?(u=a^r&(o^a),c=1518500249):(u=r^o^a,c=1859775393):h<60?(u=r&o|a&(r|o),c=2400959708):(u=r^o^a,c=3395469782);const f=(i<<5|i>>>27)+u+l+c+s[h]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=f}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function Bv(t,e){const n=new Hv(t,e);return n.subscribe.bind(n)}class Hv{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");Wv(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=Fa),i.error===void 0&&(i.error=Fa),i.complete===void 0&&(i.complete=Fa);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Wv(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Fa(){}function Ks(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vv=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,F(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},ea=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lt(t){return t&&t._delegate?t._delegate:t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function lp(t){return(await fetch(t,{credentials:"include"})).ok}class ws{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rs="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jv{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Dt;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(qv(e))try{this.getOrInitializeService({instanceIdentifier:rs})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=rs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=rs){return this.instances.has(e)}getOptions(e=rs){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:zv(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=rs){return this.component?this.component.multipleInstances?e:rs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function zv(t){return t===rs?void 0:t}function qv(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new jv(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sh;(function(t){t.LAZY="LAZY",t.EAGER="EAGER",t.EXPLICIT="EXPLICIT"})(sh||(sh={}));var ih;(function(t){t.PUBLIC="PUBLIC",t.PRIVATE="PRIVATE",t.VERSION="VERSION"})(ih||(ih={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ne;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ne||(Ne={}));const Kv={debug:Ne.DEBUG,verbose:Ne.VERBOSE,info:Ne.INFO,warn:Ne.WARN,error:Ne.ERROR,silent:Ne.SILENT},Yv=Ne.INFO,Qv={[Ne.DEBUG]:"log",[Ne.VERBOSE]:"log",[Ne.INFO]:"info",[Ne.WARN]:"warn",[Ne.ERROR]:"error"},Jv=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=Qv[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class _c{constructor(e){this.name=e,this._logLevel=Yv,this._logHandler=Jv,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ne))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Kv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ne.DEBUG,...e),this._logHandler(this,Ne.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ne.VERBOSE,...e),this._logHandler(this,Ne.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ne.INFO,...e),this._logHandler(this,Ne.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ne.WARN,...e),this._logHandler(this,Ne.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ne.ERROR,...e),this._logHandler(this,Ne.ERROR,...e)}}const Xv=(t,e)=>e.some(n=>t instanceof n);let rh,oh;function Zv(){return rh||(rh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ew(){return oh||(oh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const cp=new WeakMap,wl=new WeakMap,up=new WeakMap,$a=new WeakMap,yc=new WeakMap;function tw(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Fn(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&cp.set(n,t)}).catch(()=>{}),yc.set(e,t),e}function nw(t){if(wl.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});wl.set(t,e)}let bl={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return wl.get(t);if(e==="objectStoreNames")return t.objectStoreNames||up.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Fn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function sw(t){bl=t(bl)}function iw(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Ua(this),e,...n);return up.set(s,e.sort?e.sort():[e]),Fn(s)}:ew().includes(t)?function(...e){return t.apply(Ua(this),e),Fn(cp.get(this))}:function(...e){return Fn(t.apply(Ua(this),e))}}function rw(t){return typeof t=="function"?iw(t):(t instanceof IDBTransaction&&nw(t),Xv(t,Zv())?new Proxy(t,bl):t)}function Fn(t){if(t instanceof IDBRequest)return tw(t);if($a.has(t))return $a.get(t);const e=rw(t);return e!==t&&($a.set(t,e),yc.set(e,t)),e}const Ua=t=>yc.get(t);function ow(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Fn(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Fn(o.result),l.oldVersion,l.newVersion,Fn(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}const aw=["get","getKey","getAll","getAllKeys","count"],lw=["put","add","delete","clear"],Ba=new Map;function ah(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ba.get(e))return Ba.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=lw.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||aw.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let u=l.store;return s&&(u=u.index(a.shift())),(await Promise.all([u[n](...a),i&&l.done]))[0]};return Ba.set(e,r),r}sw(t=>({...t,get:(e,n,s)=>ah(e,n)||t.get(e,n,s),has:(e,n)=>!!ah(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(uw(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function uw(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const xl="@firebase/app",lh="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sn=new _c("@firebase/app"),hw="@firebase/app-compat",dw="@firebase/analytics-compat",fw="@firebase/analytics",pw="@firebase/app-check-compat",gw="@firebase/app-check",mw="@firebase/auth",_w="@firebase/auth-compat",yw="@firebase/crashlytics",vw="@firebase/database",ww="@firebase/data-connect",bw="@firebase/database-compat",xw="@firebase/functions",Cw="@firebase/functions-compat",Ew="@firebase/installations",Sw="@firebase/installations-compat",Iw="@firebase/messaging",Tw="@firebase/messaging-compat",kw="@firebase/performance",Aw="@firebase/performance-compat",Rw="@firebase/remote-config",Nw="@firebase/remote-config-compat",Pw="@firebase/storage",Ow="@firebase/storage-compat",Mw="@firebase/firestore",Dw="@firebase/ai",Lw="@firebase/firestore-compat",Fw="firebase",$w="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cl="[DEFAULT]",Uw={[xl]:"fire-core",[hw]:"fire-core-compat",[fw]:"fire-analytics",[dw]:"fire-analytics-compat",[gw]:"fire-app-check",[pw]:"fire-app-check-compat",[mw]:"fire-auth",[_w]:"fire-auth-compat",[yw]:"fire-cls",[vw]:"fire-rtdb",[ww]:"fire-data-connect",[bw]:"fire-rtdb-compat",[xw]:"fire-fn",[Cw]:"fire-fn-compat",[Ew]:"fire-iid",[Sw]:"fire-iid-compat",[Iw]:"fire-fcm",[Tw]:"fire-fcm-compat",[kw]:"fire-perf",[Aw]:"fire-perf-compat",[Rw]:"fire-rc",[Nw]:"fire-rc-compat",[Pw]:"fire-gcs",[Ow]:"fire-gcs-compat",[Mw]:"fire-fst",[Lw]:"fire-fst-compat",[Dw]:"fire-vertex","fire-js":"fire-js",[Fw]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zi=new Map,Bw=new Map,El=new Map;function ch(t,e){try{t.container.addComponent(e)}catch(n){sn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ys(t){const e=t.name;if(El.has(e))return sn.debug(`There were multiple attempts to register component ${e}.`),!1;El.set(e,t);for(const n of Zi.values())ch(n,t);for(const n of Bw.values())ch(n,t);return!0}function vc(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Lt(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},pn=new gr("app","Firebase",Hw);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ww{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new ws("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw pn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oi=$w;function hp(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:Cl,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw pn.create("bad-app-name",{appName:String(i)});if(n||(n=ip()),!n)throw pn.create("no-options");const r=Zi.get(i);if(r)if(vs(n,r.options)){if(vs(s,r.config))return r;throw pn.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw pn.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(n)});const o=new Gv(i);for(const l of El.values())o.addComponent(l);const a=new Ww(n,s,o);return Zi.set(i,a),a}function dp(t=Cl){const e=Zi.get(t);if(!e&&t===Cl&&ip())return hp();if(!e)throw pn.create("no-app",{appName:t});return e}function Vw(){return Array.from(Zi.values())}function $n(t,e,n){let s=Uw[t]??t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),sn.warn(o.join(" "));return}Ys(new ws(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jw="firebase-heartbeat-database",zw=1,er="firebase-heartbeat-store";let Ha=null;function fp(){return Ha||(Ha=ow(jw,zw,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(er)}catch(n){console.warn(n)}}}}).catch(t=>{throw pn.create("idb-open",{originalErrorMessage:t.message})})),Ha}async function qw(t){try{const n=(await fp()).transaction(er),s=await n.objectStore(er).get(pp(t));return await n.done,s}catch(e){if(e instanceof xn)sn.warn(e.message);else{const n=pn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});sn.warn(n.message)}}}async function uh(t,e){try{const s=(await fp()).transaction(er,"readwrite");await s.objectStore(er).put(e,pp(t)),await s.done}catch(n){if(n instanceof xn)sn.warn(n.message);else{const s=pn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});sn.warn(s.message)}}}function pp(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gw=1024,Kw=30;class Yw{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Jw(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=hh();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>Kw){const o=Xw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){sn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=hh(),{heartbeatsToSend:s,unsentEntries:i}=Qw(this._heartbeatsCache.heartbeats),r=ao(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return sn.warn(n),""}}}function hh(){return new Date().toISOString().substring(0,10)}function Qw(t,e=Gw){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),dh(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),dh(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class Jw{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ov()?Mv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await qw(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return uh(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return uh(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function dh(t){return ao(JSON.stringify({version:2,heartbeats:t})).length}function Xw(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zw(t){Ys(new ws("platform-logger",e=>new cw(e),"PRIVATE")),Ys(new ws("heartbeat",e=>new Yw(e),"PRIVATE")),$n(xl,lh,t),$n(xl,lh,"esm2020"),$n("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sl="firebase-js-sdk-policy",eb=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Dr,gp=!1;function mp(t){if(!eb.some(n=>t.startsWith(n)&&(t.length===n.length||t.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);return t}function tb(){if(Dr===void 0){Dr=null;const t=typeof window<"u"?window.trustedTypes:void 0;if(t!=null&&t.createPolicy)try{Dr=t.createPolicy(Sl,{createScriptURL:mp})}catch{gp=!0}}return Dr}function nb(t,e){mp(e);const n=tb();if(n){t.src=n.createScriptURL(e);return}try{t.src=e}catch(s){throw gp&&sn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Sl}" Trusted Types policy. To fix this, add "${Sl}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Zw("");var sb="firebase",ib="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */$n(sb,ib,"app");function _p(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const rb=_p,yp=new gr("auth","Firebase",_p());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ho=new _c("@firebase/auth");function Di(t,...e){ho.logLevel<=Ne.WARN&&ho.warn(`Auth (${oi}): ${t}`,...e)}function Wr(t,...e){ho.logLevel<=Ne.ERROR&&ho.error(`Auth (${oi}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qn(t,...e){throw wc(t,...e)}function Ht(t,...e){return wc(t,...e)}function fo(t,e,n){const s={...rb(),[e]:n};return new gr("auth","Firebase",s).create(e,{appName:t.name})}function Un(t){return fo(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function wc(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return yp.create(t,...e)}function Z(t,e,...n){if(!t)throw wc(e,...n)}function gn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Wr(e),new Error(e)}function bs(t,e){t||gn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Il(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function ob(){return fh()==="http:"||fh()==="https:"}function fh(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ab(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(ob()||Rv()||"connection"in navigator)?navigator.onLine:!0}function lb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _r{constructor(e,n){this.shortDelay=e,this.longDelay=n,bs(n>e,"Short delay should be less than long delay!"),this.isMobile=mc()||op()}get(){return ab()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bc(t,e){bs(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vp{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;gn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;gn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;gn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ub=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],hb=new _r(3e4,6e4),wp=new WeakMap;function db(t){return t instanceof xn?wp.get(t):void 0}function ta(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function ai(t,e,n,s,i={}){return bp(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=ri({...o,key:t.config.apiKey}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const u={method:e,headers:l,...r};return Av()||(u.referrerPolicy="strict-origin-when-cross-origin"),t.emulatorConfig&&mr(t.emulatorConfig.host)&&(u.credentials="include"),vp.fetch()(await Cp(t,t.config.apiHost,n,a),u)})}async function bp(t,e,n){t._canInitEmulator=!1;const s={...cb,...e};try{const i=new fb(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Lr(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,u]=a.split(" : ");let c;if(l==="FEDERATED_USER_ID_ALREADY_LINKED")c=Lr(t,"credential-already-in-use",o);else if(l==="EMAIL_EXISTS")c=Lr(t,"email-already-in-use",o);else if(l==="USER_DISABLED")c=Lr(t,"user-disabled",o);else{const h=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");c=u?fo(t,h,u):Ht(t,h)}throw r.ok||wp.set(c,r.status),c}}catch(i){if(i instanceof xn)throw i;Qn(t,"network-request-failed",{message:String(i)})}}async function xp(t,e,n,s,i={}){const r=await ai(t,e,n,s,i);return"mfaPendingCredential"in r&&Qn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function Cp(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?bc(t.config,i):`${t.config.apiScheme}://${i}`;return ub.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}class fb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Ht(this.auth,"network-request-failed")),hb.get())})}}function Lr(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=Ht(t,e,s);return i.customData._tokenResponse=n,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pb(t,e){return ai(t,"POST","/v1/accounts:delete",e)}async function po(t,e){return ai(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Li(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function gb(t,e=!1){const n=lt(t),s=await n.getIdToken(e),i=xc(s);Z(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:Li(Wa(i.auth_time)),issuedAtTime:Li(Wa(i.iat)),expirationTime:Li(Wa(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Wa(t){return Number(t)*1e3}function xc(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Wr("JWT malformed, contained fewer than 3 sections"),null;try{const i=lo(n);return i?JSON.parse(i):(Wr("Failed to decode base64 JWT payload"),null)}catch(i){return Wr("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function ph(t){const e=xc(t);return Z(e,"internal-error"),Z(typeof e.exp<"u","internal-error"),Z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tr(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw Cc(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Cc(t){return t instanceof xn?t.code==="auth/user-disabled"||t.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mb{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,n=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const s=this.getInterval(n);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},s)}isRetryableError(e){if(Cc(e))return!1;const n=e==null?void 0:e.code;if(n==="auth/network-request-failed"||n==="auth/too-many-requests"||n==="auth/quota-exceeded"||n==="auth/try-again-later")return!0;const s=db(e);return s!==void 0&&(s===429||s>=500&&s<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(n){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(n)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tl{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Li(this.lastLoginAt),this.creationTime=Li(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function go(t){var h;const e=t.auth,n=await t.getIdToken(),s=await tr(t,po(e,{idToken:n}));Z(s==null?void 0:s.users.length,e,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const r=(h=i.providerUserInfo)!=null&&h.length?Ep(i.providerUserInfo):[],o=yb(t.providerData,r),a=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(o!=null&&o.length),u=a?l:!1,c={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new Tl(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(t,c)}async function _b(t){const e=lt(t);await go(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function yb(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Ep(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vb(t,e){const n=await bp(t,{},async()=>{const s=ri({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await Cp(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:s};return t.emulatorConfig&&mr(t.emulatorConfig.host)&&(l.credentials="include"),vp.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function wb(t,e){return ai(t,"POST","/v2/accounts:revokeToken",ta(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){Z(e.idToken,"internal-error"),Z(typeof e.idToken<"u","internal-error"),Z(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ph(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){Z(e.length!==0,"internal-error");const n=ph(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(Z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await vb(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Bs;return s&&(Z(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(Z(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(Z(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Bs,this.toJSON())}_performRefresh(){return gn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function En(t,e){Z(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class kt{constructor({uid:e,auth:n,stsTokenManager:s,...i}){this.providerId="firebase",this.proactiveRefresh=new mb(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Tl(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await tr(this,this.stsTokenManager.getToken(this.auth,e));if(Z(n,this.auth,"internal-error"),this.accessToken!==n){this.accessToken=n;try{await this.auth._persistUserIfCurrent(this)}catch(s){Di(`Failed to persist refreshed token: ${s}`)}this.auth._notifyListenersIfCurrent(this)}return n}getIdTokenResult(e){return gb(this,e)}reload(){return _b(this)}_assign(e){this!==e&&(Z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const n=new kt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){Z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await go(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Lt(this.auth.app))return Promise.reject(Un(this.auth));const e=await this.getIdToken();return await tr(this,pb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const s=n.displayName??void 0,i=n.email??void 0,r=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,u=n.createdAt??void 0,c=n.lastLoginAt??void 0,{uid:h,emailVerified:f,isAnonymous:w,providerData:y,stsTokenManager:v}=n;Z(h&&v,e,"internal-error");const b=Bs.fromJSON(this.name,v);Z(typeof h=="string",e,"internal-error"),En(s,e.name),En(i,e.name),Z(typeof f=="boolean",e,"internal-error"),Z(typeof w=="boolean",e,"internal-error"),En(r,e.name),En(o,e.name),En(a,e.name),En(l,e.name),En(u,e.name),En(c,e.name);const P=new kt({uid:h,auth:e,email:i,emailVerified:f,displayName:s,isAnonymous:w,photoURL:o,phoneNumber:r,tenantId:a,stsTokenManager:b,createdAt:u,lastLoginAt:c});return y&&Array.isArray(y)&&(P.providerData=y.map(k=>({...k}))),l&&(P._redirectEventId=l),P}static async _fromIdTokenResponse(e,n,s=!1){const i=new Bs;i.updateFromServerResponse(n);const r=new kt({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await go(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];Z(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?Ep(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(r!=null&&r.length),a=new Bs;a.updateFromIdToken(s);const l=new kt({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new Tl(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(r!=null&&r.length)};return Object.assign(l,u),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gh=new Map;function mn(t){bs(t instanceof Function,"Expected a class definition");let e=gh.get(t);return e?(bs(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,gh.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sp{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Sp.type="NONE";const mh=Sp;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vr(t,e,n){return`firebase:${t}:${e}:${n}`}class ps{constructor(e,n,s,i=null){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:o}=this.auth;this.fullUserKey=Vr(this.userKey,r.apiKey,o),this.fullPersistenceKey=Vr("persistence",r.apiKey,o),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(n._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const n=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(n.persisted)return{persisted:!0};const s=n.existingValue??null;if(!s||typeof s!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:kt._fromJSON(this.auth,s)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await po(this.auth,{idToken:e}).catch(()=>{});return n?kt._fromGetAccountInfoResponse(this.auth,n,e):null}return kt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,n,s="authUser"){if(!n.length)return new ps(mn(mh),e,s);const i=Vr(s,e.config.apiKey,e.name);let r=null,o=null;const a=new Set;for(const y of n){let v=null;try{v=await y._get(i)}catch{a.add(y);continue}if(v)try{let b;if(typeof v=="string"){const P=await po(e,{idToken:v}).catch(()=>{});if(!P)break;b=await kt._fromGetAccountInfoResponse(e,P,v)}else b=kt._fromJSON(e,v);r=b,o=y;break}catch{}}const l=new Set,u=(await Promise.all(n.map(async y=>{try{if(y._probeAvailability){const{available:v,timedOut:b}=await y._probeAvailability();if(v)return y;b&&(a.add(y),l.add(y));return}if(await y._isAvailable())return y}catch{return}}))).filter(y=>y);let c=u[0]||mn(mh),h=null;o&&r&&(o!==c&&(h=r),c=o);const f=l.has(c)?r:null,w=u.filter(y=>y._shouldAllowMigration);return!c._shouldAllowMigration||!w.length&&!l.has(c)?new ps(c,e,s,f):(l.has(c)||(c=w[0],h&&await c._set(i,h.toJSON())),await Promise.all(n.map(async y=>{if(y!==c&&!a.has(y))try{await y._remove(i)}catch{}})),new ps(c,e,s,f))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _h(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Ap(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Ip(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Np(e))return"Blackberry";if(Pp(e))return"Webos";if(Tp(e))return"Safari";if((e.includes("chrome/")||kp(e))&&!e.includes("edge/"))return"Chrome";if(Rp(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Ip(t=gt()){return/firefox\//i.test(t)}function Tp(t=gt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function kp(t=gt()){return/crios\//i.test(t)}function Ap(t=gt()){return/iemobile/i.test(t)}function Rp(t=gt()){return/android/i.test(t)}function Np(t=gt()){return/blackberry/i.test(t)}function Pp(t=gt()){return/webos/i.test(t)}function Ec(t=gt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function bb(t=gt()){var e;return Ec(t)&&!!((e=window.navigator)!=null&&e.standalone)}function xb(){return Nv()&&document.documentMode===10}function Op(t=gt()){return Ec(t)||Rp(t)||Pp(t)||Np(t)||/windows phone/i.test(t)||Ap(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mp(t,e=[]){let n;switch(t){case"Browser":n=_h(gt());break;case"Worker":n=`${_h(gt())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${oi}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Eb(t,e={}){return ai(t,"GET","/v2/passwordPolicy",ta(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sb=6;class Ib{constructor(e){var s;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??Sb,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tb{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new yh(this),this.idTokenSubscription=new yh(this),this.beforeStateQueue=new Cb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=yp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=mn(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted){try{this.persistenceManager=await ps.create(this,e)}catch(o){Di(`Failed to initialize persistence: ${o}`),this.persistenceManager=await ps.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((i=this._popupRedirectResolver)!=null&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(o){Di(`Failed to initialize current user: ${o}`)}this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const n=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!n)){if(this.currentUser&&n&&this.currentUser.uid===n.uid){const s=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(n),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){s!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}n&&Z(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const n=await po(this,{idToken:e}),s=await kt._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var o;if(Lt(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const n=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),s=n?JSON.stringify(n.toJSON()):null;let i=n,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(o=this.redirectUser)==null?void 0:o._redirectEventId,l=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===l)&&(u!=null&&u.user)&&(i=u.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i,i===n?s:null):this.directlySetCurrentUser(null)}return Z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===n):this.reloadAndSetCurrentUserOrClear(i,i===n?s:null)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e,n=null){try{await go(e)}catch(r){if(Cc(r))return this.directlySetCurrentUser(null)}const s=n!==null,i=s&&JSON.stringify(e.toJSON())===n;return!s||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=lb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Lt(this.app))return Promise.reject(Un(this));const n=e?lt(e):null;return n&&Z(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&Z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Lt(this.app)?Promise.reject(Un(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Lt(this.app)?Promise.reject(Un(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(mn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Eb(this),n=new Ib(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new gr("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await wb(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&mn(e)||this._popupRedirectResolver;Z(n,this,"argument-error"),this.redirectPersistenceManager=await ps.create(this,[mn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let n;try{n=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){const i=(s==null?void 0:s.message)||String(s),r=fo(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw r.customData={originalError:s},r}if(!(this._deleted||e!==this.currentUser)&&!n.persisted){const s=n.storedUser??null;s&&Z(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(Z(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}).catch(l=>{if(!o)if(typeof n!="function"&&n.error)n.error(l);else if(s)s(l);else throw l}),typeof n=="function"){const l=e.addObserver(n,s,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e,n=!1,s=!1){const i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!n||s)&&i(),this.persistenceManager&&!s)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(r){const o=(r==null?void 0:r.message)||String(r),a=fo(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:r},a}if(n&&!s){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Mp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var i;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((i=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var n;if(Lt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&Di(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function na(t){return lt(t)}class yh{constructor(e){this.auth=e,this.observer=null,this.addObserver=Bv(n=>this.observer=n)}get next(){return Z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Sc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function kb(t){Sc=t}function Ab(t){return Sc.loadJS(t)}function Rb(){return Sc.gapiScript}function Nb(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pb(t,e){const n=vc(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(vs(r,e??{}))return i;Qn(i,"already-initialized")}return n.initialize({options:e})}function Ob(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(mn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function Mb(t,e,n){const s=na(t);Z(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=Dp(e),{host:o,port:a}=Db(e),l=a===null?"":`:${a}`,u={url:`${r}//${o}${l}/`},c=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){Z(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),Z(vs(u,s.config.emulator)&&vs(c,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=c,s.settings.appVerificationDisabledForTesting=!0,mr(o)?lp(`${r}//${o}${l}`):Lb()}function Dp(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Db(t){const e=Dp(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:vh(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:vh(o)}}}function vh(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Lb(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return gn("not implemented")}_getIdTokenResponse(e){return gn("not implemented")}_linkToIdToken(e,n){return gn("not implemented")}_getReauthenticationResolver(e){return gn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hs(t,e){return xp(t,"POST","/v1/accounts:signInWithIdp",ta(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fb="http://localhost";class xs extends Lp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new xs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Qn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i,...r}=n;if(!s||!i)return null;const o=new xs(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Hs(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Hs(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Hs(e,n)}buildRequest(){const e={requestUri:Fb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ri(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr extends Fp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tn extends yr{constructor(){super("facebook.com")}static credential(e){return xs._fromParams({providerId:Tn.PROVIDER_ID,signInMethod:Tn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Tn.credentialFromTaggedObject(e)}static credentialFromError(e){return Tn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Tn.credential(e.oauthAccessToken)}catch{return null}}}Tn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Tn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn extends yr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return xs._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return kn.credential(n,s)}catch{return null}}}kn.GOOGLE_SIGN_IN_METHOD="google.com";kn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class An extends yr{constructor(){super("github.com")}static credential(e){return xs._fromParams({providerId:An.PROVIDER_ID,signInMethod:An.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return An.credentialFromTaggedObject(e)}static credentialFromError(e){return An.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return An.credential(e.oauthAccessToken)}catch{return null}}}An.GITHUB_SIGN_IN_METHOD="github.com";An.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rn extends yr{constructor(){super("twitter.com")}static credential(e,n){return xs._fromParams({providerId:Rn.PROVIDER_ID,signInMethod:Rn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Rn.credentialFromTaggedObject(e)}static credentialFromError(e){return Rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Rn.credential(n,s)}catch{return null}}}Rn.TWITTER_SIGN_IN_METHOD="twitter.com";Rn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $b(t,e){return xp(t,"POST","/v1/accounts:signUp",ta(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await kt._fromIdTokenResponse(e,s,i),o=wh(s);return new jn({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=wh(s);return new jn({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function wh(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ub(t){var i;if(Lt(t.app))return Promise.reject(Un(t));const e=na(t);if(await e._initializationPromise,(i=e.currentUser)!=null&&i.isAnonymous)return new jn({user:e.currentUser,providerId:null,operationType:"signIn"});const n=await $b(e,{returnSecureToken:!0}),s=await jn._fromIdTokenResponse(e,"signIn",n,!0);return await e._updateCurrentUser(s.user),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo extends xn{constructor(e,n,s,i){super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,mo.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new mo(e,n,s,i)}}function $p(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?mo._fromErrorAndOperation(t,r,e,s):r})}async function Bb(t,e,n=!1){const s=await tr(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return jn._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hb(t,e,n=!1){const{auth:s}=t;if(Lt(s.app))return Promise.reject(Un(s));const i="reauthenticate";try{const r=await tr(t,$p(s,i,e,t),n);Z(r.idToken,s,"internal-error");const o=xc(r.idToken);Z(o,s,"internal-error");const{sub:a}=o;return Z(t.uid===a,s,"user-mismatch"),jn._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&Qn(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wb(t,e,n=!1){if(Lt(t.app))return Promise.reject(Un(t));const s="signIn",i=await $p(t,s,e),r=await jn._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}function Vb(t,e,n,s){return lt(t).onIdTokenChanged(e,n,s)}function jb(t,e,n){return lt(t).beforeAuthStateChanged(e,n)}function zb(t,e,n,s){return lt(t).onAuthStateChanged(e,n,s)}const _o="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Up{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(_o,"1"),this.storage.removeItem(_o),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qb=1e3,Gb=10;class Bp extends Up{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Op(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);xb()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Gb):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},qb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Bp.type="LOCAL";const Kb=Bp;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hp extends Up{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Hp.type="SESSION";const Wp=Hp;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yb(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new sa(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async u=>u(n.origin,r)),l=await Yb(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}sa.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ic(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qb{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const u=Ic("",20);i.port1.start();const c=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(h){const f=h;if(f.data.eventId===u)switch(f.data.status){case"ack":clearTimeout(c),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(f.data.response);break;default:clearTimeout(c),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function en(){return window}function Jb(t){en().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vp(){return typeof en().WorkerGlobalScope<"u"&&typeof en().importScripts=="function"}async function Xb(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Zb(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function e0(){return Vp()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jp="firebaseLocalStorageDb",t0=1,Qs="firebaseLocalStorage",yo="fbase_key",bh="firebase:auth:idb",n0=800,s0=3,xh=800,vr=2500,Ws="DB_TIMEOUT";class wr{constructor(e){this.request=e}toPromise(e=vr){return new Promise((n,s)=>{let i=!1;const r=setTimeout(()=>{var o;if(!i){i=!0;try{(o=this.request.transaction)==null||o.abort()}catch{}s(new Error(Ws))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(r),n(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),s(this.request.error))})})}}function ia(t,e){return t.transaction([Qs],e?"readwrite":"readonly").objectStore(Qs)}function i0(){const t=indexedDB.deleteDatabase(jp);return new wr(t).toPromise()}function zp(){const t=indexedDB.open(jp,t0);return new Promise((e,n)=>{let s=!1;const i=setTimeout(()=>{s||(s=!0,n(new Error(Ws)))},vr);t.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(t.error))}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Qs,{keyPath:yo})}catch(o){s||(s=!0,clearTimeout(i),n(o))}}),t.addEventListener("success",async()=>{const r=t.result;if(s){r.close();return}if(clearTimeout(i),r.objectStoreNames.contains(Qs))s=!0,e(r);else{r.close();try{await i0();const o=await zp();s=!0,e(o)}catch(o){s||(s=!0,n(o))}}})})}async function r0(t,e,n,s=vr){const i=ia(t,!0).put({[yo]:e,value:n});return new wr(i).toPromise(s)}async function o0(t,e){const n=ia(t,!1).get(e),s=await new wr(n).toPromise();return s===void 0?null:s.value}function a0(t,e,n=vr){const s=ia(t,!0).delete(e);return new wr(s).toPromise(n)}function l0(t){return t.error?t.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Ch(t,e){if(t===void 0)return!0;try{return JSON.stringify(t.value)!==JSON.stringify(e)}catch{return!0}}function Va(t,e,n,s=vr){const i=t.transaction([Qs],"readwrite"),r=i.objectStore(Qs);return new Promise((o,a)=>{let l=!1,u=!1,c={changed:!0,skipped:!1,existingValue:null};const h=setTimeout(()=>{if(!l){l=!0;try{i.abort()}catch{}a(new Error(Ws))}},s),f=y=>{l||(l=!0,clearTimeout(h),o(y))},w=y=>{l||(l=!0,clearTimeout(h),a(y))};try{i.addEventListener("complete",()=>{u&&f(c)}),i.addEventListener("error",()=>w(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>w(l0(i)));const y=r.get(e);y.addEventListener("error",()=>w(y.error)),y.addEventListener("success",()=>{if(!l)try{const v=y.result,b=(v==null?void 0:v.value)??null,{request:P,changed:k}=n(r,v);if(!P){c={changed:!1,skipped:!0,existingValue:b},u=!0;return}c={changed:k,skipped:!1,existingValue:b},P.addEventListener("error",()=>w(P.error)),P.addEventListener("success",()=>{u=!0})}catch(v){try{i.abort()}catch{}w(v)}})}catch(y){w(y)}})}class qp{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=zp();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,n=()=>!0){let s=0;for(;;){if(!n())return;let i,r=null;try{const o=this._openDb();return r=this.dbPromise,i=await o,n()?await e(i):void 0}catch(o){if(i)i.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const l=this.dbPromise;this.dbPromise=null;try{(await l).close()}catch{}}if(o instanceof Error&&o.message===Ws||!n()||s++>s0)throw o}}}async initializeServiceWorkerMessaging(){return Vp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=sa._getInstance(e0()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,s;if(this.activeServiceWorker=await Xb(),!this.activeServiceWorker)return;this.sender=new Qb(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Zb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await r0(e,_o,"1",xh),await a0(e,_o,xh)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ws}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,n){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(r=>Va(r,e,(o,a)=>({changed:Ch(a,n),request:o.put({[yo]:e,value:n})})));return this.localCache[e]=n,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,n,s){const i=await this._withPendingWrite(async()=>{const r=await this._withRetries(o=>Va(o,e,(a,l)=>{const u=(l==null?void 0:l.value)??null;return s(u)?{changed:Ch(l,n),request:a.put({[yo]:e,value:n})}:{request:null,changed:!1}}));return this.localCache[e]=r.skipped?r.existingValue:n,r});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const n=await this._withRetries(s=>o0(s,e));return this.localCache[e]=n,n}catch(n){if(n instanceof Error&&n.message===Ws&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw n}}async _remove(e){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(i=>Va(i,e,(r,o)=>({changed:o!==void 0,request:r.delete(e)})));return delete this.localCache[e],s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const n=await this._withRetries(r=>{const o=ia(r,!1).getAll();return new wr(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!n)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const s=[],i=new Set;if(n.length!==0)for(const{fbase_key:r,value:o}of n)i.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(o)&&(this.notifyListeners(r,o),s.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!i.has(r)&&(this.notifyListeners(r,null),s.push(r));return s}catch(n){return!this.isClosing&&e===this.pollGeneration&&Di(`Firebase Auth cross-tab polling failed with error: ${n}`),[]}}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(bh);return e.onmessage=n=>{var i;const s=(i=n.data)==null?void 0:i.key;typeof s=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,s)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const n=new BroadcastChannel(bh);try{n.postMessage({key:e})}finally{n.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},n0)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}qp.type="LOCAL";const c0=qp;new _r(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function u0(t,e){return e?mn(e):(Z(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tc extends Lp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Hs(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Hs(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Hs(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function h0(t){return Wb(t.auth,new Tc(t),t.bypassAuthState)}function d0(t){const{auth:e,user:n}=t;return Z(n,e,"internal-error"),Hb(n,new Tc(t),t.bypassAuthState)}async function f0(t){const{auth:e,user:n}=t;return Z(n,e,"internal-error"),Bb(n,new Tc(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gp{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let u;try{u=await this.getIdpTask(a)(l)}catch(c){this.reject(c);return}this.resolve(u)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return h0;case"linkViaPopup":case"linkViaRedirect":return f0;case"reauthViaPopup":case"reauthViaRedirect":return d0;default:Qn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p0=new _r(2e3,1e4);class ls extends Gp{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,this.pollStopped=!1,ls.currentPopupAction&&ls.currentPopupAction.cancel(),ls.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return Z(e,this.auth,"internal-error"),e}async onExecution(){bs(this.filter.length===1,"Popup operations only handle one event");const e=Ic();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Ht(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Ht(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,ls.currentPopupAction===this&&(ls.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{var n,s;if(!this.pollStopped){if((s=(n=this.authWindow)==null?void 0:n.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Ht(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,p0.get())}};e()}}ls.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g0="pendingRedirect",jr=new Map;class m0 extends Gp{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=jr.get(this.auth._key());if(!e){try{const s=await _0(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}jr.set(this.auth._key(),e)}return this.bypassAuthState||jr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function _0(t,e){const n=w0(e),s=v0(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function y0(t,e){jr.set(t._key(),e)}function v0(t){return mn(t._redirectPersistence)}function w0(t){return Vr(g0,t.config.apiKey,t.name)}async function b0(t,e,n=!1){if(Lt(t.app))return Promise.reject(Un(t));const s=na(t),i=u0(s,e),o=await new m0(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const x0=10*60*1e3;class C0{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!E0(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Kp(e)){const i=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";n.onError(Ht(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=x0&&this.cachedEventUids.clear(),this.cachedEventUids.has(Eh(e))}saveEventToCache(e){this.cachedEventUids.add(Eh(e)),this.lastProcessedEventTime=Date.now()}}function Eh(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Kp({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function E0(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Kp(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function S0(t,e={}){return ai(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I0=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,T0=/^https?/;async function k0(t){if(t.config.emulator)return;const{authorizedDomains:e}=await S0(t);for(const n of e)try{if(A0(n))return}catch{}Qn(t,"unauthorized-domain")}function A0(t){const e=Il(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!T0.test(n))return!1;if(I0.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R0=new _r(3e4,6e4);function Sh(){const t=en().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function N0(t){return new Promise((e,n)=>{var i,r,o;function s(){Sh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Sh(),n(Ht(t,"network-request-failed"))},timeout:R0.get()})}if((r=(i=en().gapi)==null?void 0:i.iframes)!=null&&r.Iframe)e(gapi.iframes.getContext());else if((o=en().gapi)!=null&&o.load)s();else{const a=Nb("iframefcb");return en()[a]=()=>{gapi.load?s():n(Ht(t,"network-request-failed"))},Ab(`${Rb()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw zr=null,e})}let zr=null;function P0(t){return zr=zr||N0(t),zr}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O0=new _r(5e3,15e3),M0="__/auth/iframe",D0="emulator/auth/iframe",L0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},F0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function $0(t){const e=t.config;Z(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?bc(e,D0):`https://${t.config.authDomain}/${M0}`,s={apiKey:e.apiKey,appName:t.name,v:oi},i=F0.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${ri(s).slice(1)}`}async function U0(t){const e=await P0(t),n=en().gapi;return Z(n,t,"internal-error"),e.open({where:document.body,url:$0(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:L0,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=Ht(t,"network-request-failed"),a=en().setTimeout(()=>{r(o)},O0.get());function l(){en().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},H0=500,W0=600,V0="_blank",j0="http://localhost";class Ih{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function z0(t,e,n,s=H0,i=W0){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l={...B0,width:s.toString(),height:i.toString(),top:r,left:o},u=gt().toLowerCase();n&&(a=kp(u)?V0:n),Ip(u)&&(e=e||j0,l.scrollbars="yes");const c=Object.entries(l).reduce((f,[w,y])=>`${f}${w}=${y},`,"");if(bb(u)&&a!=="_self")return q0(e||"",a),new Ih(null);const h=window.open(e||"",a,c);Z(h,t,"popup-blocked");try{h.focus()}catch{}return new Ih(h)}function q0(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G0="__/auth/handler",K0="emulator/auth/handler",Y0=encodeURIComponent("fac");async function Th(t,e,n,s,i,r){Z(t.config.authDomain,t,"auth-domain-config-required"),Z(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:oi,eventId:i};if(e instanceof Fp){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",co(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[c,h]of Object.entries({}))o[c]=h}if(e instanceof yr){const c=e.getScopes().filter(h=>h!=="");c.length>0&&(o.scopes=c.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const c of Object.keys(a))a[c]===void 0&&delete a[c];const l=await t._getAppCheckToken(),u=l?`#${Y0}=${encodeURIComponent(l)}`:"";return`${Q0(t)}?${ri(a).slice(1)}${u}`}function Q0({config:t}){return t.emulator?bc(t,K0):`https://${t.authDomain}/${G0}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ja="webStorageSupport";class J0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Wp,this._completeRedirectFn=b0,this._overrideRedirectResult=y0}async _openPopup(e,n,s,i){var o;bs((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const r=await Th(e,n,s,Il(),i);return z0(e,r,Ic())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await Th(e,n,s,Il(),i);return Jb(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(bs(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await U0(e),s=new C0(e);return n.register("authEvent",i=>(Z(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(ja,{type:ja},i=>{var o;const r=(o=i==null?void 0:i[0])==null?void 0:o[ja];r!==void 0&&n(!!r),Qn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=k0(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Op()||Tp()||Ec()}}const X0=J0;var kh="@firebase/auth",Ah="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){Z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ex(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function tx(t){Ys(new ws("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;Z(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Mp(t)},u=new Tb(s,i,r,l);return Ob(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ys(new ws("auth-internal",e=>{const n=na(e.getProvider("auth").getImmediate());return(s=>new Z0(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),$n(kh,Ah,ex(t)),$n(kh,Ah,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nx(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}function sx(t){return new Promise((e,n)=>{const s=document.createElement("script");try{nb(s,t)}catch(i){n(i);return}s.onload=e,s.onerror=i=>{const r=Ht("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",nx().appendChild(s)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ix=5*60,rx=rp("authIdTokenMaxAge")||ix;let Rh=null;const ox=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>rx)return;const i=n==null?void 0:n.token;Rh!==i&&(Rh=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function ax(t=dp()){const e=vc(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Pb(t,{popupRedirectResolver:X0,persistence:[c0,Kb,Wp]}),s=rp("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=ox(r.toString());jb(n,o,()=>o(n.currentUser)),Vb(n,a=>o(a))}}const i=sp("auth");return i&&Mb(n,`http://${i}`),n}kb({loadJS:sx,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});tx("Browser");var Nh={};const Ph="@firebase/database",Oh="1.1.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Yp="";function lx(t){Yp=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cx{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Ze(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Xi(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ux{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return jt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qp=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new cx(e)}}catch{}return new ux},us=Qp("localStorage"),hx=Qp("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vs=new _c("@firebase/database"),Jp=function(){let t=1;return function(){return t++}}(),Xp=function(t){const e=Vv(t),n=new Uv;n.update(e);const s=n.digest();return pc.encodeByteArray(s)},br=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=br.apply(null,s):typeof s=="object"?e+=Ze(s):e+=s,e+=" "}return e};let Fi=null,Mh=!0;const dx=function(t,e){F(!0,"Can't turn on custom loggers persistently."),Vs.logLevel=Ne.VERBOSE,Fi=Vs.log.bind(Vs)},nt=function(...t){if(Mh===!0&&(Mh=!1,Fi===null&&hx.get("logging_enabled")===!0&&dx()),Fi){const e=br.apply(null,t);Fi(e)}},xr=function(t){return function(...e){nt(t,...e)}},kl=function(...t){const e="FIREBASE INTERNAL ERROR: "+br(...t);Vs.error(e)},wn=function(...t){const e=`FIREBASE FATAL ERROR: ${br(...t)}`;throw Vs.error(e),new Error(e)},pt=function(...t){const e="FIREBASE WARNING: "+br(...t);Vs.warn(e)},fx=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&pt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},ra=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},px=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Js="[MIN_NAME]",Cs="[MAX_NAME]",Is=function(t,e){if(t===e)return 0;if(t===Js||e===Cs)return-1;if(e===Js||t===Cs)return 1;{const n=Dh(t),s=Dh(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},gx=function(t,e){return t===e?0:t<e?-1:1},gi=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Ze(e))},kc=function(t){if(typeof t!="object"||t===null)return Ze(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Ze(e[s]),n+=":",n+=kc(t[e[s]]);return n+="}",n},Zp=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function st(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const eg=function(t){F(!ra(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,l;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const u=[];for(l=n;l;l-=1)u.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)u.push(r%2?1:0),r=Math.floor(r/2);u.push(i?1:0),u.reverse();const c=u.join("");let h="";for(l=0;l<64;l+=8){let f=parseInt(c.substr(l,8),2).toString(16);f.length===1&&(f="0"+f),h=h+f}return h.toLowerCase()},mx=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},_x=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},yx=new RegExp("^-?(0*)\\d{1,10}$"),vx=-2147483648,wx=2147483647,Dh=function(t){if(yx.test(t)){const e=Number(t);if(e>=vx&&e<=wx)return e}return null},li=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw pt("Exception was thrown by user callback.",n),e},Math.floor(0))}},bx=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},$i=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xx{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,Lt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)==null||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){pt(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cx{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(nt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',pt(e)}}class qr{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}qr.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ac="5",tg="v",ng="s",sg="r",ig="f",rg=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,og="ls",ag="p",Al="ac",lg="websocket",cg="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ug{constructor(e,n,s,i,r=!1,o="",a=!1,l=!1,u=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=u,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=us.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&us.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function Ex(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function hg(t,e,n){F(typeof e=="string","typeof type must == string"),F(typeof n=="object","typeof params must == object");let s;if(e===lg)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===cg)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);Ex(t)&&(n.ns=t.namespace);const i=[];return st(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sx{constructor(){this.counters_={}}incrementCounter(e,n=1){jt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return _v(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const za={},qa={};function Rc(t){const e=t.toString();return za[e]||(za[e]=new Sx),za[e]}function Ix(t,e){const n=t.toString();return qa[n]||(qa[n]=e()),qa[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tx{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&li(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lh="start",kx="close",Ax="pLPCommand",Rx="pRTLPCB",dg="id",fg="pw",pg="ser",Nx="cb",Px="seg",Ox="ts",Mx="d",Dx="dframe",gg=1870,mg=30,Lx=gg-mg,Fx=25e3,$x=3e4;class Fs{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=xr(e),this.stats_=Rc(n),this.urlFn=l=>(this.appCheckToken&&(l[Al]=this.appCheckToken),hg(n,cg,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new Tx(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor($x)),px(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Nc((...r)=>{const[o,a,l,u,c]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===Lh)this.id=a,this.password=l;else if(o===kx)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[Lh]="t",s[pg]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[Nx]=this.scriptTagHolder.uniqueCallbackIdentifier),s[tg]=Ac,this.transportSessionId&&(s[ng]=this.transportSessionId),this.lastSessionId&&(s[og]=this.lastSessionId),this.applicationId&&(s[ag]=this.applicationId),this.appCheckToken&&(s[Al]=this.appCheckToken),typeof location<"u"&&location.hostname&&rg.test(location.hostname)&&(s[sg]=ig);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Fs.forceAllow_=!0}static forceDisallow(){Fs.forceDisallow_=!0}static isAvailable(){return Fs.forceAllow_?!0:!Fs.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!mx()&&!_x()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Ze(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=tp(n),i=Zp(s,Lx);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[Dx]="t",s[dg]=e,s[fg]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Ze(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class Nc{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=Jp(),window[Ax+this.uniqueCallbackIdentifier]=e,window[Rx+this.uniqueCallbackIdentifier]=n,this.myIFrame=Nc.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){nt("frame writing exception"),a.stack&&nt(a.stack),nt(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||nt("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[dg]=this.myID,e[fg]=this.myPW,e[pg]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+mg+s.length<=gg;){const o=this.pendingSegs.shift();s=s+"&"+Px+i+"="+o.seg+"&"+Ox+i+"="+o.ts+"&"+Mx+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(Fx)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{nt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ux=16384,Bx=45e3;let vo=null;typeof MozWebSocket<"u"?vo=MozWebSocket:typeof WebSocket<"u"&&(vo=WebSocket);class Ft{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=xr(this.connId),this.stats_=Rc(n),this.connURL=Ft.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[tg]=Ac,typeof location<"u"&&location.hostname&&rg.test(location.hostname)&&(o[sg]=ig),n&&(o[ng]=n),s&&(o[og]=s),i&&(o[Al]=i),r&&(o[ag]=r),hg(e,lg,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,us.set("previous_websocket_failure",!0);try{let s;Pv(),this.mySock=new vo(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Ft.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&vo!==null&&!Ft.forceDisallow_}static previouslyFailed(){return us.isInMemoryStorage||us.get("previous_websocket_failure")===!0}markConnectionHealthy(){us.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=Xi(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(F(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Ze(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Zp(n,Ux);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(Bx))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Ft.responsesRequiredToBeHealthy=2;Ft.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nr{static get ALL_TRANSPORTS(){return[Fs,Ft]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Ft&&Ft.isAvailable();let s=n&&!Ft.previouslyFailed();if(e.webSocketOnly&&(n||pt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Ft];else{const i=this.transports_=[];for(const r of nr.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);nr.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}nr.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hx=6e4,Wx=5e3,Vx=10*1024,jx=100*1024,Ga="t",Fh="d",zx="s",$h="r",qx="e",Uh="o",Bh="a",Hh="n",Wh="p",Gx="h";class Kx{constructor(e,n,s,i,r,o,a,l,u,c){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=u,this.lastSessionId=c,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=xr("c:"+this.id+":"),this.transportManager_=new nr(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=$i(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>jx?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>Vx?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Ga in e){const n=e[Ga];n===Bh?this.upgradeIfSecondaryHealthy_():n===$h?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Uh&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=gi("t",e),s=gi("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Wh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Bh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Hh,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=gi("t",e),s=gi("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=gi(Ga,e);if(Fh in e){const s=e[Fh];if(n===Gx){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===Hh){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===zx?this.onConnectionShutdown_(s):n===$h?this.onReset_(s):n===qx?kl("Server Error: "+s):n===Uh?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):kl("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),Ac!==s&&pt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),$i(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(Hx))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):$i(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(Wx))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Wh,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(us.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _g{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yg{constructor(e){this.allowedEvents_=e,this.listeners_={},F(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){F(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wo extends yg{static getInstance(){return new wo}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!mc()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return F(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vh=32,jh=768;class Ae{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function Ce(){return new Ae("")}function de(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function zn(t){return t.pieces_.length-t.pieceNum_}function Oe(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Ae(t.pieces_,e)}function Pc(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function Yx(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function sr(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function vg(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Ae(e,0)}function je(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Ae)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Ae(n,0)}function pe(t){return t.pieceNum_>=t.pieces_.length}function dt(t,e){const n=de(t),s=de(e);if(n===null)return e;if(n===s)return dt(Oe(t),Oe(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function Qx(t,e){const n=sr(t,0),s=sr(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=Is(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function Oc(t,e){if(zn(t)!==zn(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function At(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(zn(t)>zn(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class Jx{constructor(e,n){this.errorPrefix_=n,this.parts_=sr(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=ea(this.parts_[s]);wg(this)}}function Xx(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=ea(e),wg(t)}function Zx(t){const e=t.parts_.pop();t.byteLength_-=ea(e),t.parts_.length>0&&(t.byteLength_-=1)}function wg(t){if(t.byteLength_>jh)throw new Error(t.errorPrefix_+"has a key path longer than "+jh+" bytes ("+t.byteLength_+").");if(t.parts_.length>Vh)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Vh+") or object contains a cycle "+os(t))}function os(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mc extends yg{static getInstance(){return new Mc}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return F(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mi=1e3,eC=60*5*1e3,zh=30*1e3,tC=1.3,nC=3e4,sC="server_kill",qh=3;class vn extends _g{constructor(e,n,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=vn.nextPersistentConnectionId_++,this.log_=xr("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=mi,this.maxReconnectDelay_=eC,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");Mc.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&wo.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Ze(r)),F(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Dt,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),F(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),F(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,u=a.s;vn.warnOnListenWarnings_(l,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),u!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(u,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&jt(e,"w")){const s=ys(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();pt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||$v(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=zh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=Fv(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),F(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Ze(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):kl("Unrecognized action received from server: "+Ze(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){F(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=mi,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=mi,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>nC&&(this.reconnectDelay_=mi),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*tC)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+vn.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},u=function(h){F(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:u};const c=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,f]=await Promise.all([this.authTokenProvider_.getToken(c),this.appCheckTokenProvider_.getToken(c)]);o?nt("getToken() completed but was canceled"):(nt("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=f&&f.token,a=new Kx(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,w=>{pt(w+" ("+this.repoInfo_.toString()+")"),this.interrupt(sC)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&pt(h),l())}}}interrupt(e){nt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){nt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],co(this.interruptReasons_)&&(this.reconnectDelay_=mi,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>kc(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Ae(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){nt("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=qh&&(this.reconnectDelay_=zh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){nt("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=qh&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Yp.replace(/\./g,"-")]=1,mc()?e["framework.cordova"]=1:op()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=wo.getInstance().currentlyOnline();return co(this.interruptReasons_)&&e}}vn.nextPersistentConnectionId_=0;vn.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ge{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new ge(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oa{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new ge(Js,e),i=new ge(Js,n);return this.compare(s,i)!==0}minPost(){return ge.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fr;class bg extends oa{static get __EMPTY_NODE(){return Fr}static set __EMPTY_NODE(e){Fr=e}compare(e,n){return Is(e.name,n.name)}isDefinedOn(e){throw ii("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return ge.MIN}maxPost(){return new ge(Cs,Fr)}makePost(e,n){return F(typeof e=="string","KeyIndex indexValue must always be a string."),new ge(e,Fr)}toString(){return".key"}}const js=new bg;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $r{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class tt{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??tt.RED,this.left=i??yt.EMPTY_NODE,this.right=r??yt.EMPTY_NODE}copy(e,n,s,i,r){return new tt(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return yt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return yt.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,tt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,tt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}tt.RED=!0;tt.BLACK=!1;class iC{copy(e,n,s,i,r){return this}insert(e,n,s){return new tt(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class yt{constructor(e,n=yt.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new yt(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,tt.BLACK,null,null))}remove(e){return new yt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,tt.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new $r(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new $r(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new $r(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new $r(this.root_,null,this.comparator_,!0,e)}}yt.EMPTY_NODE=new iC;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rC(t,e){return Is(t.name,e.name)}function Dc(t,e){return Is(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Rl;function oC(t){Rl=t}const xg=function(t){return typeof t=="number"?"number:"+eg(t):"string:"+t},Cg=function(t){if(t.isLeafNode()){const e=t.val();F(typeof e=="string"||typeof e=="number"||typeof e=="object"&&jt(e,".sv"),"Priority must be a string or number.")}else F(t===Rl||t.isEmpty(),"priority of unexpected type.");F(t===Rl||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Gh;class et{static set __childrenNodeConstructor(e){Gh=e}static get __childrenNodeConstructor(){return Gh}constructor(e,n=et.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,F(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Cg(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new et(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:et.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return pe(e)?this:de(e)===".priority"?this.priorityNode_:et.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:et.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=de(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(F(s!==".priority"||zn(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,et.__childrenNodeConstructor.EMPTY_NODE.updateChild(Oe(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+xg(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=eg(this.value_):e+=this.value_,this.lazyHash_=Xp(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===et.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof et.__childrenNodeConstructor?-1:(F(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=et.VALUE_TYPE_ORDER.indexOf(n),r=et.VALUE_TYPE_ORDER.indexOf(s);return F(i>=0,"Unknown leaf type: "+n),F(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}et.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Eg,Sg;function aC(t){Eg=t}function lC(t){Sg=t}class cC extends oa{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?Is(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return ge.MIN}maxPost(){return new ge(Cs,new et("[PRIORITY-POST]",Sg))}makePost(e,n){const s=Eg(e);return new ge(n,new et("[PRIORITY-POST]",s))}toString(){return".priority"}}const Be=new cC;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uC=Math.log(2);class hC{constructor(e){const n=r=>parseInt(Math.log(r)/uC,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const bo=function(t,e,n,s){t.sort(e);const i=function(l,u){const c=u-l;let h,f;if(c===0)return null;if(c===1)return h=t[l],f=n?n(h):h,new tt(f,h.node,tt.BLACK,null,null);{const w=parseInt(c/2,10)+l,y=i(l,w),v=i(w+1,u);return h=t[w],f=n?n(h):h,new tt(f,h.node,tt.BLACK,y,v)}},r=function(l){let u=null,c=null,h=t.length;const f=function(y,v){const b=h-y,P=h;h-=y;const k=i(b+1,P),B=t[b],V=n?n(B):B;w(new tt(V,B.node,v,null,k))},w=function(y){u?(u.left=y,u=y):(c=y,u=y)};for(let y=0;y<l.count;++y){const v=l.nextBitIsOne(),b=Math.pow(2,l.count-(y+1));v?f(b,tt.BLACK):(f(b,tt.BLACK),f(b,tt.RED))}return c},o=new hC(t.length),a=r(o);return new yt(s||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ka;const Os={};class _n{static get Default(){return F(Os&&Be,"ChildrenNode.ts has not been loaded"),Ka=Ka||new _n({".priority":Os},{".priority":Be}),Ka}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ys(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof yt?n:null}hasIndex(e){return jt(this.indexSet_,e.toString())}addIndex(e,n){F(e!==js,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(ge.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=bo(s,e.getCompare()):a=Os;const l=e.toString(),u={...this.indexSet_};u[l]=e;const c={...this.indexes_};return c[l]=a,new _n(c,u)}addToIndexes(e,n){const s=uo(this.indexes_,(i,r)=>{const o=ys(this.indexSet_,r);if(F(o,"Missing index implementation for "+r),i===Os)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(ge.Wrap);let u=l.getNext();for(;u;)u.name!==e.name&&a.push(u),u=l.getNext();return a.push(e),bo(a,o.getCompare())}else return Os;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new ge(e.name,a))),l.insert(e,e.node)}});return new _n(s,this.indexSet_)}removeFromIndexes(e,n){const s=uo(this.indexes_,i=>{if(i===Os)return i;{const r=n.get(e.name);return r?i.remove(new ge(e.name,r)):i}});return new _n(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _i;class J{static get EMPTY_NODE(){return _i||(_i=new J(new yt(Dc),null,_n.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&Cg(this.priorityNode_),this.children_.isEmpty()&&F(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||_i}updatePriority(e){return this.children_.isEmpty()?this:new J(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?_i:n}}getChild(e){const n=de(e);return n===null?this:this.getImmediateChild(n).getChild(Oe(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(F(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new ge(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?_i:this.priorityNode_;return new J(i,o,r)}}updateChild(e,n){const s=de(e);if(s===null)return n;{F(de(e)!==".priority"||zn(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(Oe(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(Be,(o,a)=>{n[o]=a.val(e),s++,r&&J.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+xg(this.getPriority().val())+":"),this.forEachChild(Be,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Xp(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new ge(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new ge(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new ge(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,ge.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,ge.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===Cr?-1:0}withIndex(e){if(e===js||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new J(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===js||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(Be),i=n.getIterator(Be);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===js?null:this.indexMap_.get(e.toString())}}J.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class dC extends J{constructor(){super(new yt(Dc),J.EMPTY_NODE,_n.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return J.EMPTY_NODE}isEmpty(){return!1}}const Cr=new dC;Object.defineProperties(ge,{MIN:{value:new ge(Js,J.EMPTY_NODE)},MAX:{value:new ge(Cs,Cr)}});bg.__EMPTY_NODE=J.EMPTY_NODE;et.__childrenNodeConstructor=J;oC(Cr);lC(Cr);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fC=!0;function Ve(t,e=null){if(t===null)return J.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),F(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new et(n,Ve(e))}if(!(t instanceof Array)&&fC){const n=[];let s=!1;if(st(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=Ve(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),n.push(new ge(o,l)))}}),n.length===0)return J.EMPTY_NODE;const r=bo(n,rC,o=>o.name,Dc);if(s){const o=bo(n,Be.getCompare());return new J(r,Ve(e),new _n({".priority":o},{".priority":Be}))}else return new J(r,Ve(e),_n.Default)}else{let n=J.EMPTY_NODE;return st(t,(s,i)=>{if(jt(t,s)&&s.substring(0,1)!=="."){const r=Ve(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(Ve(e))}}aC(Ve);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pC extends oa{constructor(e){super(),this.indexPath_=e,F(!pe(e)&&de(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?Is(e.name,n.name):r}makePost(e,n){const s=Ve(e),i=J.EMPTY_NODE.updateChild(this.indexPath_,s);return new ge(n,i)}maxPost(){const e=J.EMPTY_NODE.updateChild(this.indexPath_,Cr);return new ge(Cs,e)}toString(){return sr(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gC extends oa{compare(e,n){const s=e.node.compareTo(n.node);return s===0?Is(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return ge.MIN}maxPost(){return ge.MAX}makePost(e,n){const s=Ve(e);return new ge(n,s)}toString(){return".value"}}const mC=new gC;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ig(t){return{type:"value",snapshotNode:t}}function Xs(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function ir(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function rr(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function _C(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lc{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){F(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(ir(n,a)):F(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(Xs(n,s)):o.trackChildChange(rr(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(Be,(i,r)=>{n.hasChild(i)||s.trackChildChange(ir(i,r))}),n.isLeafNode()||n.forEachChild(Be,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(rr(i,r,o))}else s.trackChildChange(Xs(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?J.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class or{constructor(e){this.indexedFilter_=new Lc(e.getIndex()),this.index_=e.getIndex(),this.startPost_=or.getStartPost_(e),this.endPost_=or.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new ge(n,s))||(s=J.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=J.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(J.EMPTY_NODE);const r=this;return n.forEachChild(Be,(o,a)=>{r.matches(new ge(o,a))||(i=i.updateImmediateChild(o,J.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yC{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new or(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new ge(n,s))||(s=J.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=J.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=J.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(J.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,J.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(f,w)=>h(w,f)}else o=this.index_.getCompare();const a=e;F(a.numChildren()===this.limit_,"");const l=new ge(n,s),u=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),c=this.rangedFilter_.matches(l);if(a.hasChild(n)){const h=a.getImmediateChild(n);let f=i.getChildAfterChild(this.index_,u,this.reverse_);for(;f!=null&&(f.name===n||a.hasChild(f.name));)f=i.getChildAfterChild(this.index_,f,this.reverse_);const w=f==null?1:o(f,l);if(c&&!s.isEmpty()&&w>=0)return r!=null&&r.trackChildChange(rr(n,s,h)),a.updateImmediateChild(n,s);{r!=null&&r.trackChildChange(ir(n,h));const v=a.updateImmediateChild(n,J.EMPTY_NODE);return f!=null&&this.rangedFilter_.matches(f)?(r!=null&&r.trackChildChange(Xs(f.name,f.node)),v.updateImmediateChild(f.name,f.node)):v}}else return s.isEmpty()?e:c&&o(u,l)>=0?(r!=null&&(r.trackChildChange(ir(u.name,u.node)),r.trackChildChange(Xs(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(u.name,J.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fc{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Be}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return F(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return F(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Js}hasEnd(){return this.endSet_}getIndexEndValue(){return F(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return F(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:Cs}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return F(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Be}copy(){const e=new Fc;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function vC(t){return t.loadsAllData()?new Lc(t.getIndex()):t.hasLimit()?new yC(t):new or(t)}function Kh(t){const e={};if(t.isDefault())return e;let n;if(t.index_===Be?n="$priority":t.index_===mC?n="$value":t.index_===js?n="$key":(F(t.index_ instanceof pC,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Ze(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Ze(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Ze(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Ze(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Ze(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function Yh(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==Be&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xo extends _g{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(F(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=xr("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=xo.getListenId_(e,s),a={};this.listens_[o]=a;const l=Kh(e._queryParams);this.restRequest_(r+".json",l,(u,c)=>{let h=c;if(u===404&&(h=null,u=null),u===null&&this.onDataUpdate_(r,h,!1,s),ys(this.listens_,o)===a){let f;u?u===401?f="permission_denied":f="rest_error:"+u:f="ok",i(f,null)}})}unlisten(e,n){const s=xo.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Kh(e._queryParams),s=e._path.toString(),i=new Dt;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+ri(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Xi(a.responseText)}catch{pt("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&pt("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wC{constructor(){this.rootNode_=J.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Co(){return{value:null,children:new Map}}function ci(t,e,n){if(pe(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=de(e);t.children.has(s)||t.children.set(s,Co());const i=t.children.get(s);e=Oe(e),ci(i,e,n)}}function Nl(t,e){if(pe(e))return t.value=null,t.children.clear(),!0;if(t.value!==null){if(t.value.isLeafNode())return!1;{const n=t.value;return t.value=null,n.forEachChild(Be,(s,i)=>{ci(t,new Ae(s),i)}),Nl(t,e)}}else if(t.children.size>0){const n=de(e);return e=Oe(e),t.children.has(n)&&Nl(t.children.get(n),e)&&t.children.delete(n),t.children.size===0}else return!0}function Pl(t,e,n){t.value!==null?n(e,t.value):bC(t,(s,i)=>{const r=new Ae(e.toString()+"/"+s);Pl(i,r,n)})}function bC(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xC{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n={...e};return this.last_&&st(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qh=10*1e3,CC=30*1e3,EC=5*60*1e3;class SC{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new xC(e);const s=Qh+(CC-Qh)*Math.random();$i(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;st(e,(i,r)=>{r>0&&jt(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),$i(this.reportStats_.bind(this),Math.floor(Math.random()*2*EC))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $t;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})($t||($t={}));function $c(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Uc(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Bc(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eo{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=$t.ACK_USER_WRITE,this.source=$c()}operationForChild(e){if(pe(this.path)){if(this.affectedTree.value!=null)return F(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Ae(e));return new Eo(Ce(),n,this.revert)}}else return F(de(this.path)===e,"operationForChild called for unrelated child."),new Eo(Oe(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ar{constructor(e,n){this.source=e,this.path=n,this.type=$t.LISTEN_COMPLETE}operationForChild(e){return pe(this.path)?new ar(this.source,Ce()):new ar(this.source,Oe(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Es{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=$t.OVERWRITE}operationForChild(e){return pe(this.path)?new Es(this.source,Ce(),this.snap.getImmediateChild(e)):new Es(this.source,Oe(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zs{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=$t.MERGE}operationForChild(e){if(pe(this.path)){const n=this.children.subtree(new Ae(e));return n.isEmpty()?null:n.value?new Es(this.source,Ce(),n.value):new Zs(this.source,Ce(),n)}else return F(de(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Zs(this.source,Oe(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(pe(e))return this.isFullyInitialized()&&!this.filtered_;const n=de(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IC{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function TC(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(_C(o.childName,o.snapshotNode))}),yi(t,i,"child_removed",e,s,n),yi(t,i,"child_added",e,s,n),yi(t,i,"child_moved",r,s,n),yi(t,i,"child_changed",e,s,n),yi(t,i,"value",e,s,n),i}function yi(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,l)=>AC(t,a,l)),o.forEach(a=>{const l=kC(t,a,r);i.forEach(u=>{u.respondsTo(a.type)&&e.push(u.createEvent(l,t.query_))})})}function kC(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function AC(t,e,n){if(e.childName==null||n.childName==null)throw ii("Should only compare child_ events.");const s=new ge(e.childName,e.snapshotNode),i=new ge(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aa(t,e){return{eventCache:t,serverCache:e}}function Ui(t,e,n,s){return aa(new qn(e,n,s),t.serverCache)}function Tg(t,e,n,s){return aa(t.eventCache,new qn(e,n,s))}function So(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function Ss(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ya;const RC=()=>(Ya||(Ya=new yt(gx)),Ya);class Le{static fromObject(e){let n=new Le(null);return st(e,(s,i)=>{n=n.set(new Ae(s),i)}),n}constructor(e,n=RC()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:Ce(),value:this.value};if(pe(e))return null;{const s=de(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(Oe(e),n);return r!=null?{path:je(new Ae(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(pe(e))return this;{const n=de(e),s=this.children.get(n);return s!==null?s.subtree(Oe(e)):new Le(null)}}set(e,n){if(pe(e))return new Le(n,this.children);{const s=de(e),r=(this.children.get(s)||new Le(null)).set(Oe(e),n),o=this.children.insert(s,r);return new Le(this.value,o)}}remove(e){if(pe(e))return this.children.isEmpty()?new Le(null):new Le(null,this.children);{const n=de(e),s=this.children.get(n);if(s){const i=s.remove(Oe(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new Le(null):new Le(this.value,r)}else return this}}get(e){if(pe(e))return this.value;{const n=de(e),s=this.children.get(n);return s?s.get(Oe(e)):null}}setTree(e,n){if(pe(e))return n;{const s=de(e),r=(this.children.get(s)||new Le(null)).setTree(Oe(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new Le(this.value,o)}}fold(e){return this.fold_(Ce(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(je(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,Ce(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(pe(e))return null;{const r=de(e),o=this.children.get(r);return o?o.findOnPath_(Oe(e),je(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,Ce(),n)}foreachOnPath_(e,n,s){if(pe(e))return this;{this.value&&s(n,this.value);const i=de(e),r=this.children.get(i);return r?r.foreachOnPath_(Oe(e),je(n,i),s):new Le(null)}}foreach(e){this.foreach_(Ce(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(je(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wt{constructor(e){this.writeTree_=e}static empty(){return new Wt(new Le(null))}}function Bi(t,e,n){if(pe(e))return new Wt(new Le(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=dt(i,e);return r=r.updateChild(o,n),new Wt(t.writeTree_.set(i,r))}else{const i=new Le(n),r=t.writeTree_.setTree(e,i);return new Wt(r)}}}function Ol(t,e,n){let s=t;return st(n,(i,r)=>{s=Bi(s,je(e,i),r)}),s}function Jh(t,e){if(pe(e))return Wt.empty();{const n=t.writeTree_.setTree(e,new Le(null));return new Wt(n)}}function Ml(t,e){return Ts(t,e)!=null}function Ts(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(dt(n.path,e)):null}function Xh(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(Be,(s,i)=>{e.push(new ge(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new ge(s,i.value))}),e}function Bn(t,e){if(pe(e))return t;{const n=Ts(t,e);return n!=null?new Wt(new Le(n)):new Wt(t.writeTree_.subtree(e))}}function Dl(t){return t.writeTree_.isEmpty()}function ei(t,e){return kg(Ce(),t.writeTree_,e)}function kg(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(F(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=kg(je(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(je(t,".priority"),s)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function la(t,e){return Pg(e,t)}function NC(t,e,n,s,i){F(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Bi(t.visibleWrites,e,n)),t.lastWriteId=s}function PC(t,e,n,s){F(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=Ol(t.visibleWrites,e,n),t.lastWriteId=s}function OC(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function MC(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);F(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&DC(a,s.path)?i=!1:At(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return LC(t),!0;if(s.snap)t.visibleWrites=Jh(t.visibleWrites,s.path);else{const a=s.children;st(a,l=>{t.visibleWrites=Jh(t.visibleWrites,je(s.path,l))})}return!0}else return!1}function DC(t,e){if(t.snap)return At(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&At(je(t.path,n),e))return!0;return!1}function LC(t){t.visibleWrites=Ag(t.allWrites,FC,Ce()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function FC(t){return t.visible}function Ag(t,e,n){let s=Wt.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)At(n,o)?(a=dt(n,o),s=Bi(s,a,r.snap)):At(o,n)&&(a=dt(o,n),s=Bi(s,Ce(),r.snap.getChild(a)));else if(r.children){if(At(n,o))a=dt(n,o),s=Ol(s,a,r.children);else if(At(o,n))if(a=dt(o,n),pe(a))s=Ol(s,Ce(),r.children);else{const l=ys(r.children,de(a));if(l){const u=l.getChild(Oe(a));s=Bi(s,Ce(),u)}}}else throw ii("WriteRecord should have .snap or .children")}}return s}function Rg(t,e,n,s,i){if(!s&&!i){const r=Ts(t.visibleWrites,e);if(r!=null)return r;{const o=Bn(t.visibleWrites,e);if(Dl(o))return n;if(n==null&&!Ml(o,Ce()))return null;{const a=n||J.EMPTY_NODE;return ei(o,a)}}}else{const r=Bn(t.visibleWrites,e);if(!i&&Dl(r))return n;if(!i&&n==null&&!Ml(r,Ce()))return null;{const o=function(u){return(u.visible||i)&&(!s||!~s.indexOf(u.writeId))&&(At(u.path,e)||At(e,u.path))},a=Ag(t.allWrites,o,e),l=n||J.EMPTY_NODE;return ei(a,l)}}}function $C(t,e,n){let s=J.EMPTY_NODE;const i=Ts(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(Be,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=Bn(t.visibleWrites,e);return n.forEachChild(Be,(o,a)=>{const l=ei(Bn(r,new Ae(o)),a);s=s.updateImmediateChild(o,l)}),Xh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Bn(t.visibleWrites,e);return Xh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function UC(t,e,n,s,i){F(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=je(e,n);if(Ml(t.visibleWrites,r))return null;{const o=Bn(t.visibleWrites,r);return Dl(o)?i.getChild(n):ei(o,i.getChild(n))}}function BC(t,e,n,s){const i=je(e,n),r=Ts(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=Bn(t.visibleWrites,i);return ei(o,s.getNode().getImmediateChild(n))}else return null}function HC(t,e){return Ts(t.visibleWrites,e)}function WC(t,e,n,s,i,r,o){let a;const l=Bn(t.visibleWrites,e),u=Ts(l,Ce());if(u!=null)a=u;else if(n!=null)a=ei(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const c=[],h=o.getCompare(),f=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let w=f.getNext();for(;w&&c.length<i;)h(w,s)!==0&&c.push(w),w=f.getNext();return c}else return[]}function VC(){return{visibleWrites:Wt.empty(),allWrites:[],lastWriteId:-1}}function Io(t,e,n,s){return Rg(t.writeTree,t.treePath,e,n,s)}function Hc(t,e){return $C(t.writeTree,t.treePath,e)}function Zh(t,e,n,s){return UC(t.writeTree,t.treePath,e,n,s)}function To(t,e){return HC(t.writeTree,je(t.treePath,e))}function jC(t,e,n,s,i,r){return WC(t.writeTree,t.treePath,e,n,s,i,r)}function Wc(t,e,n){return BC(t.writeTree,t.treePath,e,n)}function Ng(t,e){return Pg(je(t.treePath,e),t.writeTree)}function Pg(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zC{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;F(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),F(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,rr(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,ir(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,Xs(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,rr(s,e.snapshotNode,i.oldSnap));else throw ii("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qC{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const Og=new qC;class Vc{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new qn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Wc(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Ss(this.viewCache_),r=jC(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GC(t){return{filter:t}}function KC(t,e){F(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),F(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function YC(t,e,n,s,i){const r=new zC;let o,a;if(n.type===$t.OVERWRITE){const u=n;u.source.fromUser?o=Ll(t,e,u.path,u.snap,s,i,r):(F(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered()&&!pe(u.path),o=ko(t,e,u.path,u.snap,s,i,a,r))}else if(n.type===$t.MERGE){const u=n;u.source.fromUser?o=JC(t,e,u.path,u.children,s,i,r):(F(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered(),o=Fl(t,e,u.path,u.children,s,i,a,r))}else if(n.type===$t.ACK_USER_WRITE){const u=n;u.revert?o=eE(t,e,u.path,s,i,r):o=XC(t,e,u.path,u.affectedTree,s,i,r)}else if(n.type===$t.LISTEN_COMPLETE)o=ZC(t,e,n.path,s,r);else throw ii("Unknown operation type: "+n.type);const l=r.getChanges();return QC(e,o,l),{viewCache:o,changes:l}}function QC(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=So(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(Ig(So(e)))}}function Mg(t,e,n,s,i,r){const o=e.eventCache;if(To(s,n)!=null)return e;{let a,l;if(pe(n))if(F(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const u=Ss(e),c=u instanceof J?u:J.EMPTY_NODE,h=Hc(s,c);a=t.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const u=Io(s,Ss(e));a=t.filter.updateFullNode(e.eventCache.getNode(),u,r)}else{const u=de(n);if(u===".priority"){F(zn(n)===1,"Can't have a priority with additional path components");const c=o.getNode();l=e.serverCache.getNode();const h=Zh(s,n,c,l);h!=null?a=t.filter.updatePriority(c,h):a=o.getNode()}else{const c=Oe(n);let h;if(o.isCompleteForChild(u)){l=e.serverCache.getNode();const f=Zh(s,n,o.getNode(),l);f!=null?h=o.getNode().getImmediateChild(u).updateChild(c,f):h=o.getNode().getImmediateChild(u)}else h=Wc(s,u,e.serverCache);h!=null?a=t.filter.updateChild(o.getNode(),u,h,c,i,r):a=o.getNode()}}return Ui(e,a,o.isFullyInitialized()||pe(n),t.filter.filtersNodes())}}function ko(t,e,n,s,i,r,o,a){const l=e.serverCache;let u;const c=o?t.filter:t.filter.getIndexedFilter();if(pe(n))u=c.updateFullNode(l.getNode(),s,null);else if(c.filtersNodes()&&!l.isFiltered()){const w=l.getNode().updateChild(n,s);u=c.updateFullNode(l.getNode(),w,null)}else{const w=de(n);if(!l.isCompleteForPath(n)&&zn(n)>1)return e;const y=Oe(n),b=l.getNode().getImmediateChild(w).updateChild(y,s);w===".priority"?u=c.updatePriority(l.getNode(),b):u=c.updateChild(l.getNode(),w,b,y,Og,null)}const h=Tg(e,u,l.isFullyInitialized()||pe(n),c.filtersNodes()),f=new Vc(i,h,r);return Mg(t,h,n,i,f,a)}function Ll(t,e,n,s,i,r,o){const a=e.eventCache;let l,u;const c=new Vc(i,e,r);if(pe(n))u=t.filter.updateFullNode(e.eventCache.getNode(),s,o),l=Ui(e,u,!0,t.filter.filtersNodes());else{const h=de(n);if(h===".priority")u=t.filter.updatePriority(e.eventCache.getNode(),s),l=Ui(e,u,a.isFullyInitialized(),a.isFiltered());else{const f=Oe(n),w=a.getNode().getImmediateChild(h);let y;if(pe(f))y=s;else{const v=c.getCompleteChild(h);v!=null?Pc(f)===".priority"&&v.getChild(vg(f)).isEmpty()?y=v:y=v.updateChild(f,s):y=J.EMPTY_NODE}if(w.equals(y))l=e;else{const v=t.filter.updateChild(a.getNode(),h,y,f,c,o);l=Ui(e,v,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function ed(t,e){return t.eventCache.isCompleteForChild(e)}function JC(t,e,n,s,i,r,o){let a=e;return s.foreach((l,u)=>{const c=je(n,l);ed(e,de(c))&&(a=Ll(t,a,c,u,i,r,o))}),s.foreach((l,u)=>{const c=je(n,l);ed(e,de(c))||(a=Ll(t,a,c,u,i,r,o))}),a}function td(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function Fl(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,u;pe(n)?u=s:u=new Le(null).setTree(n,s);const c=e.serverCache.getNode();return u.children.inorderTraversal((h,f)=>{if(c.hasChild(h)){const w=e.serverCache.getNode().getImmediateChild(h),y=td(t,w,f);l=ko(t,l,new Ae(h),y,i,r,o,a)}}),u.children.inorderTraversal((h,f)=>{const w=!e.serverCache.isCompleteForChild(h)&&f.value===null;if(!c.hasChild(h)&&!w){const y=e.serverCache.getNode().getImmediateChild(h),v=td(t,y,f);l=ko(t,l,new Ae(h),v,i,r,o,a)}}),l}function XC(t,e,n,s,i,r,o){if(To(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(pe(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return ko(t,e,n,l.getNode().getChild(n),i,r,a,o);if(pe(n)){let u=new Le(null);return l.getNode().forEachChild(js,(c,h)=>{u=u.set(new Ae(c),h)}),Fl(t,e,n,u,i,r,a,o)}else return e}else{let u=new Le(null);return s.foreach((c,h)=>{const f=je(n,c);l.isCompleteForPath(f)&&(u=u.set(c,l.getNode().getChild(f)))}),Fl(t,e,n,u,i,r,a,o)}}function ZC(t,e,n,s,i){const r=e.serverCache,o=Tg(e,r.getNode(),r.isFullyInitialized()||pe(n),r.isFiltered());return Mg(t,o,n,s,Og,i)}function eE(t,e,n,s,i,r){let o;if(To(s,n)!=null)return e;{const a=new Vc(s,e,i),l=e.eventCache.getNode();let u;if(pe(n)||de(n)===".priority"){let c;if(e.serverCache.isFullyInitialized())c=Io(s,Ss(e));else{const h=e.serverCache.getNode();F(h instanceof J,"serverChildren would be complete if leaf node"),c=Hc(s,h)}c=c,u=t.filter.updateFullNode(l,c,r)}else{const c=de(n);let h=Wc(s,c,e.serverCache);h==null&&e.serverCache.isCompleteForChild(c)&&(h=l.getImmediateChild(c)),h!=null?u=t.filter.updateChild(l,c,h,Oe(n),a,r):e.eventCache.getNode().hasChild(c)?u=t.filter.updateChild(l,c,J.EMPTY_NODE,Oe(n),a,r):u=l,u.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Io(s,Ss(e)),o.isLeafNode()&&(u=t.filter.updateFullNode(u,o,r)))}return o=e.serverCache.isFullyInitialized()||To(s,Ce())!=null,Ui(e,u,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tE{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new Lc(s.getIndex()),r=vC(s);this.processor_=GC(r);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(J.EMPTY_NODE,o.getNode(),null),u=r.updateFullNode(J.EMPTY_NODE,a.getNode(),null),c=new qn(l,o.isFullyInitialized(),i.filtersNodes()),h=new qn(u,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=aa(h,c),this.eventGenerator_=new IC(this.query_)}get query(){return this.query_}}function nE(t){return t.viewCache_.serverCache.getNode()}function sE(t){return So(t.viewCache_)}function iE(t,e){const n=Ss(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!pe(e)&&!n.getImmediateChild(de(e)).isEmpty())?n.getChild(e):null}function nd(t){return t.eventRegistrations_.length===0}function rE(t,e){t.eventRegistrations_.push(e)}function sd(t,e,n){const s=[];if(n){F(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function id(t,e,n,s){e.type===$t.MERGE&&e.source.queryId!==null&&(F(Ss(t.viewCache_),"We should always have a full cache before handling merges"),F(So(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=YC(t.processor_,i,e,n,s);return KC(t.processor_,r.viewCache),F(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,Dg(t,r.changes,r.viewCache.eventCache.getNode(),null)}function oE(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(Be,(r,o)=>{s.push(Xs(r,o))}),n.isFullyInitialized()&&s.push(Ig(n.getNode())),Dg(t,s,n.getNode(),e)}function Dg(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return TC(t.eventGenerator_,e,n,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ao;class Lg{constructor(){this.views=new Map}}function aE(t){F(!Ao,"__referenceConstructor has already been defined"),Ao=t}function lE(){return F(Ao,"Reference.ts has not been loaded"),Ao}function cE(t){return t.views.size===0}function jc(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return F(r!=null,"SyncTree gave us an op for an invalid query."),id(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(id(o,e,n,s));return r}}function Fg(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=Io(n,i?s:null),l=!1;a?l=!0:s instanceof J?(a=Hc(n,s),l=!1):(a=J.EMPTY_NODE,l=!1);const u=aa(new qn(a,l,!1),new qn(s,i,!1));return new tE(e,u)}return o}function uE(t,e,n,s,i,r){const o=Fg(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),rE(o,n),oE(o,n)}function hE(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=Gn(t);if(i==="default")for(const[l,u]of t.views.entries())o=o.concat(sd(u,n,s)),nd(u)&&(t.views.delete(l),u.query._queryParams.loadsAllData()||r.push(u.query));else{const l=t.views.get(i);l&&(o=o.concat(sd(l,n,s)),nd(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!Gn(t)&&r.push(new(lE())(e._repo,e._path)),{removed:r,events:o}}function $g(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Hn(t,e){let n=null;for(const s of t.views.values())n=n||iE(s,e);return n}function Ug(t,e){if(e._queryParams.loadsAllData())return ca(t);{const s=e._queryIdentifier;return t.views.get(s)}}function Bg(t,e){return Ug(t,e)!=null}function Gn(t){return ca(t)!=null}function ca(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ro;function dE(t){F(!Ro,"__referenceConstructor has already been defined"),Ro=t}function fE(){return F(Ro,"Reference.ts has not been loaded"),Ro}let pE=1;class rd{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Le(null),this.pendingWriteTree_=VC(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function zc(t,e,n,s,i){return NC(t.pendingWriteTree_,e,n,s,i),i?ui(t,new Es($c(),e,n)):[]}function gE(t,e,n,s){PC(t.pendingWriteTree_,e,n,s);const i=Le.fromObject(n);return ui(t,new Zs($c(),e,i))}function Mn(t,e,n=!1){const s=OC(t.pendingWriteTree_,e);if(MC(t.pendingWriteTree_,e)){let r=new Le(null);return s.snap!=null?r=r.set(Ce(),!0):st(s.children,o=>{r=r.set(new Ae(o),!0)}),ui(t,new Eo(s.path,r,n))}else return[]}function Er(t,e,n){return ui(t,new Es(Uc(),e,n))}function mE(t,e,n){const s=Le.fromObject(n);return ui(t,new Zs(Uc(),e,s))}function _E(t,e){return ui(t,new ar(Uc(),e))}function yE(t,e,n){const s=qc(t,n);if(s){const i=Gc(s),r=i.path,o=i.queryId,a=dt(r,e),l=new ar(Bc(o),a);return Kc(t,r,l)}else return[]}function No(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||Bg(o,e))){const l=hE(o,e,n,s);cE(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const u=l.removed;if(a=l.events,!i){const c=u.findIndex(f=>f._queryParams.loadsAllData())!==-1,h=t.syncPointTree_.findOnPath(r,(f,w)=>Gn(w));if(c&&!h){const f=t.syncPointTree_.subtree(r);if(!f.isEmpty()){const w=bE(f);for(let y=0;y<w.length;++y){const v=w[y],b=v.query,P=jg(t,v);t.listenProvider_.startListening(Hi(b),lr(t,b),P.hashFn,P.onComplete)}}}!h&&u.length>0&&!s&&(c?t.listenProvider_.stopListening(Hi(e),null):u.forEach(f=>{const w=t.queryToTagMap.get(ha(f));t.listenProvider_.stopListening(Hi(f),w)}))}xE(t,u)}return a}function Hg(t,e,n,s){const i=qc(t,s);if(i!=null){const r=Gc(i),o=r.path,a=r.queryId,l=dt(o,e),u=new Es(Bc(a),l,n);return Kc(t,o,u)}else return[]}function vE(t,e,n,s){const i=qc(t,s);if(i){const r=Gc(i),o=r.path,a=r.queryId,l=dt(o,e),u=Le.fromObject(n),c=new Zs(Bc(a),l,u);return Kc(t,o,c)}else return[]}function $l(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(f,w)=>{const y=dt(f,i);r=r||Hn(w,y),o=o||Gn(w)});let a=t.syncPointTree_.get(i);a?(o=o||Gn(a),r=r||Hn(a,Ce())):(a=new Lg,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=J.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((w,y)=>{const v=Hn(y,Ce());v&&(r=r.updateImmediateChild(w,v))}));const u=Bg(a,e);if(!u&&!e._queryParams.loadsAllData()){const f=ha(e);F(!t.queryToTagMap.has(f),"View does not exist, but we have a tag");const w=CE();t.queryToTagMap.set(f,w),t.tagToQueryMap.set(w,f)}const c=la(t.pendingWriteTree_,i);let h=uE(a,e,n,c,r,l);if(!u&&!o&&!s){const f=Ug(a,e);h=h.concat(EE(t,e,f))}return h}function ua(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=dt(o,e),u=Hn(a,l);if(u)return u});return Rg(i,e,r,n,!0)}function wE(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(u,c)=>{const h=dt(u,n);s=s||Hn(c,h)});let i=t.syncPointTree_.get(n);i?s=s||Hn(i,Ce()):(i=new Lg,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new qn(s,!0,!1):null,a=la(t.pendingWriteTree_,e._path),l=Fg(i,e,a,r?o.getNode():J.EMPTY_NODE,r);return sE(l)}function ui(t,e){return Wg(e,t.syncPointTree_,null,la(t.pendingWriteTree_,Ce()))}function Wg(t,e,n,s){if(pe(t.path))return Vg(t,e,n,s);{const i=e.get(Ce());n==null&&i!=null&&(n=Hn(i,Ce()));let r=[];const o=de(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const u=n?n.getImmediateChild(o):null,c=Ng(s,o);r=r.concat(Wg(a,l,u,c))}return i&&(r=r.concat(jc(i,t,s,n))),r}}function Vg(t,e,n,s){const i=e.get(Ce());n==null&&i!=null&&(n=Hn(i,Ce()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,u=Ng(s,o),c=t.operationForChild(o);c&&(r=r.concat(Vg(c,a,l,u)))}),i&&(r=r.concat(jc(i,t,s,n))),r}function jg(t,e){const n=e.query,s=lr(t,n);return{hashFn:()=>(nE(e)||J.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?yE(t,n._path,s):_E(t,n._path);{const r=SE(i,n);return No(t,n,null,r)}}}}function lr(t,e){const n=ha(e);return t.queryToTagMap.get(n)}function ha(t){return t._path.toString()+"$"+t._queryIdentifier}function qc(t,e){return t.tagToQueryMap.get(e)}function Gc(t){const e=t.indexOf("$");return F(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Ae(t.substr(0,e))}}function Kc(t,e,n){const s=t.syncPointTree_.get(e);F(s,"Missing sync point for query tag that we're tracking");const i=la(t.pendingWriteTree_,e);return jc(s,n,i,null)}function bE(t){return t.fold((e,n,s)=>{if(n&&Gn(n))return[ca(n)];{let i=[];return n&&(i=$g(n)),st(s,(r,o)=>{i=i.concat(o)}),i}})}function Hi(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(fE())(t._repo,t._path):t}function xE(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=ha(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function CE(){return pE++}function EE(t,e,n){const s=e._path,i=lr(t,e),r=jg(t,n),o=t.listenProvider_.startListening(Hi(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)F(!Gn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((u,c,h)=>{if(!pe(u)&&c&&Gn(c))return[ca(c).query];{let f=[];return c&&(f=f.concat($g(c).map(w=>w.query))),st(h,(w,y)=>{f=f.concat(y)}),f}});for(let u=0;u<l.length;++u){const c=l[u];t.listenProvider_.stopListening(Hi(c),lr(t,c))}}return o}function SE(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yc{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Yc(n)}node(){return this.node_}}class Qc{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=je(this.path_,e);return new Qc(this.syncTree_,n)}node(){return ua(this.syncTree_,this.path_)}}const IE=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},od=function(t,e,n){if(!t||typeof t!="object")return t;if(F(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return TE(t[".sv"],e,n);if(typeof t[".sv"]=="object")return kE(t[".sv"],e);F(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},TE=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:F(!1,"Unexpected server value: "+t)}},kE=function(t,e,n){t.hasOwnProperty("increment")||F(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&F(!1,"Unexpected increment value: "+s);const i=e.node();if(F(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},zg=function(t,e,n,s){return Xc(e,new Qc(n,t),s)},Jc=function(t,e,n){return Xc(t,new Yc(e),n)};function Xc(t,e,n){const s=t.getPriority().val(),i=od(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=od(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new et(a,Ve(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new et(i))),o.forEachChild(Be,(a,l)=>{const u=Xc(l,e.getImmediateChild(a),n);u!==l&&(r=r.updateImmediateChild(a,u))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zc{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function da(t,e){let n=e instanceof Ae?e:new Ae(e),s=t,i=de(n);for(;i!==null;){const r=ys(s.node.children,i)||{children:{},childCount:0};s=new Zc(i,s,r),n=Oe(n),i=de(n)}return s}function ks(t){return t.node.value}function eu(t,e){t.node.value=e,Ul(t)}function qg(t){return t.node.childCount>0}function AE(t){return ks(t)===void 0&&!qg(t)}function fa(t,e){st(t.node.children,(n,s)=>{e(new Zc(n,t,s))})}function Gg(t,e,n,s){n&&e(t),fa(t,i=>{Gg(i,e,!0)})}function RE(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function Sr(t){return new Ae(t.parent===null?t.name:Sr(t.parent)+"/"+t.name)}function Ul(t){t.parent!==null&&NE(t.parent,t.name,t)}function NE(t,e,n){const s=AE(n),i=jt(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,Ul(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,Ul(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PE=/[\[\].#$\/\u0000-\u001F\u007F]/,OE=/[\[\].#$\u0000-\u001F\u007F]/,Qa=10*1024*1024,tu=function(t){return typeof t=="string"&&t.length!==0&&!PE.test(t)},Kg=function(t){return typeof t=="string"&&t.length!==0&&!OE.test(t)},ME=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),Kg(t)},nu=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!ra(t)||t&&typeof t=="object"&&jt(t,".sv")},Po=function(t,e,n,s){s&&e===void 0||Ir(Ks(t,"value"),e,n)},Ir=function(t,e,n){const s=n instanceof Ae?new Jx(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+os(s));if(typeof e=="function")throw new Error(t+"contains a function "+os(s)+" with contents = "+e.toString());if(ra(e))throw new Error(t+"contains "+e.toString()+" "+os(s));if(typeof e=="string"&&e.length>Qa/3&&ea(e)>Qa)throw new Error(t+"contains a string greater than "+Qa+" utf8 bytes "+os(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(st(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!tu(o)))throw new Error(t+" contains an invalid key ("+o+") "+os(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);Xx(s,o),Ir(t,a,s),Zx(s)}),i&&r)throw new Error(t+' contains ".value" child '+os(s)+" in addition to actual children.")}},DE=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=sr(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!tu(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(Qx);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&At(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},Yg=function(t,e,n,s){const i=Ks(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];st(e,(o,a)=>{const l=new Ae(o);if(Ir(i,a,je(n,l)),Pc(l)===".priority"&&!nu(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),DE(i,r)},LE=function(t,e,n){if(ra(e))throw new Error(Ks(t,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!nu(e))throw new Error(Ks(t,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},Qg=function(t,e,n,s){if(!Kg(n))throw new Error(Ks(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},FE=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Qg(t,e,n)},Dn=function(t,e){if(de(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},$E=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!tu(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!ME(n))throw new Error(Ks(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UE{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function pa(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!Oc(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function Jg(t,e,n){pa(t,n),Xg(t,s=>Oc(s,e))}function It(t,e,n){pa(t,n),Xg(t,s=>At(s,e)||At(e,s))}function Xg(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(BE(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function BE(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();Fi&&nt("event: "+n.toString()),li(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HE="repo_interrupt",WE=25;class VE{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new UE,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Co(),this.transactionQueueTree_=new Zc,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function jE(t,e,n){if(t.stats_=Rc(t.repoInfo_),t.forceRestClient_||bx())t.server_=new xo(t.repoInfo_,(s,i,r,o)=>{ad(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>ld(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Ze(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new vn(t.repoInfo_,e,(s,i,r,o)=>{ad(t,s,i,r,o)},s=>{ld(t,s)},s=>{zE(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=Ix(t.repoInfo_,()=>new SC(t.stats_,t.server_)),t.infoData_=new wC,t.infoSyncTree_=new rd({startListening:(s,i,r,o)=>{let a=[];const l=t.infoData_.getNode(s._path);return l.isEmpty()||(a=Er(t.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),su(t,"connected",!1),t.serverSyncTree_=new rd({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,l)=>{const u=o(a,l);It(t.eventQueue_,s._path,u)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function Zg(t){const n=t.infoData_.getNode(new Ae(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function Tr(t){return IE({timestamp:Zg(t)})}function ad(t,e,n,s,i){t.dataUpdateCount++;const r=new Ae(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const l=uo(n,u=>Ve(u));o=vE(t.serverSyncTree_,r,l,i)}else{const l=Ve(n);o=Hg(t.serverSyncTree_,r,l,i)}else if(s){const l=uo(n,u=>Ve(u));o=mE(t.serverSyncTree_,r,l)}else{const l=Ve(n);o=Er(t.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=ti(t,r)),It(t.eventQueue_,a,o)}function ld(t,e){su(t,"connected",e),e===!1&&YE(t)}function zE(t,e){st(e,(n,s)=>{su(t,n,s)})}function su(t,e,n){const s=new Ae("/.info/"+e),i=Ve(n);t.infoData_.updateSnapshot(s,i);const r=Er(t.infoSyncTree_,s,i);It(t.eventQueue_,s,r)}function ga(t){return t.nextWriteId_++}function qE(t,e,n){const s=wE(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=Ve(i).withIndex(e._queryParams.getIndex());$l(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=Er(t.serverSyncTree_,e._path,r);else{const a=lr(t.serverSyncTree_,e);o=Hg(t.serverSyncTree_,e._path,r,a)}return It(t.eventQueue_,e._path,o),No(t.serverSyncTree_,e,n,null,!0),r},i=>(hi(t,"get for query "+Ze(e)+" failed: "+i),Promise.reject(new Error(i))))}function GE(t,e,n,s,i){hi(t,"set",{path:e.toString(),value:n,priority:s});const r=Tr(t),o=Ve(n,s),a=ua(t.serverSyncTree_,e),l=Jc(o,a,r),u=ga(t),c=zc(t.serverSyncTree_,e,l,u,!0);pa(t.eventQueue_,c),t.server_.put(e.toString(),o.val(!0),(f,w)=>{const y=f==="ok";y||pt("set at "+e+" failed: "+f);const v=Mn(t.serverSyncTree_,u,!y);It(t.eventQueue_,e,v),Kn(t,i,f,w)});const h=ru(t,e);ti(t,h),It(t.eventQueue_,h,[])}function KE(t,e,n,s){hi(t,"update",{path:e.toString(),value:n});let i=!0;const r=Tr(t),o={};if(st(n,(a,l)=>{i=!1,o[a]=zg(je(e,a),Ve(l),t.serverSyncTree_,r)}),i)nt("update() called with empty data.  Don't do anything."),Kn(t,s,"ok",void 0);else{const a=ga(t),l=gE(t.serverSyncTree_,e,o,a);pa(t.eventQueue_,l),t.server_.merge(e.toString(),n,(u,c)=>{const h=u==="ok";h||pt("update at "+e+" failed: "+u);const f=Mn(t.serverSyncTree_,a,!h),w=f.length>0?ti(t,e):e;It(t.eventQueue_,w,f),Kn(t,s,u,c)}),st(n,u=>{const c=ru(t,je(e,u));ti(t,c)}),It(t.eventQueue_,e,[])}}function YE(t){hi(t,"onDisconnectEvents");const e=Tr(t),n=Co();Pl(t.onDisconnect_,Ce(),(i,r)=>{const o=zg(i,r,t.serverSyncTree_,e);ci(n,i,o)});let s=[];Pl(n,Ce(),(i,r)=>{s=s.concat(Er(t.serverSyncTree_,i,r));const o=ru(t,i);ti(t,o)}),t.onDisconnect_=Co(),It(t.eventQueue_,Ce(),s)}function QE(t,e,n){t.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&Nl(t.onDisconnect_,e),Kn(t,n,s,i)})}function cd(t,e,n,s){const i=Ve(n);t.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&ci(t.onDisconnect_,e,i),Kn(t,s,r,o)})}function JE(t,e,n,s,i){const r=Ve(n,s);t.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&ci(t.onDisconnect_,e,r),Kn(t,i,o,a)})}function XE(t,e,n,s){if(co(n)){nt("onDisconnect().update() called with empty data.  Don't do anything."),Kn(t,s,"ok",void 0);return}t.server_.onDisconnectMerge(e.toString(),n,(i,r)=>{i==="ok"&&st(n,(o,a)=>{const l=Ve(a);ci(t.onDisconnect_,je(e,o),l)}),Kn(t,s,i,r)})}function ZE(t,e,n){let s;de(e._path)===".info"?s=$l(t.infoSyncTree_,e,n):s=$l(t.serverSyncTree_,e,n),Jg(t.eventQueue_,e._path,s)}function ud(t,e,n){let s;de(e._path)===".info"?s=No(t.infoSyncTree_,e,n):s=No(t.serverSyncTree_,e,n),Jg(t.eventQueue_,e._path,s)}function eS(t){t.persistentConnection_&&t.persistentConnection_.interrupt(HE)}function hi(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),nt(n,...e)}function Kn(t,e,n,s){e&&li(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function tS(t,e,n,s,i,r){hi(t,"transaction on "+e);const o={path:e,update:n,onComplete:s,status:null,order:Jp(),applyLocally:r,retryCount:0,unwatcher:i,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=iu(t,e,void 0);o.currentInputSnapshot=a;const l=o.update(a.val());if(l===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{Ir("transaction failed: Data returned ",l,o.path),o.status=0;const u=da(t.transactionQueueTree_,e),c=ks(u)||[];c.push(o),eu(u,c);let h;typeof l=="object"&&l!==null&&jt(l,".priority")?(h=ys(l,".priority"),F(nu(h),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):h=(ua(t.serverSyncTree_,e)||J.EMPTY_NODE).getPriority().val();const f=Tr(t),w=Ve(l,h),y=Jc(w,a,f);o.currentOutputSnapshotRaw=w,o.currentOutputSnapshotResolved=y,o.currentWriteId=ga(t);const v=zc(t.serverSyncTree_,e,y,o.currentWriteId,o.applyLocally);It(t.eventQueue_,e,v),ma(t,t.transactionQueueTree_)}}function iu(t,e,n){return ua(t.serverSyncTree_,e,n)||J.EMPTY_NODE}function ma(t,e=t.transactionQueueTree_){if(e||_a(t,e),ks(e)){const n=tm(t,e);F(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&nS(t,Sr(e),n)}else qg(e)&&fa(e,n=>{ma(t,n)})}function nS(t,e,n){const s=n.map(u=>u.currentWriteId),i=iu(t,e,s);let r=i;const o=i.hash();for(let u=0;u<n.length;u++){const c=n[u];F(c.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),c.status=1,c.retryCount++;const h=dt(e,c.path);r=r.updateChild(h,c.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;t.server_.put(l.toString(),a,u=>{hi(t,"transaction put response",{path:l.toString(),status:u});let c=[];if(u==="ok"){const h=[];for(let f=0;f<n.length;f++)n[f].status=2,c=c.concat(Mn(t.serverSyncTree_,n[f].currentWriteId)),n[f].onComplete&&h.push(()=>n[f].onComplete(null,!0,n[f].currentOutputSnapshotResolved)),n[f].unwatcher();_a(t,da(t.transactionQueueTree_,e)),ma(t,t.transactionQueueTree_),It(t.eventQueue_,e,c);for(let f=0;f<h.length;f++)li(h[f])}else{if(u==="datastale")for(let h=0;h<n.length;h++)n[h].status===3?n[h].status=4:n[h].status=0;else{pt("transaction at "+l.toString()+" failed: "+u);for(let h=0;h<n.length;h++)n[h].status=4,n[h].abortReason=u}ti(t,e)}},o)}function ti(t,e){const n=em(t,e),s=Sr(n),i=tm(t,n);return sS(t,i,s),s}function sS(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],u=dt(n,l.path);let c=!1,h;if(F(u!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)c=!0,h=l.abortReason,i=i.concat(Mn(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=WE)c=!0,h="maxretry",i=i.concat(Mn(t.serverSyncTree_,l.currentWriteId,!0));else{const f=iu(t,l.path,o);l.currentInputSnapshot=f;const w=e[a].update(f.val());if(w!==void 0){Ir("transaction failed: Data returned ",w,l.path);let y=Ve(w);typeof w=="object"&&w!=null&&jt(w,".priority")||(y=y.updatePriority(f.getPriority()));const b=l.currentWriteId,P=Tr(t),k=Jc(y,f,P);l.currentOutputSnapshotRaw=y,l.currentOutputSnapshotResolved=k,l.currentWriteId=ga(t),o.splice(o.indexOf(b),1),i=i.concat(zc(t.serverSyncTree_,l.path,k,l.currentWriteId,l.applyLocally)),i=i.concat(Mn(t.serverSyncTree_,b,!0))}else c=!0,h="nodata",i=i.concat(Mn(t.serverSyncTree_,l.currentWriteId,!0))}It(t.eventQueue_,n,i),i=[],c&&(e[a].status=2,function(f){setTimeout(f,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(h),!1,null))))}_a(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)li(s[a]);ma(t,t.transactionQueueTree_)}function em(t,e){let n,s=t.transactionQueueTree_;for(n=de(e);n!==null&&ks(s)===void 0;)s=da(s,n),e=Oe(e),n=de(e);return s}function tm(t,e){const n=[];return nm(t,e,n),n.sort((s,i)=>s.order-i.order),n}function nm(t,e,n){const s=ks(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);fa(e,i=>{nm(t,i,n)})}function _a(t,e){const n=ks(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,eu(e,n.length>0?n:void 0)}fa(e,s=>{_a(t,s)})}function ru(t,e){const n=Sr(em(t,e)),s=da(t.transactionQueueTree_,e);return RE(s,i=>{Ja(t,i)}),Ja(t,s),Gg(s,i=>{Ja(t,i)}),n}function Ja(t,e){const n=ks(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3?(F(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):n[o].status===1?(F(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(F(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Mn(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?eu(e,void 0):n.length=r+1,It(t.eventQueue_,Sr(e),i);for(let o=0;o<s.length;o++)li(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iS(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function rS(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):pt(`Invalid query segment '${n}' in query '${t}'`)}return e}const hd=function(t,e){const n=oS(t),s=n.namespace;n.domain==="firebase.com"&&wn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&wn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||fx();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new ug(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Ae(n.pathString)}},oS=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",l=443;if(typeof t=="string"){let u=t.indexOf("//");u>=0&&(a=t.substring(0,u-1),t=t.substring(u+2));let c=t.indexOf("/");c===-1&&(c=t.length);let h=t.indexOf("?");h===-1&&(h=t.length),e=t.substring(0,Math.min(c,h)),c<h&&(i=iS(t.substring(c,h)));const f=rS(t.substring(Math.min(t.length,h)));u=e.indexOf(":"),u>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(u+1),10)):u=e.length;const w=e.slice(0,u);if(w.toLowerCase()==="localhost")n="localhost";else if(w.split(".").length<=2)n=w;else{const y=e.indexOf(".");s=e.substring(0,y).toLowerCase(),n=e.substring(y+1),r=s}"ns"in f&&(r=f.ns)}return{host:e,port:l,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dd="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",aS=function(){let t=0;const e=[];return function(n){const s=n===t;t=n;let i;const r=new Array(8);for(i=7;i>=0;i--)r[i]=dd.charAt(n%64),n=Math.floor(n/64);F(n===0,"Cannot push at time == 0");let o=r.join("");if(s){for(i=11;i>=0&&e[i]===63;i--)e[i]=0;e[i]++}else for(i=0;i<12;i++)e[i]=Math.floor(Math.random()*64);for(i=0;i<12;i++)o+=dd.charAt(e[i]);return F(o.length===20,"nextPushId: Length should be 20."),o}}();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lS{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Ze(this.snapshot.exportVal())}}class cS{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sm{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return F(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uS{constructor(e,n){this._repo=e,this._path=n}cancel(){const e=new Dt;return QE(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){Dn("OnDisconnect.remove",this._path);const e=new Dt;return cd(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){Dn("OnDisconnect.set",this._path),Po("OnDisconnect.set",e,this._path,!1);const n=new Dt;return cd(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}setWithPriority(e,n){Dn("OnDisconnect.setWithPriority",this._path),Po("OnDisconnect.setWithPriority",e,this._path,!1),LE("OnDisconnect.setWithPriority",n);const s=new Dt;return JE(this._repo,this._path,e,n,s.wrapCallback(()=>{})),s.promise}update(e){Dn("OnDisconnect.update",this._path),Yg("OnDisconnect.update",e,this._path);const n=new Dt;return XE(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ou{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return pe(this._path)?null:Pc(this._path)}get ref(){return new rn(this._repo,this._path)}get _queryIdentifier(){const e=Yh(this._queryParams),n=kc(e);return n==="{}"?"default":n}get _queryObject(){return Yh(this._queryParams)}isEqual(e){if(e=lt(e),!(e instanceof ou))return!1;const n=this._repo===e._repo,s=Oc(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+Yx(this._path)}}class rn extends ou{constructor(e,n){super(e,n,new Fc,!1)}get parent(){const e=vg(this._path);return e===null?null:new rn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class ni{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Ae(e),s=cr(this.ref,e);return new ni(this._node.getChild(n),s,Be)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new ni(i,cr(this.ref,s),Be)))}hasChild(e){const n=new Ae(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Nn(t,e){return t=lt(t),t._checkNotDeleted("ref"),e!==void 0?cr(t._root,e):t._root}function cr(t,e){return t=lt(t),de(t._path)===null?FE("child","path",e):Qg("child","path",e),new rn(t._repo,je(t._path,e))}function fd(t){return t=lt(t),new uS(t._repo,t._path)}function pd(t,e){t=lt(t),Dn("push",t._path),Po("push",e,t._path,!0);const n=Zg(t._repo),s=aS(n),i=cr(t,s),r=cr(t,s);let o;return o=Promise.resolve(r),i.then=o.then.bind(o),i.catch=o.then.bind(o,void 0),i}function gd(t){return Dn("remove",t._path),un(t,null)}function un(t,e){t=lt(t),Dn("set",t._path),Po("set",e,t._path,!1);const n=new Dt;return GE(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function ns(t,e){Yg("update",e,t._path);const n=new Dt;return KE(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function Gr(t){t=lt(t);const e=new sm(()=>{}),n=new ya(e);return qE(t._repo,t,n).then(s=>new ni(s,new rn(t._repo,t._path),t._queryParams.getIndex()))}class ya{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new lS("value",this,new ni(e.snapshotNode,new rn(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new cS(this,e,n):null}matches(e){return e instanceof ya?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function hS(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=n,u=(c,h)=>{ud(t._repo,t,a),l(c,h)};u.userCallback=n.userCallback,u.context=n.context,n=u}const o=new sm(n,r||void 0),a=new ya(o);return ZE(t._repo,t,a),()=>ud(t._repo,t,a)}function Bl(t,e,n,s){return hS(t,"value",e,n,s)}aE(rn);dE(rn);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dS="FIREBASE_DATABASE_EMULATOR_HOST",Hl={};let fS=!1;function pS(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=mr(r);t.repoInfo_=new ug(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function gS(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||wn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),nt("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=hd(r,i),a=o.repoInfo,l;typeof process<"u"&&Nh&&(l=Nh[dS]),l?(r=`http://${l}?ns=${a.namespace}`,o=hd(r,i),a=o.repoInfo):o.repoInfo.secure;const u=new Cx(t.name,t.options,e);$E("Invalid Firebase Database URL",o),pe(o.path)||wn("Database URL must point to the root of a Firebase Database (not including a child path).");const c=_S(a,t,u,new xx(t,n));return new yS(c,t)}function mS(t,e){const n=Hl[e];(!n||n[t.key]!==t)&&wn(`Database ${e}(${t.repoInfo_}) has already been deleted.`),eS(t),delete n[t.key]}function _S(t,e,n,s){let i=Hl[e.name];i||(i={},Hl[e.name]=i);let r=i[t.toURLString()];return r&&wn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new VE(t,fS,n,s),i[t.toURLString()]=r,r}class yS{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(jE(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new rn(this._repo,Ce())),this._rootInternal}_delete(){return this._rootInternal!==null&&(mS(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&wn("Cannot call "+e+" on a deleted database.")}}function vS(t=dp(),e){const n=vc(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Tv("database");s&&wS(n,...s)}return n}function wS(t,e,n,s={}){t=lt(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&vs(s,r.repoInfo_.emulatorOptions))return;wn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&wn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new qr(qr.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:kv(s.mockUserToken,t.app.options.projectId);o=new qr(a)}mr(e)&&lp(e),pS(r,i,s,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bS(t){lx(oi),Ys(new ws("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return gS(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),$n(Ph,Oh,t),$n(Ph,Oh,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xS{constructor(e,n){this.committed=e,this.snapshot=n}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function Xa(t,e,n){if(t=lt(t),Dn("Reference.transaction",t._path),t.key===".length"||t.key===".keys")throw"Reference.transaction failed: "+t.key+" is a read-only object.";const s=!0,i=new Dt,r=(a,l,u)=>{let c=null;a?i.reject(a):(c=new ni(u,new rn(t._repo,t._path),Be),i.resolve(new xS(l,c)))},o=Bl(t,()=>{});return tS(t._repo,t._path,e,r,o,s),i.promise}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */vn.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};vn.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};bS();const CS={apiKey:"AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs",authDomain:"guessmynum.firebaseapp.com",databaseURL:"https://guessmynum-default-rtdb.firebaseio.com",projectId:"guessmynum",storageBucket:"guessmynum.firebasestorage.app",messagingSenderId:"738422329905",appId:"1:738422329905:web:ba1ca8b849ec4c9b6ebb10"},Kr="mindmatchRooms",Oo="mindmatchIndex",ES=12*60*60*1e3;function SS(t,{now:e=Date.now(),ttlMs:n,limit:s=25,keep:i=[]}={}){if(!t||typeof t!="object")return[];const r=new Set(i);return Object.entries(t).filter(([o,a])=>{if(r.has(o))return!1;const l=Number(a==null?void 0:a.at);return!Number.isFinite(l)||l<=0?!0:e-l>n}).sort((o,a)=>{var l,u;return(Number((l=o[1])==null?void 0:l.at)||0)-(Number((u=a[1])==null?void 0:u.at)||0)}).slice(0,s).map(([o])=>o)}const Wl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",au=6;function IS(t=Math.random){let e="";for(let n=0;n<au;n++)e+=Wl[Math.floor(t()*Wl.length)];return e}function md(t){return typeof t!="string"||t.length!==au?!1:[...t].every(e=>Wl.includes(e))}function TS(t){return String(t??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,au)}function vi(t={}){return Object.entries(t).map(([e,n])=>({uid:e,joinedAt:(n==null?void 0:n.joinedAt)??0})).sort((e,n)=>e.joinedAt-n.joinedAt||(e.uid<n.uid?-1:1)).map(e=>e.uid)}const kS=15e3;function _d(t={},e){if(!e)return!0;const n=t[e];return!n||n.online===!1}function im(t={},e=[],n){return e.find(s=>s!==n&&t[s]&&t[s].online!==!1)??null}const Za={rounds:Xo,answerSeconds:0};let Ur=null,el=null;function rm(){Ur||(Ur=Vw()[0]??hp(CS));const t=ax(Ur);return el||(el=new Promise((e,n)=>{const s=zb(t,i=>{i&&(s(),e(i.uid))});Ub(t).catch(()=>{s(),n(new Xe("no-auth","Could not sign in. Anonymous sign-in may be off for this Firebase project."))})})),{db:vS(Ur),authReady:el}}function yd(t){return t?Object.entries(t).sort(([e,n],[s,i])=>(n.at??0)-(i.at??0)||(e<s?-1:1)).map(([,e])=>e):[]}function Ms(){return{creatorUid:null,question:"",openedAt:0,deadline:null,answered:{},answers:{}}}function AS(){const{db:t,authReady:e}=rm();let n=null,s="",i=[];const r=new Map,o=new Set;let a={code:"",status:"lobby",hostId:null,settings:{...Za},roundNo:1,totals:{},scores:{},players:{},order:[],round:Ms(),history:[],chat:[]};const l=v=>Nn(t,`${Kr}/${s}${v?`/${v}`:""}`),u=()=>{a.order=vi(a.players);const v={...a,round:{...a.round}};o.forEach(b=>b(v))};function c(){const v=["reveal","done"].includes(a.status),b=new Set(v?Object.keys(a.players):n?[n]:[]);for(const[P,k]of r)b.has(P)||(k(),r.delete(P),delete a.round.answers[P]);for(const P of b){if(r.has(P))continue;const k=Bl(l(`answers/${P}`),B=>{B.exists()?a.round.answers[P]=B.val():delete a.round.answers[P],u()},()=>{});r.set(P,k)}}function h(){const v=(b,P)=>Bl(l(b),k=>{P(k.val()),["players","meta","round"].includes(b)&&c(),u()});i=[v("meta",b=>{a.status=(b==null?void 0:b.status)??"lobby",a.hostId=(b==null?void 0:b.hostId)??null,a.settings={...Za,...(b==null?void 0:b.settings)??{}},a.roundNo=(b==null?void 0:b.roundNo)??1,a.totals=(b==null?void 0:b.totals)??{},a.scores=(b==null?void 0:b.scores)??{},a.code=s}),v("players",b=>{a.players=b??{}}),v("round",b=>{a.round={...Ms(),...b??{},answers:a.round.answers}}),v("history",b=>{a.history=yd(b)}),v("chat",b=>{a.chat=yd(b)})]}async function f(v,b){var V;n=await e,s=v;const P=await Gr(l("meta"));if(!P.exists())throw new Xe("no-room",`No room with the code ${v}.`);const k=(await Gr(l("players"))).val()??{},B=!!k[n];if(P.val().status!=="lobby"&&!B)throw new Xe("in-progress","That game has already started.");if(!B&&Object.keys(k).length>=8)throw new Xe("full","That room is full.");return await un(l(`players/${n}`),{name:B?k[n].name:String(b||"Player").slice(0,14),joinedAt:((V=k[n])==null?void 0:V.joinedAt)??Date.now(),online:!0}),fd(l(`players/${n}/online`)).set(!1),h(),s}async function w(){return(await Gr(l("answers"))).val()??{}}const y=(v=a.round.answers)=>({...a,order:vi(a.players),round:{...a.round,answers:v}});return{get me(){return n},get code(){return s},subscribe(v){return o.add(v),v(y()),()=>o.delete(v)},async create(v,b){n=await e;for(let P=0;P<5;P++){const k=IS();if((await Xa(Nn(t,`${Kr}/${k}/meta`),V=>V?void 0:{status:"lobby",hostId:n,settings:{...Za,...b??{}},roundNo:1,createdAt:Date.now()})).committed)return s=k,await ns(l(""),{round:Ms(),[`players/${n}`]:{name:String(v||"Player").slice(0,14),joinedAt:Date.now(),online:!0}}),fd(l(`players/${n}/online`)).set(!1),h(),un(Nn(t,`${Oo}/${s}`),{at:Date.now()}).catch(()=>{}),RS(s).catch(()=>{}),s}throw new Xe("no-code","Could not open a room. Try again.")},join:f,async start(){const v=Yf(y({}),{at:Date.now()});un(Nn(t,`${Oo}/${s}`),{at:Date.now()}).catch(()=>{}),await ns(l(""),{"meta/status":v.status,"meta/roundNo":v.roundNo,"meta/totals":{},"meta/scores":{},round:{...Ms(),creatorUid:v.round.creatorUid,openedAt:v.round.openedAt},answers:null,history:null})},async submitQuestion(v,b){const P=Date.now(),k=_l(y(),{by:n,question:v,answer:b,at:P});await ns(l(""),{"meta/status":"answering",round:{creatorUid:n,question:Vf(v),openedAt:P,deadline:k.round.deadline,answered:{[n]:!0}},[`answers/${n}`]:{text:ms(b),at:P}})},async submitAnswer(v){const b=Date.now();if(yl(y(),{by:n,text:v,at:b},{autoClose:!1}),!(await Xa(l(`round/answered/${n}`),k=>k?void 0:!0)).committed)throw new Xe("already-answered","You have already answered.");await un(l(`answers/${n}`),{text:ms(v),at:b})},everyoneAnswered(){var P;const v=((P=a.round)==null?void 0:P.answered)??{},b=vi(a.players);return b.length>0&&b.every(k=>v[k])},answeredCount(){var b;const v=((b=a.round)==null?void 0:b.answered)??{};return vi(a.players).filter(P=>v[P]).length},async closeNow(){if(!["answering","reveal"].includes(a.status))return;a.status==="answering"&&await un(l("meta/status"),"reveal");const v=await w(),b=Zo(y(v),{at:Date.now()}),P={"meta/status":b.status,"meta/scores":b.scores,"meta/totals":b.totals,"round/deadline":null},k=b.history[b.history.length-1];k&&(P[`history/${pd(l("history")).key}`]=k),await ns(l(""),P)},async nextRound(){const v=Qf(y(),{at:Date.now()});await ns(l(""),{"meta/status":v.status,"meta/roundNo":v.roundNo,"meta/scores":{},round:{...Ms(),creatorUid:v.round.creatorUid,openedAt:v.round.openedAt},answers:null})},async kick(v){const b=Xf(y(),{by:n,uid:v,at:Date.now()}),P={[`players/${v}`]:null,[`answers/${v}`]:null,[`round/answered/${v}`]:null,[`meta/totals/${v}`]:null,"meta/status":b.status};b.status==="writing"&&(P.round={...Ms(),creatorUid:b.round.creatorUid,openedAt:b.round.openedAt},P.answers=null),await ns(l(""),P),b.status==="reveal"&&await this.closeNow()},async setSettings(v){await ns(l("meta"),{settings:{...a.settings,...v}})},async sendChat(v){var P,k;const b=vl({uid:n,name:((k=(P=a.players)==null?void 0:P[n])==null?void 0:k.name)??"",text:v,at:Date.now()});b&&await un(Nn(t,`${Kr}/${s}/chat/${pd(l("chat")).key}`),b)},async leave(){if(!(!n||!s))try{if(a.hostId===n){const v=im(a.players,vi(a.players),n);v&&await un(l("meta/hostId"),v)}await un(l(`players/${n}/online`),!1)}catch{}},async claimHost(v){return(await Xa(l("meta/hostId"),P=>P===v?n:void 0)).committed},destroy(){i.forEach(v=>v()),r.forEach(v=>v()),r.clear(),i=[],o.clear()},get authorUid(){return _s(y())}}}async function RS(t=null,{now:e=Date.now()}={}){const{db:n,authReady:s}=rm();await s;const i=await Gr(Nn(n,Oo)),r=SS(i.val(),{now:e,ttlMs:ES,keep:t?[t]:[]}),o=[];for(const a of r)try{await gd(Nn(n,`${Kr}/${a}`)),await gd(Nn(n,`${Oo}/${a}`)),o.push(a)}catch{break}return o}let wi=null,lu=!1;function om(t){lu=t}function NS(){if(lu)return null;if(!wi){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;wi=new t}return wi.state==="suspended"&&wi.resume(),wi}function cn(t,e=.09,n="triangle",s=.06){const i=NS();if(!i)return;const r=i.createOscillator(),o=i.createGain();r.type=n,r.frequency.setValueAtTime(t,i.currentTime),o.gain.setValueAtTime(1e-4,i.currentTime),o.gain.exponentialRampToValueAtTime(s,i.currentTime+.012),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),r.connect(o).connect(i.destination),r.start(),r.stop(i.currentTime+e+.02)}function ss(t){lu||navigator.vibrate&&navigator.vibrate(t)}const $e={tap:()=>{cn(520,.05,"square",.035),ss(8)},yes:()=>{cn(660,.08),ss(12)},no:()=>{cn(300,.1,"sawtooth",.045),ss(18)},maybe:()=>{cn(460,.08,"sine",.05),ss(10)},reveal:()=>{cn(392,.1),setTimeout(()=>cn(523,.14),90),ss([14,50,20])},solved:()=>{[523,659,784,1047].forEach((t,e)=>setTimeout(()=>cn(t,.16),e*85)),ss([24,60,24,60,50])},failed:()=>{[330,262,196].forEach((t,e)=>setTimeout(()=>cn(t,.2,"sawtooth",.05),e*110)),ss([40,70,90])},tick:()=>cn(880,.04,"square",.028)},vd="mind-match:online:v1",tl="mind-match:room:v1";let xe=null,bi=null;function wd(){try{return new URLSearchParams(location.search).has("demo")}catch{return!1}}function PS(){try{const t=Number(new URLSearchParams(location.search).get("bots"));return Number.isFinite(t)&&t>=2&&t<=7?t:5}catch{return 5}}function OS(t){const e=`${(t==null?void 0:t.code)??""} ${(t==null?void 0:t.message)??""}`.toLowerCase();return e.includes("permission")||e.includes("permission_denied")}const As=Wf("room",{state:()=>({mode:"online",phase:"home",myName:"",room:null,me:null,error:"",tab:"round",chatDraft:"",chatSeen:0,questionDraft:"",authorAnswerDraft:"",answerDraft:"",muted:!1,busy:!1,joinCode:"",demo:!1,demoForced:!1,settings:{rounds:Xo,answerSeconds:0},now:Date.now(),hostGoneSince:0,notice:"",needsRules:!1,maxQuestion:oo,maxAnswer:Mi,maxWords:lc,roundChoices:ml,secondsChoices:tv,minPlayers:Qi,maxPlayers:nv}),getters:{connected:t=>!!t.room,code:t=>{var e;return((e=t.room)==null?void 0:e.code)??""},order:t=>{var e;return((e=t.room)==null?void 0:e.order)??[]},players:t=>{var e;return((e=t.room)==null?void 0:e.players)??{}},history:t=>{var e;return((e=t.room)==null?void 0:e.history)??[]},chat:t=>{var e;return((e=t.room)==null?void 0:e.chat)??[]},isHost:t=>!!t.room&&(!t.room.hostId||t.room.hostId===t.me),roundNo:t=>{var e;return((e=t.room)==null?void 0:e.roundNo)??1},roundsTotal:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.settings)==null?void 0:n.rounds)??t.settings.rounds},isLastRound(){return this.roundNo>=this.roundsTotal},authorUid:t=>t.room?_s(t.room):null,authorName(){var t;return((t=this.players[this.authorUid])==null?void 0:t.name)??""},iAmAuthor(){return!!this.me&&this.authorUid===this.me},question:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.round)==null?void 0:n.question)??""},answeredFlags:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.round)==null?void 0:n.answered)??{}},hasAnswered(){return!!this.answeredFlags[this.me]},myAnswer:t=>{var e,n,s,i;return((i=(s=(n=(e=t.room)==null?void 0:e.round)==null?void 0:n.answers)==null?void 0:s[t.me])==null?void 0:i.text)??""},answeredCount(){return this.order.filter(t=>this.answeredFlags[t]).length},everyoneAnswered(){return this.order.length>0&&this.order.every(t=>this.answeredFlags[t])},waitingOn(){return this.order.filter(t=>!this.answeredFlags[t]).map(t=>{var e;return((e=this.players[t])==null?void 0:e.name)??""}).filter(Boolean)},lastRound:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.history)==null?void 0:n[t.room.history.length-1])??null},roundScores:t=>{var e;return((e=t.room)==null?void 0:e.scores)??{}},myRoundScore(){return this.roundScores[this.me]??0},breakdown(){var e,n,s;const t=this.lastRound;return(e=t==null?void 0:t.rows)!=null&&e.length?t.rows:uc(((s=(n=this.room)==null?void 0:n.round)==null?void 0:s.answers)??{},{order:this.order,creatorUid:this.authorUid,players:this.players})},authorAnswer(){var t,e,n,s,i;return((t=this.lastRound)==null?void 0:t.answer)??((i=(s=(n=(e=this.room)==null?void 0:e.round)==null?void 0:n.answers)==null?void 0:s[this.authorUid])==null?void 0:i.text)??""},caughtCount(){const t=this.lastRound;return t?t.caught??0:this.breakdown.filter(e=>e.caught).length},scoring(){return this.phase==="reveal"&&!this.lastRound},answerDraftWords:t=>Gs(t.answerDraft),authorAnswerWords:t=>Gs(t.authorAnswerDraft),answerDraftProblem:t=>t.answerDraft.trim()?Xt(t.answerDraft):null,authorAnswerProblem:t=>t.authorAnswerDraft.trim()?Xt(t.authorAnswerDraft):null,matchTable:t=>t.room?Jf(t.room):[],winners:t=>t.room?lv(t.room):[],iWon(){return this.winners.some(t=>t.uid===this.me)},unreadChat(t){var e,n;return t.tab==="chat"?0:Math.max(0,(((n=(e=t.room)==null?void 0:e.chat)==null?void 0:n.length)??0)-t.chatSeen)},secondsLeft(t){var n,s,i;const e=(s=(n=t.room)==null?void 0:n.round)==null?void 0:s.deadline;return!e||((i=t.room)==null?void 0:i.status)!=="answering"?null:Math.max(0,Math.ceil((e-t.now)/1e3))},canStart(){return this.isHost&&this.order.length>=Qi}},actions:{init(){try{const t=JSON.parse(localStorage.getItem(vd)??"null");t!=null&&t.myName&&(this.myName=String(t.myName).slice(0,14)),typeof(t==null?void 0:t.muted)=="boolean"&&this.setMute(t.muted),t!=null&&t.settings&&(this.settings={...this.settings,...t.settings})}catch{}this.startClock(),this.resume()},save(){try{localStorage.setItem(vd,JSON.stringify({myName:this.myName,muted:this.muted,settings:this.settings}))}catch{}},setMute(t){this.muted=t,om(t),this.save()},go(t){this.phase=t},goLocal(){this.teardown(),this.mode="local",$e.tap()},backToOnline(){this.mode="online",this.phase="home",$e.tap()},suggestPrompt(){const t=fc(Ji).find(e=>e!==this.questionDraft)??Ji[0];this.questionDraft=t,$e.tap()},newTransport(){return this.demo=wd()||this.demoForced,this.demo?fv({myName:this.myName.trim()||"You",settings:this.settings,botCount:PS()}):AS()},rememberRoom(t){try{t?localStorage.setItem(tl,t):localStorage.removeItem(tl)}catch{}},async resume(){if(wd())return;let t=null;try{t=localStorage.getItem(tl)}catch{return}if(md(t??"")){this.busy=!0;try{xe=this.newTransport(),xe.subscribe(e=>this.onRoom(e)),await xe.join(t,this.myName.trim()||"Player"),this.me=xe.me}catch{this.rememberRoom(null),this.teardown(),this.phase="home"}finally{this.busy=!1}}},async host(){this.save(),this.teardown(),await this.guard(async()=>{xe=this.newTransport(),xe.subscribe(t=>this.onRoom(t)),this.startClock(),await xe.create(this.myName.trim()||"Player",this.settings),this.me=xe.me,this.rememberRoom(xe.code),this.phase="lobby"})},async playDemo(){this.demoForced=!0,this.needsRules=!1,await this.host()},async joinRoom(){const t=TS(this.joinCode);if(!md(t)){this.error="A room code is six letters and numbers.",setTimeout(()=>this.error="",2600);return}this.save(),this.teardown(),await this.guard(async()=>{xe=this.newTransport(),xe.subscribe(e=>this.onRoom(e)),this.startClock(),await xe.join(t,this.myName.trim()||"Player"),this.me=xe.me,this.rememberRoom(t)})},onRoom(t){var n;if(this.room=t,!t)return;this.tab==="chat"&&(this.chatSeen=((n=t.chat)==null?void 0:n.length)??0),_d(t.players,t.hostId)||(this.hostGoneSince=0);const e={lobby:"lobby",writing:"write",answering:"answer",reveal:"reveal",done:"over"}[t.status];!e||this.phase===e||(e==="write"&&(this.questionDraft="",this.authorAnswerDraft="",this.answerDraft="",this.tab="round"),(e==="reveal"||e==="over")&&$e.solved(),e==="answer"&&$e.reveal(),this.phase=e)},startGame(){return this.guard(()=>xe.start())},sendQuestion(){const t=this.questionDraft.trim(),e=this.authorAnswerDraft.trim();if(!t){this.flash("Type a question for the room.");return}const n=Xt(e);if(n){this.flash(e?n:"Type your own answer to it.");return}return this.guard(async()=>{await xe.submitQuestion(t,e),this.questionDraft="",this.authorAnswerDraft="",$e.reveal()})},sendAnswer(){const t=this.answerDraft.trim(),e=Xt(t);if(e){this.flash(e);return}return this.guard(async()=>{await xe.submitAnswer(t),this.answerDraft="",$e.yes()})},closeNow(){if(this.isHost)return this.guard(()=>xe.closeNow())},nextRound(){return this.guard(async()=>{await xe.nextRound(),$e.tap()})},setRounds(t){var e;this.settings={...this.settings,rounds:t},this.save(),$e.tap(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>xe.setSettings({rounds:t}))},setAnswerSeconds(t){var e;this.settings={...this.settings,answerSeconds:t},this.save(),$e.tap(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>xe.setSettings({answerSeconds:t}))},kick(t){return this.guard(()=>xe.kick(t))},sendChat(){const t=this.chatDraft.trim();if(t)return this.chatDraft="",this.guard(()=>xe.sendChat(t))},openTab(t){this.tab=t,t==="chat"&&(this.chatSeen=this.chat.length),$e.tap()},startClock(){bi||(bi=setInterval(()=>{this.now=Date.now(),this.checkHost(),!(!this.room||!this.isHost)&&this.room.status==="answering"&&(this.everyoneAnswered||iv(this.room,this.now))&&this.closeNow()},1e3))},checkHost(){if(this.demo||!this.room||this.room.status==="done")return;const{players:t,order:e,hostId:n}=this.room;if(!_d(t,n)){this.hostGoneSince=0;return}if(!this.hostGoneSince){this.hostGoneSince=this.now;return}this.now-this.hostGoneSince<kS||im(t,e??[],n)===this.me&&(this.hostGoneSince=0,this.guard(async()=>{await xe.claimHost(n)&&(this.notice="The host left — you're running the room now.",setTimeout(()=>this.notice="",7e3),$e.reveal())}))},flash(t){this.error=t,$e.failed(),setTimeout(()=>this.error="",4e3)},async guard(t){try{this.error="",this.busy=!0,await t()}catch(e){OS(e)?(this.needsRules=!0,this.error=""):(this.error=(e==null?void 0:e.message)??"Something went wrong.",setTimeout(()=>this.error="",6500)),$e.failed()}finally{this.busy=!1}},teardown(){var t;bi&&clearInterval(bi),bi=null,(t=xe==null?void 0:xe.leave)==null||t.call(xe),xe==null||xe.destroy(),xe=null,this.room=null,this.me=null},leave(){this.rememberRoom(null),this.teardown(),this.phase="home"}}}),bd="mind-match:local:v1",Jn=Wf("game",{state:()=>({phase:"setup",names:["","",""],players:[],rounds:Xo,roundNo:1,seat:0,question:"",answers:{},scores:{},questionDraft:"",authorAnswerDraft:"",answerDraft:"",muted:!1,error:"",roundChoices:ml,maxQuestion:oo,maxAnswer:Mi,maxWords:lc,minPlayers:Ps,maxPlayers:Zu}),getters:{order:t=>t.players.map((e,n)=>String(n)),authorSeat(t){return Number(hc(this.order,t.roundNo)??0)},authorName(t){var e;return((e=t.players[this.authorSeat])==null?void 0:e.name)??""},holderName(t){var e;return((e=t.players[t.seat])==null?void 0:e.name)??""},isAuthorTurn(t){return t.seat===this.authorSeat},answeredCount:t=>Object.values(t.answers).filter(e=>Nt(e==null?void 0:e.text)).length,pending(t){return this.order.map(Number).filter(e=>{var n;return!Nt((n=t.answers[String(e)])==null?void 0:n.text)})},breakdown(t){return uc(t.answers,{order:this.order,creatorUid:String(this.authorSeat),players:Object.fromEntries(t.players.map((e,n)=>[String(n),e]))})},authorAnswer(t){var e;return((e=t.answers[String(this.authorSeat)])==null?void 0:e.text)??""},caughtCount(t){return qf(t.answers,{order:this.order,creatorUid:String(this.authorSeat)})},answerDraftWords:t=>Gs(t.answerDraft),authorAnswerWords:t=>Gs(t.authorAnswerDraft),answerDraftProblem:t=>t.answerDraft.trim()?Xt(t.answerDraft):null,authorAnswerProblem:t=>t.authorAnswerDraft.trim()?Xt(t.authorAnswerDraft):null,table(t){return uv(t.players)},winners:t=>hv(t.players),isLastRound(t){return t.roundNo>=t.rounds},canStart(t){const e=t.names.map(n=>n.trim()).filter(Boolean);return e.length>=Ps&&new Set(e).size===e.length}},actions:{init(){try{const t=JSON.parse(localStorage.getItem(bd)??"null");Array.isArray(t==null?void 0:t.names)&&t.names.length>=Ps&&(this.names=t.names),ml.includes(t==null?void 0:t.rounds)&&(this.rounds=t.rounds),typeof(t==null?void 0:t.muted)=="boolean"&&this.setMute(t.muted)}catch{}},save(){try{localStorage.setItem(bd,JSON.stringify({names:this.names,rounds:this.rounds,muted:this.muted}))}catch{}},setMute(t){this.muted=t,om(t),this.save()},go(t){this.phase=t},addName(){this.names.length>=Zu||(this.names=[...this.names,""],$e.tap())},removeName(t){this.names.length<=Ps||(this.names=this.names.filter((e,n)=>n!==t),$e.tap())},setRounds(t){this.rounds=t,this.save(),$e.tap()},suggestPrompt(){this.questionDraft=fc(Ji).find(t=>t!==this.questionDraft)??Ji[0],$e.tap()},flash(t){this.error=t,$e.failed(),setTimeout(()=>this.error="",4e3)},start(){const t=this.names.map(e=>e.trim()).filter(Boolean);if(t.length<Ps){this.flash(`You need at least ${Ps} players.`);return}if(new Set(t).size!==t.length){this.flash("Two players have the same name.");return}this.save(),this.players=t.map(cv),this.roundNo=1,this.openRound()},openRound(){this.question="",this.answers={},this.scores={},this.questionDraft="",this.authorAnswerDraft="",this.answerDraft="",this.seat=this.authorSeat,this.phase="handoff"},takeDevice(){this.phase=this.isAuthorTurn&&!this.question?"write":"answer",this.answerDraft="",$e.tap()},submitQuestion(){const t=this.questionDraft.trim(),e=this.authorAnswerDraft.trim();if(!t)return this.flash("Type a question for the room.");const n=Xt(e);if(n)return this.flash(e?n:"Type your own answer to it.");this.question=t.slice(0,oo),this.answers={[String(this.authorSeat)]:{text:e.slice(0,Mi),at:Date.now()}},this.questionDraft="",this.authorAnswerDraft="",$e.reveal(),this.passOn()},submitAnswer(){const t=this.answerDraft.trim(),e=Xt(t);if(e)return this.flash(e);this.answers={...this.answers,[String(this.seat)]:{text:t.slice(0,Mi),at:Date.now()}},this.answerDraft="",$e.yes(),this.passOn()},passOn(){const t=this.pending[0];if(t===void 0)return this.settle();this.seat=t,this.phase="handoff"},settle(){this.scores=cc(this.answers,{order:this.order,creatorUid:String(this.authorSeat)}),this.players=this.players.map((t,e)=>({...t,score:t.score+(this.scores[String(e)]??0)})),this.phase="reveal",$e.solved()},next(){if(this.isLastRound){this.phase="results",$e.solved();return}this.roundNo+=1,this.openRound()},playAgain(){this.players=this.players.map(t=>({...t,score:0})),this.roundNo=1,this.openRound()},quitToHome(){this.phase="setup",this.players=[],this.answers={},this.scores={},this.question="",this.roundNo=1}}}),MS=["width","height"],DS=["d"],LS=["d","stroke-width"],te={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:24},stroke:{type:Number,default:2.1}},setup(t){const e=t,n={eye:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z|M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","eye-off":"M3 3l18 18|M10.6 6.1A9.6 9.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.9|M6.3 7.9A16.5 16.5 0 0 0 2 12s3.6 6 10 6a9.4 9.4 0 0 0 4-.85|M9.9 9.9a3 3 0 0 0 4.2 4.2",chat:"M21 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.6-.7L4 20.5l1.4-4.2A8 8 0 0 1 12.5 3.5a8 8 0 0 1 8.5 8Z|M9 11h.01|M12 11h.01|M15 11h.01",film:"M3 4.5h18v15H3z|M8 4.5v15|M16 4.5v15|M3 9.5h5|M3 14.5h5|M16 9.5h5|M16 14.5h5",ticket:"M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.2a2.3 2.3 0 0 0 0 4.6v1.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.2a2.3 2.3 0 0 0 0-4.6Z|M14 6.5v11",book:"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5Z|M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M12 7.2V12l3 2",users:"M16 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20|M9.5 11.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2|M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5|M15.5 4.2a3.6 3.6 0 0 1 0 7",bulb:"M9.2 17h5.6|M10 20.5h4|M12 3.5a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.6h5.6c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3.5Z",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M9.4 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.7-2.6 2.7|M12 17h.01",cards:"M5.2 8.6 13 6.3a1.8 1.8 0 0 1 2.2 1.2l2.7 9a1.8 1.8 0 0 1-1.2 2.2l-7.8 2.3a1.8 1.8 0 0 1-2.2-1.2l-2.7-9a1.8 1.8 0 0 1 1.2-2.2Z|M11.6 3.2 18.4 2a1.8 1.8 0 0 1 2.1 1.5l1.3 7.4",play:"M8 5.5v13l10.5-6.5z",exit:"M15 4.5h2.5A2.5 2.5 0 0 1 20 7v10a2.5 2.5 0 0 1-2.5 2.5H15|M10 16l-4-4 4-4|M6 12h10",globe:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M3.4 9.5h17.2|M3.4 14.5h17.2|M12 3a14 14 0 0 1 0 18|M12 3a14 14 0 0 0 0 18",copy:"M9.5 9.5h9a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 8 20v-9A1.5 1.5 0 0 1 9.5 9.5Z|M5 15.5A1.5 1.5 0 0 1 3.5 14V5A1.5 1.5 0 0 1 5 3.5h9A1.5 1.5 0 0 1 15.5 5",check:"M4.5 12.8 9.5 17.5 19.5 6.8",close:"M6 6l12 12M18 6 6 18",chevron:"M6 9.5 12 15.5 18 9.5",volume:"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M15.2 9.2a4 4 0 0 1 0 5.6|M18 6.5a8 8 0 0 1 0 11","volume-x":"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M16 9.5l5 5|M21 9.5l-5 5",sparkle:"M12 3.2 13.9 9l5.8 1.9-5.8 1.9L12 18.6 10.1 12.8 4.3 10.9 10.1 9z"},s={star:"M12 3.4l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8z",trophy:"M6.6 3h10.8v1.9h3.3v2.4a4.9 4.9 0 0 1-4.1 4.8 5 5 0 0 1-3.4 3v2.6h3.5V21H7.3v-3.3h3.5v-2.6a5 5 0 0 1-3.4-3A4.9 4.9 0 0 1 3.3 7.3V4.9h3.3Zm0 3.8H5.2v.5a3 3 0 0 0 1.4 2.4Zm10.8 0v2.9a3 3 0 0 0 1.4-2.4v-.5Z",medal:"M8.2 2.5h7.6l-2.4 5.1h-2.8ZM12 8.6a5.7 5.7 0 1 0 0 11.4 5.7 5.7 0 0 0 0-11.4Zm0 2.3 1.1 2.2 2.4.4-1.8 1.7.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.8-1.7 2.4-.4Z"},i=Ue(()=>(n[e.name]??"").split("|").filter(Boolean)),r=Ue(()=>s[e.name]??null);return(o,a)=>(E(),I("svg",{width:t.size,height:t.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",class:"shrink-0"},[r.value?(E(),I("path",{key:0,d:r.value,fill:"currentColor"},null,8,DS)):Ee("",!0),(E(!0),I(q,null,Fe(i.value,(l,u)=>(E(),I("path",{key:u,d:l,stroke:"currentColor","stroke-width":t.stroke,"stroke-linecap":"round","stroke-linejoin":"round"},null,8,LS))),128))],8,MS))}},ze={__name:"PopButton",props:{tone:{type:String,default:"grass"},size:{type:String,default:"md"},block:{type:Boolean,default:!1}},setup(t){const e=t,n={grass:"bg-grass text-white [--pop:theme(colors.grass.deep)]",coral:"bg-coral text-white [--pop:theme(colors.coral.deep)]",tangerine:"bg-tangerine text-white [--pop:theme(colors.tangerine.deep)]",sky:"bg-sky text-white [--pop:theme(colors.sky.deep)]",sunny:"bg-sunny text-ink [--pop:theme(colors.sunny.deep)]",violet:"bg-violet-600 text-white [--pop:theme(colors.violet.800)]",lilac:"bg-surface-sink text-violet-700 [--pop:#CFC3EF]",white:"bg-white text-violet-700 [--pop:#D9CFF2]"},s={sm:"px-4 py-2 text-base",md:"px-5 py-3 text-lg",lg:"px-6 py-4 text-2xl"},i=Ue(()=>["pop",n[e.tone]??n.grass,s[e.size]??s.md,e.block?"w-full":""]);return(r,o)=>(E(),I("button",{class:le(i.value),type:"button"},[S_(r.$slots,"default")],2))}},FS={viewBox:"0 0 100 100",class:"h-full w-full","aria-hidden":"true"},$S=["fill"],US=["fill"],BS=["fill"],HS=["fill"],WS=["fill"],VS=["fill"],jS=["fill"],zS=["fill"],qS=["fill"],GS=["fill"],KS=["fill"],YS=["fill"],Mt={__name:"PlayerAvatar",props:{seed:{type:String,required:!0},size:{type:Number,default:56},ring:{type:String,default:""}},setup(t){const e=t;function n(f){let w=2166136261;for(let y=0;y<f.length;y++)w^=f.charCodeAt(y),w=Math.imul(w,16777619);return Math.abs(w)}const s=["#4FC3E8","#FF4D8D","#2BC24A","#C9B6F5","#FF8A3D","#FFC93C","#7C5CE6","#43C8BE"],i=["#F3C9A0","#E0A878","#C98A5B","#9C6336"],r=["#2A2545","#4A3120","#8C5A2B","#1C1C1C","#5C3A1E"],o=Ue(()=>n(e.seed)),a=Ue(()=>s[o.value%s.length]),l=Ue(()=>i[Math.floor(o.value/7)%i.length]),u=Ue(()=>r[Math.floor(o.value/31)%r.length]),c=Ue(()=>Math.floor(o.value/101)%6),h=Ue(()=>({turn:"outline outline-[3px] outline-offset-0 outline-sunny animate-ring-pulse",done:"outline outline-[3px] outline-offset-0 outline-grass",dim:"opacity-45 grayscale"})[e.ring]??"");return(f,w)=>(E(),I("span",{class:le(["relative inline-block shrink-0 overflow-hidden rounded-full",h.value]),style:ur({width:`${t.size}px`,height:`${t.size}px`,background:a.value})},[(E(),I("svg",FS,[w[0]||(w[0]=g("ellipse",{cx:"50",cy:"104",rx:"34",ry:"28",fill:"#FFFFFF",opacity:"0.92"},null,-1)),g("circle",{cx:"50",cy:"52",r:"26",fill:l.value},null,8,$S),c.value===0?(E(),I("path",{key:0,d:"M24 50a26 26 0 0 1 52 0c0-18-12-26-26-26S24 32 24 50Z",fill:u.value},null,8,US)):c.value===1?(E(),I("path",{key:1,d:"M23 52c0-20 12-30 27-30s27 10 27 30c0-8-6-12-12-10-5-8-25-10-32 0-6-2-10 2-10 10Z",fill:u.value},null,8,BS)):c.value===2?(E(),I(q,{key:2},[g("circle",{cx:"34",cy:"38",r:"11",fill:u.value},null,8,HS),g("circle",{cx:"50",cy:"31",r:"12",fill:u.value},null,8,WS),g("circle",{cx:"66",cy:"38",r:"11",fill:u.value},null,8,VS)],64)):c.value===3?(E(),I(q,{key:3},[g("path",{d:"M24 54c-2-22 10-32 26-32s28 10 26 32c-4-4-4-14-10-16-6 6-30 6-34 0-6 2-6 12-8 16Z",fill:u.value},null,8,jS),g("path",{d:"M22 56c-4 10-2 22 4 26-2-12-1-20-4-26Z",fill:u.value},null,8,zS),g("path",{d:"M78 56c4 10 2 22-4 26 2-12 1-20 4-26Z",fill:u.value},null,8,qS)],64)):c.value===4?(E(),I(q,{key:4},[g("path",{d:"M26 44c6-14 42-14 48 0-6-4-14 2-24 2s-18-6-24-2Z",fill:u.value},null,8,GS),g("path",{d:"M50 20l6 10h-12l6-10Z",fill:u.value},null,8,KS)],64)):(E(),I("path",{key:5,d:"M25 48c0-16 11-26 25-26s25 10 25 26c-3-6-9-9-13-6-6-5-18-5-24 0-4-3-10 0-13 6Z",fill:u.value},null,8,YS)),w[1]||(w[1]=g("circle",{cx:"41",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),w[2]||(w[2]=g("circle",{cx:"59",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),w[3]||(w[3]=g("path",{d:"M42 62q8 7 16 0",stroke:"#2A2545","stroke-width":"3","stroke-linecap":"round",fill:"none"},null,-1))]))],6))}},QS={class:"flex flex-1 flex-col"},JS={class:"relative px-2 pt-1 text-center"},XS={class:"mt-6 flex items-end justify-center"},ZS={class:"card mt-7 p-5"},e1={class:"grid grid-cols-3 gap-2 text-center"},t1={class:"mt-2 font-display text-sm font-semibold leading-tight text-ink"},n1={class:"mt-0.5 text-xs leading-snug text-ink-soft"},s1={class:"mt-5 block"},i1={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},r1=["value"],o1={key:0,class:"mt-4 rounded-3xl border-2 border-tangerine/40 bg-tangerine/10 p-4"},a1={class:"flex items-center gap-2 font-display text-base font-bold text-ink"},l1={key:1,class:"mt-2 text-center text-xs text-ink-faint"},xd={__name:"HomeOnline",setup(t){const e=As(),n=["fan-a","fan-b","fan-c","fan-d","fan-e"],s=[{icon:"bulb",tone:"bg-tangerine",t:"One asks",d:"a question, and answers it"},{icon:"chat",tone:"bg-sky",t:"All answer",d:"blind, in one or two words"},{icon:"users",tone:"bg-grass",t:"Dodge it",d:"match them and score nothing"}],i=Ue(()=>e.myName.trim().length>=2);return(r,o)=>(E(),I("div",QS,[g("div",JS,[o[8]||(o[8]=dl('<div class="pointer-events-none absolute left-1/2 top-[-20vh] -z-10 h-[64vh] w-[64vh] -translate-x-1/2 rays animate-ray-spin" aria-hidden="true"></div><h1 class="font-display text-[3.5rem] font-bold leading-[0.85] text-white drop-shadow-[0_4px_0_rgba(74,43,166,0.55)]"> MIND<br><span class="text-sunny">MATCH</span></h1><div class="mt-3 inline-block rounded-full bg-coral px-5 py-1.5 shadow-[0_4px_0_theme(colors.coral.deep)]"><span class="font-display text-sm font-semibold uppercase tracking-wide text-white"> Don&#39;t say what they said </span></div>',3)),g("div",XS,[(E(),I(q,null,Fe(n,(a,l)=>g("div",{key:a,class:le(["relative -mx-2 rounded-3xl bg-white p-1.5 shadow-float",l===2?"z-10 scale-[1.2] ring-4 ring-sunny animate-bob":"scale-90 opacity-90"])},[g("span",{class:le(["absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg px-2 py-0.5 font-display text-xs font-bold shadow-[0_2px_0_rgba(0,0,0,0.18)]",l===2?"bg-sunny text-ink":"bg-white text-ink-faint"])},A(l===2?"★":"?"),3),O(Mt,{seed:a,size:l===2?48:42},null,8,["seed","size"])],2)),64))])]),g("div",ZS,[g("div",e1,[(E(),I(q,null,Fe(s,a=>g("div",{key:a.t},[g("span",{class:le(["mx-auto grid h-11 w-11 place-items-center rounded-2xl text-white shadow-inset",a.tone])},[O(te,{name:a.icon,size:22},null,8,["name"])],2),g("p",t1,A(a.t),1),g("p",n1,A(a.d),1)])),64))]),g("label",s1,[o[9]||(o[9]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},"Your name",-1)),Pn(g("input",{"onUpdate:modelValue":o[0]||(o[0]=a=>d(e).myName=a),type:"text",maxlength:"14",autocomplete:"nickname",spellcheck:"false",placeholder:"What should we call you?",class:"mt-1.5 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,512),[[On,d(e).myName]])]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-4",disabled:!i.value||d(e).busy,onClick:o[1]||(o[1]=a=>d(e).host())},{default:Me(()=>[O(te,{name:"play",size:22}),W(" "+A(d(e).busy?"Opening…":"Create a room"),1)]),_:1},8,["disabled"]),o[17]||(o[17]=g("div",{class:"mt-3 flex items-center gap-3"},[g("span",{class:"h-px flex-1 bg-surface-sink"}),g("span",{class:"font-display text-xs font-bold uppercase tracking-wide text-ink-faint"}," or join one "),g("span",{class:"h-px flex-1 bg-surface-sink"})],-1)),g("div",i1,[g("input",{value:d(e).joinCode,type:"text",inputmode:"latin",autocapitalize:"characters",autocomplete:"off",spellcheck:"false",maxlength:"6",placeholder:"ROOM CODE",class:"h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 text-center font-display text-xl font-bold uppercase tracking-[0.25em] text-ink placeholder:tracking-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onInput:o[2]||(o[2]=a=>d(e).joinCode=a.target.value.toUpperCase()),onKeyup:o[3]||(o[3]=Us(a=>d(e).joinRoom(),["enter"]))},null,40,r1),O(ze,{tone:"sky",size:"md",disabled:!i.value||d(e).joinCode.length<6||d(e).busy,onClick:o[4]||(o[4]=a=>d(e).joinRoom())},{default:Me(()=>[...o[10]||(o[10]=[W(" Join ",-1)])]),_:1},8,["disabled"])]),d(e).needsRules?(E(),I("div",o1,[g("h3",a1,[O(te,{name:"help",size:18,class:"text-tangerine"}),o[11]||(o[11]=W(" Online play isn't switched on yet ",-1))]),o[13]||(o[13]=g("p",{class:"mt-1.5 text-sm leading-snug text-ink-soft"}," The database is refusing new rooms because the security rules for this game haven't been published. Everything else is ready and waiting. ",-1)),O(ze,{tone:"tangerine",size:"md",block:"",class:"mt-3",onClick:o[5]||(o[5]=a=>d(e).playDemo())},{default:Me(()=>[...o[12]||(o[12]=[W(" Play the demo instead ",-1)])]),_:1}),o[14]||(o[14]=g("p",{class:"mt-2 text-center text-xs text-ink-faint"}," The demo fills the room with bots on this device. ",-1))])):Ee("",!0),O(ze,{tone:"lilac",size:"md",block:"",class:"mt-3",onClick:o[6]||(o[6]=a=>d(e).go("howto"))},{default:Me(()=>[O(te,{name:"book",size:20}),o[15]||(o[15]=W(" How to play ",-1))]),_:1}),g("button",{type:"button",class:"mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-2 font-display text-sm font-bold text-ink-soft transition hover:text-violet-700",onClick:o[7]||(o[7]=a=>d(e).goLocal())},[O(te,{name:"users",size:17}),o[16]||(o[16]=W(" No signal? Pass & play on one phone ",-1))]),i.value?Ee("",!0):(E(),I("p",l1," Add your name first, then open or join a room. "))]),o[18]||(o[18]=dl('<div class="card mt-5 overflow-hidden"><div class="bg-ink-deep px-5 py-3"><p class="font-display text-sm font-bold uppercase tracking-wide text-white/60"> One round, scored </p><p class="mt-1 font-display text-lg font-bold text-white"> Shashi asks “Name something you drink from” </p><p class="mt-0.5 font-display text-sm font-bold text-sunny">and writes: Bottle</p></div><ul class="divide-y divide-surface-sink"><li class="flex items-center gap-3 px-5 py-3"><span class="pill bg-coral text-white">4</span><span class="flex-1 font-display font-bold text-ink">also said Bottle</span><span class="font-display font-bold text-ink-faint">0</span></li><li class="flex items-center gap-3 px-5 py-3"><span class="pill bg-grass text-white">3</span><span class="flex-1 font-display font-bold text-ink">said anything else</span><span class="font-display font-bold text-grass-deep">+1</span></li><li class="flex items-center gap-3 bg-sunny/20 px-5 py-3"><span class="pill bg-sunny text-ink">★</span><span class="flex-1 font-display font-bold text-ink">Shashi, for catching 4</span><span class="font-display font-bold text-ink">+5</span></li></ul><p class="bg-surface px-5 py-2.5 text-center text-xs font-semibold text-ink-soft"> The asker wants to be guessed. Everybody else wants to dodge. </p></div>',1))]))}},c1={class:"flex flex-1 flex-col"},u1={class:"card mt-4 p-5"},h1={class:"space-y-4"},d1={class:"min-w-0"},f1={class:"font-display text-base font-bold leading-tight text-ink"},p1={class:"mt-1 text-sm leading-snug text-ink-soft"},g1={__name:"HowToOnline",setup(t){const e=As(),n=[{icon:"bulb",tone:"bg-tangerine",t:"One of you writes",d:"Each round a different player writes a question and their own answer to it. Nobody else sees either one yet."},{icon:"chat",tone:"bg-sky",t:"Everyone else answers",d:"The question goes up on every phone, one or two words only. You are trying NOT to say what the author said."},{icon:"users",tone:"bg-grass",t:"Dodge, or be caught",d:"Say something different and you score 1. Say what the author said and you score nothing — and you hand them a point."},{icon:"trophy",tone:"bg-bubblegum",t:"Most points wins",d:"The author gets 1 for asking, plus 1 for everyone they caught. Scores carry across every round, and the question passes on each time."}];return(s,i)=>(E(),I("div",c1,[i[2]||(i[2]=g("h1",{class:"px-1 font-display text-3xl font-bold text-white"},"How to play",-1)),i[3]||(i[3]=g("p",{class:"mt-1 px-1 text-sm font-semibold text-white/70"}," One of you sets the trap. Everybody else walks around it. ",-1)),g("div",u1,[g("ol",h1,[(E(),I(q,null,Fe(n,(r,o)=>g("li",{key:r.t,class:"flex gap-3"},[g("span",{class:le(["grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-inset",r.tone])},[O(te,{name:r.icon,size:22},null,8,["name"])],2),g("div",d1,[g("p",f1,A(o+1)+". "+A(r.t),1),g("p",p1,A(r.d),1)])])),64))])]),i[4]||(i[4]=dl('<div class="card mt-4 p-5"><h2 class="font-display text-lg font-bold text-ink">A worked round</h2><p class="mt-1.5 text-sm leading-snug text-ink-soft"> Shashi writes <strong class="text-ink">“Name something you drink from”</strong> and answers <strong class="text-ink">Bottle</strong>. Eight are playing, so seven answer. </p><ul class="mt-3 space-y-2 text-sm"><li class="flex items-center gap-2 rounded-2xl bg-coral/10 px-3 py-2"><span class="pill bg-coral text-white">4</span><span class="flex-1 text-ink-soft">also said <strong class="text-ink">Bottle</strong></span><strong class="font-display text-ink-faint">0 each</strong></li><li class="flex items-center gap-2 rounded-2xl bg-grass/10 px-3 py-2"><span class="pill bg-grass text-white">3</span><span class="flex-1 text-ink-soft">said anything else</span><strong class="font-display text-grass-deep">+1 each</strong></li><li class="flex items-center gap-2 rounded-2xl bg-sunny/25 px-3 py-2"><span class="pill bg-sunny text-ink">★</span><span class="flex-1 text-ink-soft"> Shashi: <strong class="text-ink">1</strong> for asking + <strong class="text-ink">4</strong> caught </span><strong class="font-display text-ink">+5</strong></li></ul><p class="mt-3 rounded-2xl bg-surface px-3 py-2 text-xs leading-snug text-ink-soft"> Answers are <strong class="text-ink">one or two words</strong>, and spelling is forgiven: <em>Spider-Man</em>, <em>spiderman</em> and <em>SPIDER MAN</em> all count as the same answer. <em>Spidey</em> does not — it is a different word. </p></div>',1)),O(ze,{tone:"white",size:"lg",block:"",class:"mt-4",onClick:i[0]||(i[0]=r=>d(e).go("home"))},{default:Me(()=>[O(te,{name:"check",size:20}),i[1]||(i[1]=W(" Got it ",-1))]),_:1})]))}},m1={class:"flex flex-1 flex-col"},_1={class:"card p-5 text-center"},y1={class:"mt-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-ink-soft"},v1={class:"card mt-3 p-4"},w1={class:"flex items-baseline justify-between"},b1={class:"font-display text-lg font-bold text-ink"},x1={class:"text-ink-faint"},C1={key:0,class:"text-xs font-semibold text-coral"},E1={class:"mt-3 grid grid-cols-4 gap-2"},S1={class:"relative mx-auto w-fit"},I1={key:0,class:"absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-sunny text-ink ring-2 ring-white"},T1={class:"mt-1 truncate font-display text-xs font-bold text-ink"},k1=["onClick"],A1={class:"grid h-[52px] w-[52px] place-items-center rounded-full border-2 border-dashed border-surface-sink text-ink-faint"},R1={class:"card mt-3 p-4"},N1={class:"mt-1.5 grid grid-cols-4 gap-2"},P1=["disabled","onClick"],O1={class:"mt-1.5 grid grid-cols-5 gap-2"},M1=["disabled","onClick"],D1={class:"mt-3 text-xs leading-snug text-ink-soft"},L1={class:"text-ink"},F1={class:"mt-4"},$1={key:1,class:"text-center text-sm font-semibold text-white/75"},U1={__name:"LobbyView",setup(t){const e=As(),n=tc(!1);async function s(){try{await navigator.clipboard.writeText(e.code),n.value=!0,setTimeout(()=>n.value=!1,1800)}catch{}}const i=r=>r===0?"Off":`${r}s`;return(r,o)=>{var a,l;return E(),I("div",m1,[g("div",_1,[o[3]||(o[3]=g("p",{class:"font-display text-sm font-bold uppercase tracking-wide text-ink-faint"}," Room code ",-1)),g("button",{type:"button",class:"mt-1 font-display text-5xl font-bold tracking-[0.2em] text-violet-700 transition active:scale-95",onClick:o[0]||(o[0]=u=>s())},A(d(e).code),1),g("p",y1,[O(te,{name:"copy",size:14}),W(" "+A(n.value?"Copied":"Tap to copy — everyone joins with this"),1)])]),g("div",v1,[g("div",w1,[g("h2",b1,[o[4]||(o[4]=W(" Players ",-1)),g("span",x1,A(d(e).order.length)+"/"+A(d(e).maxPlayers),1)]),d(e).order.length<d(e).minPlayers?(E(),I("span",C1,A(d(e).minPlayers-d(e).order.length)+" more needed ",1)):Ee("",!0)]),g("ul",E1,[(E(!0),I(q,null,Fe(d(e).order,u=>{var c,h;return E(),I("li",{key:u,class:"text-center"},[g("div",S1,[O(Mt,{seed:u,size:52},null,8,["seed"]),u===((c=d(e).room)==null?void 0:c.hostId)?(E(),I("span",I1,[O(te,{name:"star",size:11})])):Ee("",!0)]),g("p",T1,A((h=d(e).players[u])==null?void 0:h.name),1),d(e).isHost&&u!==d(e).me?(E(),I("button",{key:0,type:"button",class:"text-[0.65rem] font-bold text-coral",onClick:f=>d(e).kick(u)}," remove ",8,k1)):Ee("",!0)])}),128)),(E(!0),I(q,null,Fe(Math.max(0,d(e).minPlayers-d(e).order.length),u=>(E(),I("li",{key:`gap-${u}`,class:"grid place-items-center"},[g("span",A1,[O(te,{name:"users",size:20})])]))),128))])]),g("div",R1,[o[6]||(o[6]=g("h2",{class:"font-display text-lg font-bold text-ink"},"Game",-1)),o[7]||(o[7]=g("p",{class:"mt-3 font-display text-sm font-semibold text-ink-soft"},"Rounds",-1)),g("div",N1,[(E(!0),I(q,null,Fe(d(e).roundChoices,u=>(E(),I("button",{key:u,type:"button",disabled:!d(e).isHost,class:le(["rounded-2xl py-2.5 font-display text-lg font-bold transition disabled:opacity-60",d(e).roundsTotal===u?"bg-violet-600 text-white shadow-inset":"bg-surface text-ink"]),onClick:c=>d(e).setRounds(u)},A(u),11,P1))),128))]),o[8]||(o[8]=g("p",{class:"mt-4 font-display text-sm font-semibold text-ink-soft"},"Time to answer",-1)),g("div",O1,[(E(!0),I(q,null,Fe(d(e).secondsChoices,u=>{var c,h;return E(),I("button",{key:u,type:"button",disabled:!d(e).isHost,class:le(["rounded-2xl py-2.5 font-display text-sm font-bold transition disabled:opacity-60",(((h=(c=d(e).room)==null?void 0:c.settings)==null?void 0:h.answerSeconds)??0)===u?"bg-sky text-white shadow-inset":"bg-surface text-ink"]),onClick:f=>d(e).setAnswerSeconds(u)},A(i(u)),11,M1)}),128))]),g("p",D1,[W(" Everyone gets a turn to write the question, in the order you joined. "+A(d(e).roundsTotal)+" rounds with "+A(d(e).order.length)+" players means ",1),g("strong",L1,A(d(e).roundsTotal>=d(e).order.length?"everyone asks at least once":`the first ${d(e).roundsTotal} of you ask`),1),o[5]||(o[5]=W(". ",-1))])]),g("div",F1,[d(e).isHost?(E(),gs(ze,{key:0,tone:"grass",size:"lg",block:"",disabled:!d(e).canStart||d(e).busy,onClick:o[1]||(o[1]=u=>d(e).startGame())},{default:Me(()=>[O(te,{name:"play",size:22}),W(" "+A(d(e).order.length<d(e).minPlayers?`Need ${d(e).minPlayers} players`:"Start the game"),1)]),_:1},8,["disabled"])):(E(),I("p",$1," Waiting for "+A(((l=d(e).players[(a=d(e).room)==null?void 0:a.hostId])==null?void 0:l.name)??"the host")+" to start… ",1)),O(ze,{tone:"lilac",size:"md",block:"",class:"mt-3",onClick:o[2]||(o[2]=u=>d(e).go("howto"))},{default:Me(()=>[O(te,{name:"book",size:18}),o[9]||(o[9]=W(" How to play ",-1))]),_:1})])])}}},B1={class:"overflow-hidden rounded-3xl bg-ink-deep"},H1={class:"px-4 py-3 text-center"},W1={class:"font-display text-xs font-bold uppercase tracking-wide text-white/55"},V1={class:"mt-0.5 font-display text-3xl font-bold leading-tight text-sunny"},j1={class:"font-display text-sm font-bold text-white"},z1={class:"pill bg-white/25 text-white"},q1={class:"mt-1.5 space-y-1.5"},G1={class:"min-w-0 flex-1 truncate font-display text-base font-bold text-ink"},K1={class:"min-w-0 truncate text-sm font-semibold text-ink-soft"},Y1={class:"mt-1.5 space-y-1.5"},Q1={class:"min-w-0 flex-1 truncate font-display text-base font-bold text-ink"},J1={class:"min-w-0 truncate text-sm font-semibold text-ink-soft"},X1={class:"mt-1.5 space-y-1.5"},Z1={class:"min-w-0 flex-1 truncate font-display text-base font-bold text-ink-faint"},am={__name:"RoundBreakdown",props:{rows:{type:Array,required:!0},authorName:{type:String,default:""},authorAnswer:{type:String,default:""},caught:{type:Number,default:0},mine:{type:String,default:""}},setup(t){const e=t,n=Ue(()=>e.rows.find(a=>a.isAuthor)??null),s=Ue(()=>e.rows.filter(a=>a.caught)),i=Ue(()=>e.rows.filter(a=>!a.caught&&!a.isAuthor&&a.answered)),r=Ue(()=>e.rows.filter(a=>!a.answered&&!a.isAuthor)),o=Ue(()=>e.rows.filter(a=>!a.isAuthor).length);return(a,l)=>{var u;return E(),I("div",null,[g("div",B1,[g("div",H1,[g("p",W1,A(t.authorName)+" was thinking ",1),g("p",V1,A(t.authorAnswer||"—"),1)]),g("div",{class:le(["flex items-center justify-between px-4 py-2.5",t.caught>0?"bg-coral":"bg-grass"])},[g("p",j1,[t.caught>0?(E(),I(q,{key:0},[W("Caught "+A(t.caught)+" of "+A(o.value),1)],64)):(E(),I(q,{key:1},[W("Caught nobody")],64))]),g("span",z1,A(t.authorName)+" +"+A(((u=n.value)==null?void 0:u.points)??0),1)],2)]),s.value.length?(E(),I(q,{key:0},[l[1]||(l[1]=g("p",{class:"mt-4 font-display text-sm font-bold text-ink-soft"}," Said the same thing — 0 points ",-1)),g("ul",q1,[(E(!0),I(q,null,Fe(s.value,c=>(E(),I("li",{key:c.uid,class:le(["flex items-center gap-3 rounded-2xl bg-coral/10 px-3 py-2",c.uid===t.mine?"ring-[3px] ring-sunny":""])},[O(te,{name:"close",size:16,class:"shrink-0 text-coral",stroke:3}),g("span",G1,A(c.name),1),g("span",K1,A(c.answer),1),l[0]||(l[0]=g("strong",{class:"w-6 text-right font-display text-base text-ink-faint"},"0",-1))],2))),128))])],64)):Ee("",!0),i.value.length?(E(),I(q,{key:1},[l[3]||(l[3]=g("p",{class:"mt-4 font-display text-sm font-bold text-ink-soft"}," Got away — 1 point each ",-1)),g("ul",Y1,[(E(!0),I(q,null,Fe(i.value,c=>(E(),I("li",{key:c.uid,class:le(["flex items-center gap-3 rounded-2xl bg-grass/10 px-3 py-2",c.uid===t.mine?"ring-[3px] ring-sunny":""])},[O(te,{name:"check",size:16,class:"shrink-0 text-grass-deep",stroke:3}),g("span",Q1,A(c.name),1),g("span",J1,A(c.answer),1),l[2]||(l[2]=g("strong",{class:"w-6 text-right font-display text-base text-grass-deep"},"+1",-1))],2))),128))])],64)):Ee("",!0),r.value.length?(E(),I(q,{key:2},[l[5]||(l[5]=g("p",{class:"mt-4 font-display text-sm font-bold text-ink-faint"}," Didn't answer — 0 points ",-1)),g("ul",X1,[(E(!0),I(q,null,Fe(r.value,c=>(E(),I("li",{key:c.uid,class:le(["flex items-center gap-3 rounded-2xl bg-surface px-3 py-2",c.uid===t.mine?"ring-[3px] ring-sunny":""])},[O(te,{name:"clock",size:16,class:"shrink-0 text-ink-faint"}),g("span",Z1,A(c.name),1),l[4]||(l[4]=g("strong",{class:"w-6 text-right font-display text-base text-ink-faint"},"0",-1))],2))),128))])],64)):Ee("",!0)])}}},eI={class:"flex flex-1 flex-col"},tI={class:"flex items-center justify-between gap-2 px-1"},nI={class:"pill bg-white/20 text-white"},sI={class:"text-sunny"},iI={key:1,class:"pill bg-white/20 text-white"},rI={key:0,class:"mt-3 flex flex-1 flex-col"},oI={key:0,class:"card p-5"},aI={class:"pill bg-tangerine text-white"},lI={class:"mt-4 block"},cI=["maxlength"],uI={class:"mt-4 block"},hI={class:"flex items-baseline justify-between gap-2"},dI=["maxlength"],fI={key:1,class:"card flex flex-1 flex-col items-center justify-center p-8 text-center"},pI={class:"mt-4 font-display text-2xl font-bold leading-tight text-ink"},gI={class:"mt-5 flex gap-1.5","aria-hidden":"true"},mI={class:"card p-5"},_I={class:"flex items-center gap-2"},yI={class:"font-display text-sm font-bold text-ink-soft"},vI={class:"mt-2 font-display text-2xl font-bold leading-tight text-ink"},wI={class:"mt-4 rounded-2xl bg-sunny/20 px-3 py-2 text-center text-xs font-bold text-ink"},bI={class:"mt-3 block"},xI={class:"flex items-baseline justify-between gap-2"},CI=["maxlength"],EI={key:1,class:"mt-5 rounded-3xl bg-grass/10 p-4 text-center"},SI={class:"pill bg-grass text-white"},II={class:"mt-2 font-display text-2xl font-bold text-ink"},TI={class:"card mt-3 p-4"},kI={class:"flex items-center justify-between"},AI={class:"font-display text-sm font-bold text-ink-soft"},RI={key:0,class:"text-xs font-semibold text-ink-faint"},NI={class:"mt-3 flex flex-wrap gap-2"},PI={key:0,class:"absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-grass text-white ring-2 ring-white"},OI={key:0,class:"card flex flex-1 items-center justify-center p-8"},MI={class:"card p-5"},DI={class:"font-display text-sm font-bold text-ink-soft"},LI={class:"mt-1 font-display text-xl font-bold leading-tight text-ink"},FI={key:1,class:"mt-3 text-center text-sm font-semibold text-white/70"},$I={key:1,class:"card mt-3 p-4"},UI={class:"divide-y divide-surface-sink"},BI={class:"min-w-0 flex-1"},HI={class:"truncate font-display text-base font-bold text-ink"},WI={key:0,class:"text-ink-faint"},VI={class:"text-xs font-semibold text-ink-soft"},jI={key:0,class:"text-tangerine"},zI={key:1},qI={key:2},GI={key:3,class:"text-coral"},KI=["onClick"],YI={key:2,class:"card mt-3 p-4"},QI={class:"mt-2 divide-y divide-surface-sink"},JI={class:"min-w-0 flex-1 truncate font-display text-base font-bold text-ink"},XI={key:0,class:"text-ink-faint"},ZI={key:0,class:"pill bg-grass/15 text-grass-deep"},eT={class:"w-10 text-right font-display text-xl font-bold text-ink"},tT={key:3,class:"card mt-3 flex flex-1 flex-col p-4"},nT={key:0,class:"py-8 text-center text-sm text-ink-faint"},sT={class:"break-words text-sm font-semibold"},iT={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},rT={class:"safe-b sticky bottom-0 mt-3 grid grid-cols-4 gap-1 pt-2"},oT=["aria-pressed","onClick"],aT={key:0,class:"absolute right-2 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-coral px-1 text-[0.6rem] text-white"},nl={__name:"GameView",setup(t){const e=As(),n=tc(null),s=[{id:"round",icon:"bulb",label:"Round"},{id:"players",icon:"users",label:"Players"},{id:"board",icon:"trophy",label:"Board"},{id:"chat",icon:"chat",label:"Chat"}],i=Ue(()=>e.secondsLeft!==null&&e.secondsLeft<=10);return ki(()=>e.chat.length,async()=>{var r;e.tab==="chat"&&(await nc(),(r=n.value)==null||r.scrollTo({top:n.value.scrollHeight}))}),(r,o)=>{var a,l,u;return E(),I("div",eI,[g("div",tI,[g("span",nI,[o[13]||(o[13]=W(" Round ",-1)),g("strong",sI,A(d(e).roundNo),1),W(" / "+A(d(e).roundsTotal),1)]),d(e).secondsLeft!==null?(E(),I("span",{key:0,class:le(["pill",i.value?"bg-coral text-white animate-ring-pulse":"bg-white/20 text-white"])},[O(te,{name:"clock",size:15}),W(" "+A(d(e).secondsLeft)+"s ",1)],2)):d(e).phase==="answer"?(E(),I("span",iI,A(d(e).answeredCount)+" / "+A(d(e).order.length)+" in ",1)):Ee("",!0)]),d(e).tab==="round"?(E(),I("div",rI,[d(e).phase==="write"?(E(),I(q,{key:0},[d(e).iAmAuthor?(E(),I("div",oI,[g("span",aI,[O(te,{name:"bulb",size:15}),o[14]||(o[14]=W(" Your round ",-1))]),o[19]||(o[19]=g("h2",{class:"mt-2 font-display text-2xl font-bold leading-tight text-ink"}," Write a question ",-1)),o[20]||(o[20]=g("p",{class:"mt-1 text-sm leading-snug text-ink-soft"}," Then answer it yourself. You get 1 point for asking, and 1 more for every player who lands on the same answer as you — so pick the one most of the room will think of. ",-1)),g("label",lI,[o[15]||(o[15]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},"The question",-1)),Pn(g("textarea",{"onUpdate:modelValue":o[0]||(o[0]=c=>d(e).questionDraft=c),rows:"2",maxlength:d(e).maxQuestion,placeholder:"Name a popular superhero.",class:"mt-1.5 w-full resize-none rounded-2xl border-2 border-surface-sink bg-surface px-4 py-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,8,cI),[[On,d(e).questionDraft]])]),g("button",{type:"button",class:"flex items-center gap-1.5 font-display text-sm font-bold text-violet-600 transition hover:text-violet-800",onClick:o[1]||(o[1]=c=>d(e).suggestPrompt())},[O(te,{name:"sparkle",size:16}),o[16]||(o[16]=W(" Give me one ",-1))]),g("label",uI,[g("span",hI,[o[17]||(o[17]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},[W(" Your answer "),g("span",{class:"text-ink-faint"},"— secret until the reveal")],-1)),g("span",{class:le(["font-display text-xs font-bold",d(e).authorAnswerProblem?"text-coral":"text-ink-faint"])},A(d(e).authorAnswerWords)+"/"+A(d(e).maxWords)+" words ",3)]),Pn(g("input",{"onUpdate:modelValue":o[2]||(o[2]=c=>d(e).authorAnswerDraft=c),type:"text",maxlength:d(e).maxAnswer,spellcheck:"false",placeholder:"Bottle",class:le(["mt-1.5 h-12 w-full rounded-2xl border-2 bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:outline-none",d(e).authorAnswerProblem?"border-coral focus:border-coral":"border-surface-sink focus:border-violet-500"]),onKeyup:o[3]||(o[3]=Us(c=>d(e).sendQuestion(),["enter"]))},null,42,dI),[[On,d(e).authorAnswerDraft]]),g("span",{class:le(["mt-1 block font-display text-xs font-bold",d(e).authorAnswerProblem?"text-coral":"text-ink-faint"])},A(d(e).authorAnswerProblem??"One or two words only."),3)]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-4",disabled:d(e).busy,onClick:o[4]||(o[4]=c=>d(e).sendQuestion())},{default:Me(()=>[O(te,{name:"play",size:20}),o[18]||(o[18]=W(" Put it to the room ",-1))]),_:1},8,["disabled"])])):(E(),I("div",fI,[O(Mt,{seed:d(e).authorUid??"x",size:78,ring:"turn",class:"animate-bob"},null,8,["seed"]),g("h2",pI,A(d(e).authorName)+" is writing ",1),o[21]||(o[21]=g("p",{class:"mt-1.5 text-sm leading-snug text-ink-soft"}," They're thinking of a question — and the answer they hope you'll give. ",-1)),g("div",gI,[(E(),I(q,null,Fe(3,c=>g("span",{key:c,class:"h-2.5 w-2.5 rounded-full bg-violet-400 animate-bob",style:ur({animationDelay:`${c*140}ms`})},null,4)),64))])]))],64)):d(e).phase==="answer"?(E(),I(q,{key:1},[g("div",mI,[g("div",_I,[O(Mt,{seed:d(e).authorUid??"x",size:32},null,8,["seed"]),g("span",yI,A(d(e).authorName)+" asks ",1)]),g("h2",vI,A(d(e).question),1),d(e).hasAnswered?(E(),I("div",EI,[g("span",SI,[O(te,{name:"check",size:14}),o[25]||(o[25]=W(" Locked in",-1))]),g("p",II,A(d(e).myAnswer),1)])):(E(),I(q,{key:0},[g("p",wI," Try NOT to say what "+A(d(e).authorName)+" said. Anything else scores you a point. ",1),g("label",bI,[g("span",xI,[o[22]||(o[22]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},"Your answer",-1)),g("span",{class:le(["font-display text-xs font-bold",d(e).answerDraftProblem?"text-coral":"text-ink-faint"])},A(d(e).answerDraftWords)+"/"+A(d(e).maxWords)+" words ",3)]),Pn(g("input",{"onUpdate:modelValue":o[5]||(o[5]=c=>d(e).answerDraft=c),type:"text",maxlength:d(e).maxAnswer,spellcheck:"false",autofocus:"",placeholder:"One or two words",class:le(["mt-1.5 h-14 w-full rounded-2xl border-2 bg-surface px-4 text-center font-display text-xl font-bold text-ink placeholder:font-body placeholder:text-base placeholder:font-normal placeholder:text-ink-faint focus:outline-none",d(e).answerDraftProblem?"border-coral focus:border-coral":"border-surface-sink focus:border-violet-500"]),onKeyup:o[6]||(o[6]=Us(c=>d(e).sendAnswer(),["enter"]))},null,42,CI),[[On,d(e).answerDraft]]),g("span",{class:le(["mt-1 block text-center font-display text-xs font-bold",d(e).answerDraftProblem?"text-coral":"text-ink-faint"])},A(d(e).answerDraftProblem??"One or two words only."),3)]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-3",disabled:d(e).busy||!!d(e).answerDraftProblem,onClick:o[7]||(o[7]=c=>d(e).sendAnswer())},{default:Me(()=>[O(te,{name:"check",size:20,stroke:3}),o[23]||(o[23]=W(" Lock it in ",-1))]),_:1},8,["disabled"]),o[24]||(o[24]=g("p",{class:"mt-2 text-center text-xs text-ink-faint"}," You can't change it once it's in. ",-1))],64))]),g("div",TI,[g("div",kI,[g("p",AI,A(d(e).answeredCount)+" of "+A(d(e).order.length)+" answered ",1),d(e).waitingOn.length?(E(),I("span",RI," waiting for "+A(d(e).waitingOn.join(", ")),1)):Ee("",!0)]),g("div",NI,[(E(!0),I(q,null,Fe(d(e).order,c=>(E(),I("div",{key:c,class:"relative"},[O(Mt,{seed:c,size:42,ring:d(e).answeredFlags[c]?"done":"dim"},null,8,["seed","ring"]),d(e).answeredFlags[c]?(E(),I("span",PI,[O(te,{name:"check",size:11,stroke:3})])):Ee("",!0)]))),128))]),d(e).isHost&&d(e).waitingOn.length?(E(),gs(ze,{key:0,tone:"lilac",size:"sm",block:"",class:"mt-3",onClick:o[8]||(o[8]=c=>d(e).closeNow())},{default:Me(()=>[...o[26]||(o[26]=[W(" Call time and score it ",-1)])]),_:1})):Ee("",!0)])],64)):d(e).phase==="reveal"?(E(),I(q,{key:2},[d(e).scoring?(E(),I("div",OI,[...o[27]||(o[27]=[g("p",{class:"font-display text-lg font-bold text-ink-soft"},"Working out the score…",-1)])])):(E(),I(q,{key:1},[g("div",MI,[g("p",DI,A(((a=d(e).lastRound)==null?void 0:a.creatorName)||d(e).authorName)+" asked ",1),g("h2",LI,A(((l=d(e).lastRound)==null?void 0:l.question)||d(e).question),1),g("div",{class:le(["mt-4 rounded-3xl p-4 text-center",d(e).myRoundScore>0?"bg-grass/10":"bg-surface"])},[o[28]||(o[28]=g("p",{class:"font-display text-sm font-bold text-ink-soft"},"You scored",-1)),g("p",{class:le(["font-display text-4xl font-bold",d(e).myRoundScore>0?"text-grass-deep":"text-ink-faint"])}," +"+A(d(e).myRoundScore),3)],2),O(am,{class:"mt-5",rows:d(e).breakdown,mine:d(e).me,"author-name":((u=d(e).lastRound)==null?void 0:u.creatorName)??d(e).authorName,"author-answer":d(e).authorAnswer,caught:d(e).caughtCount},null,8,["rows","mine","author-name","author-answer","caught"])]),d(e).isHost?(E(),gs(ze,{key:0,tone:"grass",size:"lg",block:"",class:"mt-3",disabled:d(e).busy,onClick:o[9]||(o[9]=c=>d(e).nextRound())},{default:Me(()=>{var c;return[O(te,{name:"play",size:20}),W(" Round "+A(d(e).roundNo+1)+" — "+A((c=d(e).players[d(e).order[d(e).roundNo%d(e).order.length]])==null?void 0:c.name)+" asks ",1)]}),_:1},8,["disabled"])):(E(),I("p",FI," Waiting for the host to start the next round… "))],64))],64)):Ee("",!0)])):d(e).tab==="players"?(E(),I("div",$I,[g("ul",UI,[(E(!0),I(q,null,Fe(d(e).order,(c,h)=>{var f,w,y;return E(),I("li",{key:c,class:"flex items-center gap-3 py-2.5"},[O(Mt,{seed:c,size:40,ring:c===d(e).authorUid?"turn":""},null,8,["seed","ring"]),g("div",BI,[g("p",HI,[W(A((f=d(e).players[c])==null?void 0:f.name)+" ",1),c===d(e).me?(E(),I("span",WI,"(you)")):Ee("",!0)]),g("p",VI,[c===d(e).authorUid?(E(),I("span",jI,"asking this round")):c===((w=d(e).room)==null?void 0:w.hostId)?(E(),I("span",zI,"host")):(E(),I("span",qI,"seat "+A(h+1),1)),((y=d(e).players[c])==null?void 0:y.online)===!1?(E(),I("span",GI," · offline")):Ee("",!0)])]),d(e).isHost&&c!==d(e).me?(E(),I("button",{key:0,type:"button",class:"rounded-xl px-2 py-1 font-display text-xs font-bold text-coral transition hover:bg-coral/10",onClick:v=>d(e).kick(c)}," Remove ",8,KI)):Ee("",!0)])}),128))])])):d(e).tab==="board"?(E(),I("div",YI,[o[29]||(o[29]=g("h2",{class:"font-display text-lg font-bold text-ink"},"Standings",-1)),g("ul",QI,[(E(!0),I(q,null,Fe(d(e).matchTable,(c,h)=>(E(),I("li",{key:c.uid,class:"flex items-center gap-3 py-2.5"},[g("span",{class:le(["grid h-8 w-8 shrink-0 place-items-center rounded-xl font-display text-sm font-bold",h===0&&c.total>0?"bg-sunny text-ink":"bg-surface text-ink-faint"])},A(h+1),3),O(Mt,{seed:c.uid,size:36},null,8,["seed"]),g("p",JI,[W(A(c.name),1),c.uid===d(e).me?(E(),I("span",XI," (you)")):Ee("",!0)]),c.round>0?(E(),I("span",ZI,"+"+A(c.round),1)):Ee("",!0),g("strong",eT,A(c.total),1)]))),128))])])):d(e).tab==="chat"?(E(),I("div",tT,[g("div",{ref_key:"chatBox",ref:n,class:"no-bar min-h-[12rem] flex-1 space-y-2 overflow-y-auto"},[d(e).chat.length?Ee("",!0):(E(),I("p",nT," Nothing said yet. ")),(E(!0),I(q,null,Fe(d(e).chat,(c,h)=>(E(),I("div",{key:h,class:le(["flex gap-2",c.uid===d(e).me?"flex-row-reverse":""])},[O(Mt,{seed:c.uid,size:28,class:"mt-0.5 shrink-0"},null,8,["seed"]),g("div",{class:le(["max-w-[76%] rounded-2xl px-3 py-1.5",c.uid===d(e).me?"bg-violet-600 text-white":"bg-surface text-ink"])},[g("p",{class:le(["font-display text-[0.7rem] font-bold",c.uid===d(e).me?"text-white/70":"text-ink-faint"])},A(c.name),3),g("p",sT,A(c.text),1)],2)],2))),128))],512),g("div",iT,[Pn(g("input",{"onUpdate:modelValue":o[10]||(o[10]=c=>d(e).chatDraft=c),type:"text",maxlength:"200",placeholder:"Say something",class:"h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-3 font-body text-sm font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:o[11]||(o[11]=Us(c=>d(e).sendChat(),["enter"]))},null,544),[[On,d(e).chatDraft]]),O(ze,{tone:"violet",size:"sm",disabled:!d(e).chatDraft.trim(),onClick:o[12]||(o[12]=c=>d(e).sendChat())},{default:Me(()=>[...o[30]||(o[30]=[W(" Send ",-1)])]),_:1},8,["disabled"])])])):Ee("",!0),g("nav",rT,[(E(),I(q,null,Fe(s,c=>g("button",{key:c.id,type:"button",class:le(["relative flex flex-col items-center gap-0.5 rounded-2xl py-2 font-display text-[0.7rem] font-bold transition",d(e).tab===c.id?"bg-white text-violet-700 shadow-card":"text-white/70"]),"aria-pressed":d(e).tab===c.id,onClick:h=>d(e).openTab(c.id)},[O(te,{name:c.icon,size:19},null,8,["name"]),W(" "+A(c.label)+" ",1),c.id==="chat"&&d(e).unreadChat?(E(),I("span",aT,A(d(e).unreadChat),1)):Ee("",!0)],10,oT)),64))])])}}};var cu={};(function t(e,n,s,i){var r=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),o=typeof Path2D=="function"&&typeof DOMMatrix=="function",a=function(){if(!e.OffscreenCanvas)return!1;try{var C=new OffscreenCanvas(1,1),_=C.getContext("2d");_.fillRect(0,0,1,1);var j=C.transferToImageBitmap();_.createPattern(j,"no-repeat")}catch{return!1}return!0}();function l(){}function u(C){var _=n.exports.Promise,j=_!==void 0?_:e.Promise;return typeof j=="function"?new j(C):(C(l,l),null)}var c=function(C,_){return{transform:function(j){if(C)return j;if(_.has(j))return _.get(j);var ee=new OffscreenCanvas(j.width,j.height),oe=ee.getContext("2d");return oe.drawImage(j,0,0),_.set(j,ee),ee},clear:function(){_.clear()}}}(a,new Map),h=function(){var C=Math.floor(16.666666666666668),_,j,ee={},oe=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(_=function(ce){var ae=Math.random();return ee[ae]=requestAnimationFrame(function Q(he){oe===he||oe+C-1<he?(oe=he,delete ee[ae],ce()):ee[ae]=requestAnimationFrame(Q)}),ae},j=function(ce){ee[ce]&&cancelAnimationFrame(ee[ce])}):(_=function(ce){return setTimeout(ce,C)},j=function(ce){return clearTimeout(ce)}),{frame:_,cancel:j}}(),f=function(){var C,_,j={};function ee(oe){function ce(ae,Q){oe.postMessage({options:ae||{},callback:Q})}oe.init=function(Q){var he=Q.transferControlToOffscreen();oe.postMessage({canvas:he},[he])},oe.fire=function(Q,he,be){if(_)return ce(Q,null),_;var We=Math.random().toString(36).slice(2);return _=u(function(p){function m(x){x.data.callback===We&&(delete j[We],oe.removeEventListener("message",m),_=null,c.clear(),be(),p())}oe.addEventListener("message",m),ce(Q,We),j[We]=m.bind(null,{data:{callback:We}})}),_},oe.reset=function(){oe.postMessage({reset:!0});for(var Q in j)j[Q](),delete j[Q]}}return function(){if(C)return C;if(!s&&r){var oe=["var CONFETTI, SIZE = {}, module = {};","("+t.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{C=new Worker(URL.createObjectURL(new Blob([oe])))}catch(ce){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",ce),null}ee(C)}return C}}(),w={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function y(C,_){return _?_(C):C}function v(C){return C!=null}function b(C,_,j){return y(C&&v(C[_])?C[_]:w[_],j)}function P(C){return C<0?0:Math.floor(C)}function k(C,_){return Math.floor(Math.random()*(_-C))+C}function B(C){return parseInt(C,16)}function V(C){return C.map(se)}function se(C){var _=String(C).replace(/[^0-9a-f]/gi,"");return _.length<6&&(_=_[0]+_[0]+_[1]+_[1]+_[2]+_[2]),{r:B(_.substring(0,2)),g:B(_.substring(2,4)),b:B(_.substring(4,6))}}function ne(C){var _=b(C,"origin",Object);return _.x=b(_,"x",Number),_.y=b(_,"y",Number),_}function ue(C){C.width=document.documentElement.clientWidth,C.height=document.documentElement.clientHeight}function H(C){var _=C.getBoundingClientRect();C.width=_.width,C.height=_.height}function z(C){var _=document.createElement("canvas");return _.style.position="fixed",_.style.top="0px",_.style.left="0px",_.style.pointerEvents="none",_.style.zIndex=C,_}function re(C,_,j,ee,oe,ce,ae,Q,he){C.save(),C.translate(_,j),C.rotate(ce),C.scale(ee,oe),C.arc(0,0,1,ae,Q,he),C.restore()}function ve(C){var _=C.angle*(Math.PI/180),j=C.spread*(Math.PI/180);return{x:C.x,y:C.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:C.startVelocity*.5+Math.random()*C.startVelocity,angle2D:-_+(.5*j-Math.random()*j),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:C.color,shape:C.shape,tick:0,totalTicks:C.ticks,decay:C.decay,drift:C.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:C.gravity*3,ovalScalar:.6,scalar:C.scalar,flat:C.flat}}function $(C,_){_.x+=Math.cos(_.angle2D)*_.velocity+_.drift,_.y+=Math.sin(_.angle2D)*_.velocity+_.gravity,_.velocity*=_.decay,_.flat?(_.wobble=0,_.wobbleX=_.x+10*_.scalar,_.wobbleY=_.y+10*_.scalar,_.tiltSin=0,_.tiltCos=0,_.random=1):(_.wobble+=_.wobbleSpeed,_.wobbleX=_.x+10*_.scalar*Math.cos(_.wobble),_.wobbleY=_.y+10*_.scalar*Math.sin(_.wobble),_.tiltAngle+=.1,_.tiltSin=Math.sin(_.tiltAngle),_.tiltCos=Math.cos(_.tiltAngle),_.random=Math.random()+2);var j=_.tick++/_.totalTicks,ee=_.x+_.random*_.tiltCos,oe=_.y+_.random*_.tiltSin,ce=_.wobbleX+_.random*_.tiltCos,ae=_.wobbleY+_.random*_.tiltSin;if(C.fillStyle="rgba("+_.color.r+", "+_.color.g+", "+_.color.b+", "+(1-j)+")",C.beginPath(),o&&_.shape.type==="path"&&typeof _.shape.path=="string"&&Array.isArray(_.shape.matrix))C.fill(fe(_.shape.path,_.shape.matrix,_.x,_.y,Math.abs(ce-ee)*.1,Math.abs(ae-oe)*.1,Math.PI/10*_.wobble));else if(_.shape.type==="bitmap"){var Q=Math.PI/10*_.wobble,he=Math.abs(ce-ee)*.1,be=Math.abs(ae-oe)*.1,We=_.shape.bitmap.width*_.scalar,p=_.shape.bitmap.height*_.scalar,m=new DOMMatrix([Math.cos(Q)*he,Math.sin(Q)*he,-Math.sin(Q)*be,Math.cos(Q)*be,_.x,_.y]);m.multiplySelf(new DOMMatrix(_.shape.matrix));var x=C.createPattern(c.transform(_.shape.bitmap),"no-repeat");x.setTransform(m),C.globalAlpha=1-j,C.fillStyle=x,C.fillRect(_.x-We/2,_.y-p/2,We,p),C.globalAlpha=1}else if(_.shape==="circle")C.ellipse?C.ellipse(_.x,_.y,Math.abs(ce-ee)*_.ovalScalar,Math.abs(ae-oe)*_.ovalScalar,Math.PI/10*_.wobble,0,2*Math.PI):re(C,_.x,_.y,Math.abs(ce-ee)*_.ovalScalar,Math.abs(ae-oe)*_.ovalScalar,Math.PI/10*_.wobble,0,2*Math.PI);else if(_.shape==="star")for(var S=Math.PI/2*3,T=4*_.scalar,N=8*_.scalar,M=_.x,D=_.y,L=5,R=Math.PI/L;L--;)M=_.x+Math.cos(S)*N,D=_.y+Math.sin(S)*N,C.lineTo(M,D),S+=R,M=_.x+Math.cos(S)*T,D=_.y+Math.sin(S)*T,C.lineTo(M,D),S+=R;else C.moveTo(Math.floor(_.x),Math.floor(_.y)),C.lineTo(Math.floor(_.wobbleX),Math.floor(oe)),C.lineTo(Math.floor(ce),Math.floor(ae)),C.lineTo(Math.floor(ee),Math.floor(_.wobbleY));return C.closePath(),C.fill(),_.tick<_.totalTicks}function we(C,_,j,ee,oe){var ce=_.slice(),ae=C.getContext("2d"),Q,he,be=u(function(We){function p(){Q=he=null,ae.clearRect(0,0,ee.width,ee.height),c.clear(),oe(),We()}function m(){s&&!(ee.width===i.width&&ee.height===i.height)&&(ee.width=C.width=i.width,ee.height=C.height=i.height),!ee.width&&!ee.height&&(j(C),ee.width=C.width,ee.height=C.height),ae.clearRect(0,0,ee.width,ee.height),ce=ce.filter(function(x){return $(ae,x)}),ce.length?Q=h.frame(m):p()}Q=h.frame(m),he=p});return{addFettis:function(We){return ce=ce.concat(We),be},canvas:C,promise:be,reset:function(){Q&&h.cancel(Q),he&&he()}}}function Ke(C,_){var j=!C,ee=!!b(_||{},"resize"),oe=!1,ce=b(_,"disableForReducedMotion",Boolean),ae=r&&!!b(_||{},"useWorker"),Q=ae?f():null,he=j?ue:H,be=C&&Q?!!C.__confetti_initialized:!1,We=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,p;function m(S,T,N){for(var M=b(S,"particleCount",P),D=b(S,"angle",Number),L=b(S,"spread",Number),R=b(S,"startVelocity",Number),G=b(S,"decay",Number),U=b(S,"gravity",Number),K=b(S,"drift",Number),X=b(S,"colors",V),me=b(S,"ticks",Number),Ie=b(S,"shapes"),Te=b(S,"scalar"),Ge=!!b(S,"flat"),Ye=ne(S),mt=M,_t=[],Pt=C.width*Ye.x,kr=C.height*Ye.y;mt--;)_t.push(ve({x:Pt,y:kr,angle:D,spread:L,startVelocity:R,color:X[mt%X.length],shape:Ie[k(0,Ie.length)],ticks:me,decay:G,gravity:U,drift:K,scalar:Te,flat:Ge}));return p?p.addFettis(_t):(p=we(C,_t,he,T,N),p.promise)}function x(S){var T=ce||b(S,"disableForReducedMotion",Boolean),N=b(S,"zIndex",Number);if(T&&We)return u(function(R){R()});j&&p?C=p.canvas:j&&!C&&(C=z(N),document.body.appendChild(C)),ee&&!be&&he(C);var M={width:C.width,height:C.height};Q&&!be&&Q.init(C),be=!0,Q&&(C.__confetti_initialized=!0);function D(){if(Q){var R={getBoundingClientRect:function(){if(!j)return C.getBoundingClientRect()}};he(R),Q.postMessage({resize:{width:R.width,height:R.height}});return}M.width=M.height=null}function L(){p=null,ee&&(oe=!1,e.removeEventListener("resize",D)),j&&C&&(document.body.contains(C)&&document.body.removeChild(C),C=null,be=!1)}return ee&&!oe&&(oe=!0,e.addEventListener("resize",D,!1)),Q?Q.fire(S,M,L):m(S,M,L)}return x.reset=function(){Q&&Q.reset(),p&&p.reset()},x}var wt;function Se(){return wt||(wt=Ke(null,{useWorker:!0,resize:!0})),wt}function fe(C,_,j,ee,oe,ce,ae){var Q=new Path2D(C),he=new Path2D;he.addPath(Q,new DOMMatrix(_));var be=new Path2D;return be.addPath(he,new DOMMatrix([Math.cos(ae)*oe,Math.sin(ae)*oe,-Math.sin(ae)*ce,Math.cos(ae)*ce,j,ee])),be}function Re(C){if(!o)throw new Error("path confetti are not supported in this browser");var _,j;typeof C=="string"?_=C:(_=C.path,j=C.matrix);var ee=new Path2D(_),oe=document.createElement("canvas"),ce=oe.getContext("2d");if(!j){for(var ae=1e3,Q=ae,he=ae,be=0,We=0,p,m,x=0;x<ae;x+=2)for(var S=0;S<ae;S+=2)ce.isPointInPath(ee,x,S,"nonzero")&&(Q=Math.min(Q,x),he=Math.min(he,S),be=Math.max(be,x),We=Math.max(We,S));p=be-Q,m=We-he;var T=10,N=Math.min(T/p,T/m);j=[N,0,0,N,-Math.round(p/2+Q)*N,-Math.round(m/2+he)*N]}return{type:"path",path:_,matrix:j}}function on(C){var _,j=1,ee="#000000",oe='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof C=="string"?_=C:(_=C.text,j="scalar"in C?C.scalar:j,oe="fontFamily"in C?C.fontFamily:oe,ee="color"in C?C.color:ee);var ce=10*j,ae=""+ce+"px "+oe,Q=new OffscreenCanvas(ce,ce),he=Q.getContext("2d");he.font=ae;var be=he.measureText(_),We=Math.ceil(be.actualBoundingBoxRight+be.actualBoundingBoxLeft),p=Math.ceil(be.actualBoundingBoxAscent+be.actualBoundingBoxDescent),m=2,x=be.actualBoundingBoxLeft+m,S=be.actualBoundingBoxAscent+m;We+=m+m,p+=m+m,Q=new OffscreenCanvas(We,p),he=Q.getContext("2d"),he.font=ae,he.fillStyle=ee,he.fillText(_,x,S);var T=1/j;return{type:"bitmap",bitmap:Q.transferToImageBitmap(),matrix:[T,0,0,T,-We*T/2,-p*T/2]}}n.exports=function(){return Se().apply(this,arguments)},n.exports.reset=function(){Se().reset()},n.exports.create=Ke,n.exports.shapeFromPath=Re,n.exports.shapeFromText=on})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),cu,!1);const lm=cu.exports;cu.exports.create;const lT={class:"flex flex-1 flex-col"},cT={class:"px-1 text-center"},uT={class:"mt-1 font-display text-4xl font-bold leading-none text-white"},hT={class:"mt-2 font-display text-base font-semibold text-white/80"},dT={class:"card mt-5 p-4"},fT={class:"divide-y divide-surface-sink"},pT={class:"min-w-0 flex-1 truncate font-display text-lg font-bold text-ink"},gT={key:0,class:"text-ink-faint"},mT={class:"font-display text-2xl font-bold text-violet-700"},_T={key:0,class:"card mt-3 p-4"},yT={class:"mt-2 space-y-3"},vT={class:"font-display text-sm font-bold leading-snug text-ink"},wT={class:"mt-0.5 text-xs font-semibold text-ink-faint"},bT={class:"text-ink-soft"},xT={class:"mt-2 flex flex-wrap gap-1.5"},CT={__name:"GameOverView",setup(t){const e=As();dr(()=>{if(e.iWon)try{lm({particleCount:110,spread:74,origin:{y:.3},disableForReducedMotion:!0})}catch{}});const n=["bg-sunny text-ink","bg-surface-sink text-ink","bg-tangerine/30 text-ink"];return(s,i)=>(E(),I("div",lT,[g("div",cT,[O(te,{name:"trophy",size:56,class:"mx-auto text-sunny drop-shadow-[0_4px_0_rgba(74,43,166,0.45)]"}),g("h1",uT,A(d(e).winners.length>1?"A tie!":"Game over"),1),g("p",hT,[d(e).winners.length?d(e).iWon&&d(e).winners.length===1?(E(),I(q,{key:1},[W(" You read the room best. ")],64)):(E(),I(q,{key:2},[W(A(d(e).winners.map(r=>r.name).join(" & "))+" read the room best. ",1)],64)):(E(),I(q,{key:0},[W("Nobody matched anybody. Brutal.")],64))])]),g("div",dT,[g("ul",fT,[(E(!0),I(q,null,Fe(d(e).matchTable,(r,o)=>(E(),I("li",{key:r.uid,class:"flex items-center gap-3 py-3"},[g("span",{class:le(["grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-base font-bold",r.total>0?n[o]??"bg-surface text-ink-faint":"bg-surface text-ink-faint"])},A(o+1),3),O(Mt,{seed:r.uid,size:44,ring:o===0&&r.total>0?"done":""},null,8,["seed","ring"]),g("p",pT,[W(A(r.name),1),r.uid===d(e).me?(E(),I("span",gT," (you)")):Ee("",!0)]),g("strong",mT,A(r.total),1)]))),128))])]),d(e).history.length?(E(),I("div",_T,[i[1]||(i[1]=g("h2",{class:"font-display text-lg font-bold text-ink"},"The questions",-1)),g("ul",yT,[(E(!0),I(q,null,Fe(d(e).history,r=>(E(),I("li",{key:r.roundNo,class:"rounded-3xl bg-surface p-3"},[g("p",vT,A(r.question),1),g("p",wT,[W(A(r.creatorName)+" said ",1),g("strong",bT,A(r.answer),1),W(" · caught "+A(r.caught??0),1)]),g("div",xT,[(E(!0),I(q,null,Fe((r.rows??[]).filter(o=>!o.isAuthor&&o.answered),(o,a)=>(E(),I("span",{key:a,class:le(["rounded-full px-2.5 py-0.5 text-xs font-bold",o.caught?"bg-coral/15 text-coral-deep":"bg-grass/15 text-grass-deep"])},A(o.answer),3))),128))])]))),128))])])):Ee("",!0),O(ze,{tone:"white",size:"lg",block:"",class:"mt-4",onClick:i[0]||(i[0]=r=>d(e).leave())},{default:Me(()=>[O(te,{name:"exit",size:20}),i[2]||(i[2]=W(" Back to the start ",-1))]),_:1})]))}},ET={class:"flex flex-1 flex-col"},ST={class:"card mt-5 p-5"},IT={class:"flex items-baseline justify-between"},TT={class:"text-xs font-semibold text-ink-faint"},kT={class:"mt-3 space-y-2"},AT={class:"grid h-11 w-11 place-items-center rounded-2xl bg-surface font-display text-base font-bold text-ink-faint"},RT=["value","placeholder","onInput"],NT=["disabled","onClick"],PT={class:"mt-1.5 grid grid-cols-4 gap-2"},OT=["onClick"],Cd={__name:"SetupLocal",setup(t){const e=Jn(),n=As();return(s,i)=>(E(),I("div",ET,[i[10]||(i[10]=g("div",{class:"px-1 text-center"},[g("h1",{class:"font-display text-4xl font-bold leading-none text-white"},"Pass & play"),g("p",{class:"mt-2 text-sm font-semibold text-white/75"}," One phone, passed around. Everyone types their answer in private. ")],-1)),g("div",ST,[g("div",IT,[i[4]||(i[4]=g("h2",{class:"font-display text-lg font-bold text-ink"},"Who's playing?",-1)),g("span",TT,A(d(e).names.length)+"/"+A(d(e).maxPlayers),1)]),g("ul",kT,[(E(!0),I(q,null,Fe(d(e).names,(r,o)=>(E(),I("li",{key:o,class:"grid grid-cols-[auto_1fr_auto] gap-2"},[g("span",AT,A(o+1),1),g("input",{value:r,type:"text",maxlength:"14",spellcheck:"false",placeholder:`Player ${o+1}`,class:"h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onInput:a=>d(e).names[o]=a.target.value},null,40,RT),g("button",{type:"button",class:"grid h-11 w-11 place-items-center rounded-2xl text-ink-faint transition hover:bg-coral/10 hover:text-coral disabled:opacity-30",disabled:d(e).names.length<=d(e).minPlayers,"aria-label":"Remove this player",onClick:a=>d(e).removeName(o)},[O(te,{name:"close",size:18})],8,NT)]))),128))]),O(ze,{tone:"lilac",size:"sm",block:"",class:"mt-3",disabled:d(e).names.length>=d(e).maxPlayers,onClick:i[0]||(i[0]=r=>d(e).addName())},{default:Me(()=>[O(te,{name:"users",size:17}),i[5]||(i[5]=W(" Add a player ",-1))]),_:1},8,["disabled"]),i[9]||(i[9]=g("p",{class:"mt-5 font-display text-sm font-semibold text-ink-soft"},"Rounds",-1)),g("div",PT,[(E(!0),I(q,null,Fe(d(e).roundChoices,r=>(E(),I("button",{key:r,type:"button",class:le(["rounded-2xl py-2.5 font-display text-lg font-bold transition",d(e).rounds===r?"bg-violet-600 text-white shadow-inset":"bg-surface text-ink"]),onClick:o=>d(e).setRounds(r)},A(r),11,OT))),128))]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-5",disabled:!d(e).canStart,onClick:i[1]||(i[1]=r=>d(e).start())},{default:Me(()=>[O(te,{name:"play",size:22}),i[6]||(i[6]=W(" Start playing ",-1))]),_:1},8,["disabled"]),O(ze,{tone:"lilac",size:"md",block:"",class:"mt-3",onClick:i[2]||(i[2]=r=>d(e).go("howto"))},{default:Me(()=>[O(te,{name:"book",size:18}),i[7]||(i[7]=W(" How to play ",-1))]),_:1}),g("button",{type:"button",class:"mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-2 font-display text-sm font-bold text-ink-soft transition hover:text-violet-700",onClick:i[3]||(i[3]=r=>d(n).backToOnline())},[O(te,{name:"globe",size:17}),i[8]||(i[8]=W(" Play online instead ",-1))])])]))}},MT={class:"flex flex-1 flex-col"},DT={class:"card mt-4 p-5"},LT={class:"space-y-4"},FT={class:"min-w-0"},$T={class:"font-display text-base font-bold leading-tight text-ink"},UT={class:"mt-1 text-sm leading-snug text-ink-soft"},BT={__name:"HowToLocal",setup(t){const e=Jn(),n=[{icon:"bulb",tone:"bg-tangerine",t:"Hand the phone over",d:"A card covers the screen between every player. Only tap through when the named person is holding it."},{icon:"chat",tone:"bg-sky",t:"One writes, all answer",d:"Each round one player writes a question and their own answer. Everyone else answers it in turn, one or two words, without seeing the others."},{icon:"users",tone:"bg-grass",t:"Dodge, or be caught",d:"Say something different from the author and you score 1. Say the same and you score nothing, and the author scores 1 off you. The author also gets 1 just for asking."}];return(s,i)=>(E(),I("div",MT,[i[3]||(i[3]=g("h1",{class:"px-1 font-display text-3xl font-bold text-white"},"How to play",-1)),g("div",DT,[g("ol",LT,[(E(),I(q,null,Fe(n,(r,o)=>g("li",{key:r.t,class:"flex gap-3"},[g("span",{class:le(["grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-inset",r.tone])},[O(te,{name:r.icon,size:22},null,8,["name"])],2),g("div",FT,[g("p",$T,A(o+1)+". "+A(r.t),1),g("p",UT,A(r.d),1)])])),64))]),i[1]||(i[1]=g("p",{class:"mt-4 rounded-2xl bg-surface px-3 py-2 text-xs leading-snug text-ink-soft"},[W(" Answers are "),g("strong",{class:"text-ink"},"one or two words"),W(", and spelling is forgiven: "),g("em",null,"Spider-Man"),W(", "),g("em",null,"spiderman"),W(" and "),g("em",null,"SPIDER MAN"),W(" all count as the same answer. ")],-1))]),O(ze,{tone:"white",size:"lg",block:"",class:"mt-4",onClick:i[0]||(i[0]=r=>d(e).go("setup"))},{default:Me(()=>[O(te,{name:"check",size:20}),i[2]||(i[2]=W(" Got it ",-1))]),_:1})]))}},HT={class:"flex flex-1 flex-col items-center justify-center"},WT={class:"card w-full p-8 text-center"},VT={class:"mt-3 font-display text-4xl font-bold leading-none text-ink"},jT={class:"mt-3 text-sm leading-snug text-ink-soft"},zT={class:"mt-5 rounded-3xl bg-surface px-4 py-3"},qT={class:"flex items-center justify-center gap-2 font-display text-sm font-bold text-ink-soft"},GT={class:"mt-4 font-display text-sm font-bold text-white/70"},KT={__name:"HandoffLocal",setup(t){const e=Jn(),n=Ue(()=>e.isAuthorTurn&&!e.question);return(s,i)=>(E(),I("div",HT,[g("div",WT,[i[2]||(i[2]=g("p",{class:"font-display text-sm font-bold uppercase tracking-wide text-ink-faint"}," Pass the phone to ",-1)),O(Mt,{seed:`local-${d(e).seat}`,size:96,ring:"turn",class:"mx-auto mt-4 animate-pop-in"},null,8,["seed"]),g("h1",VT,A(d(e).holderName),1),g("p",jT,[n.value?(E(),I(q,{key:0},[W(" You're writing this round's question — and your own answer to it. ")],64)):(E(),I(q,{key:1},[W(" There's a question waiting. Nobody can see what you type. ")],64))]),g("div",zT,[g("p",qT,[O(te,{name:"eye-off",size:17}),i[1]||(i[1]=W(" Everyone else, look away ",-1))])]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-5",onClick:i[0]||(i[0]=r=>d(e).takeDevice())},{default:Me(()=>[W(" I'm "+A(d(e).holderName)+" ",1),O(te,{name:"chevron",size:20,class:"-rotate-90"})]),_:1})]),g("p",GT," Round "+A(d(e).roundNo)+" of "+A(d(e).rounds),1)]))}},YT={class:"flex flex-1 flex-col"},QT={class:"card p-5"},JT={class:"pill bg-tangerine text-white"},XT={class:"mt-4 block"},ZT=["maxlength"],ek={class:"mt-4 block"},tk={class:"flex items-baseline justify-between gap-2"},nk=["maxlength"],sk={__name:"WriteLocal",setup(t){const e=Jn();return(n,s)=>(E(),I("div",YT,[g("div",QT,[g("span",JT,[O(te,{name:"bulb",size:15}),W(" "+A(d(e).holderName)+"'s round ",1)]),s[9]||(s[9]=g("h1",{class:"mt-2 font-display text-2xl font-bold leading-tight text-ink"}," Write a question ",-1)),s[10]||(s[10]=g("p",{class:"mt-1 text-sm leading-snug text-ink-soft"}," Then answer it yourself. You get 1 point for asking, and 1 more for every player who lands on the same answer as you — so pick the one most of the room will think of. ",-1)),g("label",XT,[s[5]||(s[5]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},"The question",-1)),Pn(g("textarea",{"onUpdate:modelValue":s[0]||(s[0]=i=>d(e).questionDraft=i),rows:"2",maxlength:d(e).maxQuestion,placeholder:"Name a popular superhero.",class:"mt-1.5 w-full resize-none rounded-2xl border-2 border-surface-sink bg-surface px-4 py-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,8,ZT),[[On,d(e).questionDraft]])]),g("button",{type:"button",class:"flex items-center gap-1.5 font-display text-sm font-bold text-violet-600 transition hover:text-violet-800",onClick:s[1]||(s[1]=i=>d(e).suggestPrompt())},[O(te,{name:"sparkle",size:16}),s[6]||(s[6]=W(" Give me one ",-1))]),g("label",ek,[g("span",tk,[s[7]||(s[7]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},[W(" Your answer "),g("span",{class:"text-ink-faint"},"— secret until the reveal")],-1)),g("span",{class:le(["font-display text-xs font-bold",d(e).authorAnswerProblem?"text-coral":"text-ink-faint"])},A(d(e).authorAnswerWords)+"/"+A(d(e).maxWords)+" words ",3)]),Pn(g("input",{"onUpdate:modelValue":s[2]||(s[2]=i=>d(e).authorAnswerDraft=i),type:"text",maxlength:d(e).maxAnswer,spellcheck:"false",placeholder:"Bottle",class:le(["mt-1.5 h-12 w-full rounded-2xl border-2 bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:outline-none",d(e).authorAnswerProblem?"border-coral focus:border-coral":"border-surface-sink focus:border-violet-500"]),onKeyup:s[3]||(s[3]=Us(i=>d(e).submitQuestion(),["enter"]))},null,42,nk),[[On,d(e).authorAnswerDraft]]),g("span",{class:le(["mt-1 block font-display text-xs font-bold",d(e).authorAnswerProblem?"text-coral":"text-ink-faint"])},A(d(e).authorAnswerProblem??"One or two words only."),3)]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-4",onClick:s[4]||(s[4]=i=>d(e).submitQuestion())},{default:Me(()=>[O(te,{name:"play",size:20}),s[8]||(s[8]=W(" Pass it on ",-1))]),_:1})])]))}},ik={class:"flex flex-1 flex-col"},rk={class:"card p-5"},ok={class:"font-display text-sm font-bold text-ink-soft"},ak={class:"mt-1 font-display text-2xl font-bold leading-tight text-ink"},lk={class:"mt-4 rounded-2xl bg-sunny/20 px-3 py-2 text-center text-xs font-bold text-ink"},ck={class:"mt-3 block"},uk={class:"flex items-baseline justify-between gap-2"},hk={class:"font-display text-sm font-semibold text-ink-soft"},dk=["maxlength"],fk={class:"mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-ink-faint"},pk={__name:"AnswerLocal",setup(t){const e=Jn();return(n,s)=>(E(),I("div",ik,[g("div",rk,[g("p",ok,A(d(e).authorName)+" asks ",1),g("h1",ak,A(d(e).question),1),g("p",lk," Try NOT to say what "+A(d(e).authorName)+" said. Anything else scores you a point. ",1),g("label",ck,[g("span",uk,[g("span",hk,A(d(e).holderName)+"'s answer ",1),g("span",{class:le(["font-display text-xs font-bold",d(e).answerDraftProblem?"text-coral":"text-ink-faint"])},A(d(e).answerDraftWords)+"/"+A(d(e).maxWords)+" words ",3)]),Pn(g("input",{"onUpdate:modelValue":s[0]||(s[0]=i=>d(e).answerDraft=i),type:"text",maxlength:d(e).maxAnswer,spellcheck:"false",autofocus:"",placeholder:"One or two words",class:le(["mt-1.5 h-14 w-full rounded-2xl border-2 bg-surface px-4 text-center font-display text-xl font-bold text-ink placeholder:font-body placeholder:text-base placeholder:font-normal placeholder:text-ink-faint focus:outline-none",d(e).answerDraftProblem?"border-coral focus:border-coral":"border-surface-sink focus:border-violet-500"]),onKeyup:s[1]||(s[1]=Us(i=>d(e).submitAnswer(),["enter"]))},null,42,dk),[[On,d(e).answerDraft]]),g("span",{class:le(["mt-1 block text-center font-display text-xs font-bold",d(e).answerDraftProblem?"text-coral":"text-ink-faint"])},A(d(e).answerDraftProblem??"One or two words only."),3)]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-3",disabled:!!d(e).answerDraftProblem,onClick:s[2]||(s[2]=i=>d(e).submitAnswer())},{default:Me(()=>[O(te,{name:"check",size:20,stroke:3}),s[3]||(s[3]=W(" Lock it in ",-1))]),_:1},8,["disabled"]),g("p",fk,[O(te,{name:"eye-off",size:14}),W(" "+A(d(e).answeredCount)+" of "+A(d(e).players.length)+" in — nobody sees these until the end ",1)])])]))}},gk={class:"flex flex-1 flex-col"},mk={class:"px-1 text-center"},_k={class:"font-display text-3xl font-bold leading-none text-white"},yk={class:"card mt-4 p-5"},vk={class:"font-display text-sm font-bold text-ink-soft"},wk={class:"mt-1 font-display text-xl font-bold leading-tight text-ink"},bk={class:"card mt-3 p-4"},xk={class:"mt-2 divide-y divide-surface-sink"},Ck={class:"min-w-0 flex-1 truncate font-display text-base font-bold text-ink"},Ek={key:0,class:"pill bg-grass/15 text-grass-deep"},Sk={class:"w-10 text-right font-display text-xl font-bold text-ink"},Ik={__name:"RevealLocal",setup(t){const e=Jn();return(n,s)=>(E(),I("div",gk,[g("div",mk,[g("h1",_k," Round "+A(d(e).roundNo),1),s[1]||(s[1]=g("p",{class:"mt-1.5 text-sm font-semibold text-white/75"},"Everybody can look now.",-1))]),g("div",yk,[g("p",vk,A(d(e).authorName)+" asked",1),g("h2",wk,A(d(e).question),1),O(am,{class:"mt-5",rows:d(e).breakdown,"author-name":d(e).authorName,"author-answer":d(e).authorAnswer,caught:d(e).caughtCount},null,8,["rows","author-name","author-answer","caught"])]),g("div",bk,[s[2]||(s[2]=g("h2",{class:"font-display text-lg font-bold text-ink"},"Standings",-1)),g("ul",xk,[(E(!0),I(q,null,Fe(d(e).table,(i,r)=>(E(),I("li",{key:i.name,class:"flex items-center gap-3 py-2.5"},[g("span",{class:le(["grid h-8 w-8 shrink-0 place-items-center rounded-xl font-display text-sm font-bold",r===0&&i.score>0?"bg-sunny text-ink":"bg-surface text-ink-faint"])},A(r+1),3),g("p",Ck,A(i.name),1),d(e).scores[String(i.seat)]>0?(E(),I("span",Ek," +"+A(d(e).scores[String(i.seat)]),1)):Ee("",!0),g("strong",Sk,A(i.score),1)]))),128))])]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-4",onClick:s[0]||(s[0]=i=>d(e).next())},{default:Me(()=>[O(te,{name:"play",size:20}),W(" "+A(d(e).isLastRound?"See the final score":`Round ${d(e).roundNo+1}`),1)]),_:1})]))}},Tk={class:"flex flex-1 flex-col"},kk={class:"px-1 text-center"},Ak={class:"mt-1 font-display text-4xl font-bold leading-none text-white"},Rk={class:"mt-2 font-display text-base font-semibold text-white/80"},Nk={class:"card mt-5 p-4"},Pk={class:"divide-y divide-surface-sink"},Ok={class:"min-w-0 flex-1 truncate font-display text-lg font-bold text-ink"},Mk={class:"font-display text-2xl font-bold text-violet-700"},Dk={__name:"ResultsLocal",setup(t){const e=Jn();dr(()=>{if(e.winners.length)try{lm({particleCount:110,spread:74,origin:{y:.3},disableForReducedMotion:!0})}catch{}});const n=["bg-sunny text-ink","bg-surface-sink text-ink","bg-tangerine/30 text-ink"];return(s,i)=>(E(),I("div",Tk,[g("div",kk,[O(te,{name:"trophy",size:56,class:"mx-auto text-sunny drop-shadow-[0_4px_0_rgba(74,43,166,0.45)]"}),g("h1",Ak,A(d(e).winners.length>1?"A tie!":"Game over"),1),g("p",Rk,[d(e).winners.length?(E(),I(q,{key:1},[W(A(d(e).winners.map(r=>r.name).join(" & "))+" read the room best. ",1)],64)):(E(),I(q,{key:0},[W("Nobody matched anybody. Brutal.")],64))])]),g("div",Nk,[g("ul",Pk,[(E(!0),I(q,null,Fe(d(e).table,(r,o)=>(E(),I("li",{key:r.name,class:"flex items-center gap-3 py-3"},[g("span",{class:le(["grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-base font-bold",r.score>0?n[o]??"bg-surface text-ink-faint":"bg-surface text-ink-faint"])},A(o+1),3),O(Mt,{seed:`local-${r.seat}`,size:44,ring:o===0&&r.score>0?"done":""},null,8,["seed","ring"]),g("p",Ok,A(r.name),1),g("strong",Mk,A(r.score),1)]))),128))])]),O(ze,{tone:"grass",size:"lg",block:"",class:"mt-4",onClick:i[0]||(i[0]=r=>d(e).playAgain())},{default:Me(()=>[O(te,{name:"play",size:20}),i[2]||(i[2]=W(" Play again ",-1))]),_:1}),O(ze,{tone:"white",size:"md",block:"",class:"mt-3",onClick:i[1]||(i[1]=r=>d(e).quitToHome())},{default:Me(()=>[O(te,{name:"exit",size:18}),i[3]||(i[3]=W(" Change the players ",-1))]),_:1})]))}},Lk={class:"mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4"},Fk={class:"flex items-center justify-between gap-2 py-3"},$k=["aria-label"],Uk={key:1,class:"pill bg-white/20 text-white"},Bk={key:2,class:"pill bg-white/20 text-white"},Hk={key:3,class:"pill bg-white/20 text-white"},Wk={key:4,class:"flex min-w-0 flex-1 items-center justify-center gap-2"},Vk={class:"pill bg-white/20 text-white"},jk={class:"tracking-widest text-sunny"},zk={class:"pill bg-white/20 text-white"},qk=["aria-pressed","aria-label"],Gk={key:0,class:"mb-2 rounded-xl bg-black/20 px-3 py-1.5 text-center text-[0.7rem] font-semibold text-white/70"},Kk={class:"flex flex-1 flex-col"},Yk={key:0,class:"fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-violet-600 px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float",role:"status"},Qk={key:0,class:"fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float",role:"status"},Jk={__name:"App",setup(t){const e=As(),n=Jn(),s={home:xd,howto:g1,lobby:U1,write:nl,answer:nl,reveal:nl,over:CT},i={setup:Cd,howto:BT,handoff:KT,write:sk,answer:pk,reveal:Ik,results:Dk},r=Ue(()=>e.mode==="local"),o=Ue(()=>r.value?i[n.phase]??Cd:s[e.phase]??xd),a=Ue(()=>r.value?`local-${n.phase}`:["write","answer","reveal"].includes(e.phase)?"game":e.phase),l=Ue(()=>!r.value&&["lobby","write","answer","reveal","over"].includes(e.phase)),u=Ue(()=>r.value&&n.phase!=="setup");return dr(()=>{e.init(),n.init()}),sc(()=>{e.teardown()}),(c,h)=>(E(),I(q,null,[h[6]||(h[6]=g("div",{class:"sky-bg","aria-hidden":"true"},null,-1)),h[7]||(h[7]=g("div",{class:"sky-dots","aria-hidden":"true"},null,-1)),g("div",Lk,[g("header",Fk,[l.value||u.value?(E(),I("button",{key:0,type:"button",class:"grid h-10 w-10 place-items-center glass text-lg","aria-label":l.value?"Leave the room":"Back to setup",onClick:h[0]||(h[0]=f=>l.value?d(e).leave():d(n).quitToHome())},[O(te,{name:"exit",size:20})],8,$k)):r.value?(E(),I("span",Uk,[O(te,{name:"users",size:16}),h[2]||(h[2]=W(" Pass & play ",-1))])):(E(),I("span",Bk,[O(te,{name:"globe",size:16}),h[3]||(h[3]=W(" Online · 3–8 players ",-1))])),u.value?(E(),I("span",Hk," Round "+A(d(n).roundNo)+" / "+A(d(n).rounds),1)):Ee("",!0),l.value?(E(),I("div",Wk,[g("span",Vk,[h[4]||(h[4]=W(" Room ",-1)),g("strong",jk,A(d(e).code),1)]),g("span",zk,[h[5]||(h[5]=g("span",{class:"h-2 w-2 rounded-full bg-grass"},null,-1)),W(" "+A(d(e).order.length),1)])])):Ee("",!0),g("button",{type:"button",class:"grid h-10 w-10 place-items-center glass text-base","aria-pressed":r.value?d(n).muted:d(e).muted,"aria-label":(r.value?d(n).muted:d(e).muted)?"Unmute":"Mute",onClick:h[1]||(h[1]=f=>r.value?d(n).setMute(!d(n).muted):d(e).setMute(!d(e).muted))},[O(te,{name:(r.value?d(n).muted:d(e).muted)?"volume-x":"volume",size:19},null,8,["name"])],8,qk)]),l.value&&d(e).demo?(E(),I("p",Gk," Demo mode — the other players are bots on this device ")):Ee("",!0),g("main",Kk,[O(ka,{mode:"out-in","enter-active-class":"transition duration-250 ease-out","enter-from-class":"opacity-0 translate-y-3","leave-active-class":"transition duration-150 ease-in","leave-to-class":"opacity-0 -translate-y-2"},{default:Me(()=>[(E(),gs(C_(o.value),{key:a.value}))]),_:1})]),O(ka,{"enter-active-class":"transition duration-200","enter-from-class":"opacity-0 translate-y-2","leave-active-class":"transition duration-200","leave-to-class":"opacity-0"},{default:Me(()=>[d(e).notice?(E(),I("p",Yk,A(d(e).notice),1)):Ee("",!0)]),_:1}),O(ka,{"enter-active-class":"transition duration-200","enter-from-class":"opacity-0 translate-y-2","leave-active-class":"transition duration-200","leave-to-class":"opacity-0"},{default:Me(()=>[d(e).error?(E(),I("p",Qk,A(d(e).error),1)):Ee("",!0)]),_:1})])],64))}};jy(Jk).use(Gy()).mount("#app");
