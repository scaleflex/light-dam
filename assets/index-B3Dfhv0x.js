const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/getting-started-C_mtYmQK.js","assets/doc-utils-XkOyWBCy.js","assets/configuration-DuwsWNtf.js","assets/events-CwV0mp9R.js","assets/theming-DUhOZ7aw.js","assets/frameworks-BIe3HjrL.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function s(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=s(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const tt=globalThis,es=tt.ShadowRoot&&(tt.ShadyCSS===void 0||tt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ts=Symbol(),$s=new WeakMap;let Uo=class{constructor(e,s,o){if(this._$cssResult$=!0,o!==ts)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(es&&e===void 0){const o=s!==void 0&&s.length===1;o&&(e=$s.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&$s.set(s,e))}return e}toString(){return this.cssText}};const No=t=>new Uo(typeof t=="string"?t:t+"",void 0,ts),_=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((o,i,r)=>o+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new Uo(s,t,ts)},Ho=(t,e)=>{if(es)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const o=document.createElement("style"),i=tt.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=s.cssText,t.appendChild(o)}},ks=es?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const o of e.cssRules)s+=o.cssText;return No(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:qi,defineProperty:Vi,getOwnPropertyDescriptor:Wi,getOwnPropertyNames:Ki,getOwnPropertySymbols:Yi,getPrototypeOf:Gi}=Object,J=globalThis,_s=J.trustedTypes,Xi=_s?_s.emptyScript:"",At=J.reactiveElementPolyfillSupport,De=(t,e)=>t,ot={toAttribute(t,e){switch(e){case Boolean:t=t?Xi:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},ss=(t,e)=>!qi(t,e),Cs={attribute:!0,type:String,converter:ot,reflect:!1,useDefault:!1,hasChanged:ss};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),J.litPropertyMetadata??(J.litPropertyMetadata=new WeakMap);let me=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=Cs){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(e,o,s);i!==void 0&&Vi(this.prototype,e,i)}}static getPropertyDescriptor(e,s,o){const{get:i,set:r}=Wi(this.prototype,e)??{get(){return this[s]},set(n){this[s]=n}};return{get:i,set(n){const l=i==null?void 0:i.call(this);r==null||r.call(this,n),this.requestUpdate(e,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Cs}static _$Ei(){if(this.hasOwnProperty(De("elementProperties")))return;const e=Gi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(De("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(De("properties"))){const s=this.properties,o=[...Ki(s),...Yi(s)];for(const i of o)this.createProperty(i,s[i])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[o,i]of s)this.elementProperties.set(o,i)}this._$Eh=new Map;for(const[s,o]of this.elementProperties){const i=this._$Eu(s,o);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const o=new Set(e.flat(1/0).reverse());for(const i of o)s.unshift(ks(i))}else e!==void 0&&s.push(ks(e));return s}static _$Eu(e,s){const o=s.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(s=>s(this))}addController(e){var s;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((s=e.hostConnected)==null||s.call(e))}removeController(e){var s;(s=this._$EO)==null||s.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const o of s.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ho(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(s=>{var o;return(o=s.hostConnected)==null?void 0:o.call(s)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(s=>{var o;return(o=s.hostDisconnected)==null?void 0:o.call(s)})}attributeChangedCallback(e,s,o){this._$AK(e,o)}_$ET(e,s){var r;const o=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,o);if(i!==void 0&&o.reflect===!0){const n=(((r=o.converter)==null?void 0:r.toAttribute)!==void 0?o.converter:ot).toAttribute(s,o.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,s){var r,n;const o=this.constructor,i=o._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const l=o.getPropertyOptions(i),a=typeof l.converter=="function"?{fromAttribute:l.converter}:((r=l.converter)==null?void 0:r.fromAttribute)!==void 0?l.converter:ot;this._$Em=i;const c=a.fromAttribute(s,l.type);this[i]=c??((n=this._$Ej)==null?void 0:n.get(i))??c,this._$Em=null}}requestUpdate(e,s,o,i=!1,r){var n;if(e!==void 0){const l=this.constructor;if(i===!1&&(r=this[e]),o??(o=l.getPropertyOptions(e)),!((o.hasChanged??ss)(r,s)||o.useDefault&&o.reflect&&r===((n=this._$Ej)==null?void 0:n.get(e))&&!this.hasAttribute(l._$Eu(e,o))))return;this.C(e,s,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:o,reflect:i,wrapped:r},n){o&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,n??s??this[e]),r!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(s=void 0),this._$AL.set(e,s)),i===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,n]of i){const{wrapped:l}=n,a=this[r];l!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,n,a)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),(o=this._$EO)==null||o.forEach(i=>{var r;return(r=i.hostUpdate)==null?void 0:r.call(i)}),this.update(s)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(s)}willUpdate(e){}_$AE(e){var s;(s=this._$EO)==null||s.forEach(o=>{var i;return(i=o.hostUpdated)==null?void 0:i.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(s=>this._$ET(s,this[s]))),this._$EM()}updated(e){}firstUpdated(e){}};me.elementStyles=[],me.shadowRootOptions={mode:"open"},me[De("elementProperties")]=new Map,me[De("finalized")]=new Map,At==null||At({ReactiveElement:me}),(J.reactiveElementVersions??(J.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Oe=globalThis,Ss=t=>t,it=Oe.trustedTypes,Es=it?it.createPolicy("lit-html",{createHTML:t=>t}):void 0,Bo="$lit$",Z=`lit$${Math.random().toFixed(9).slice(2)}$`,jo="?"+Z,Zi=`<${jo}>`,de=document,Ie=()=>de.createComment(""),Ue=t=>t===null||typeof t!="object"&&typeof t!="function",os=Array.isArray,Qi=t=>os(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",Mt=`[ 	
\f\r]`,Se=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,As=/-->/g,Ms=/>/g,oe=RegExp(`>|${Mt}(?:([^\\s"'>=/]+)(${Mt}*=${Mt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ps=/'/g,Ts=/"/g,qo=/^(?:script|style|textarea|title)$/i,Vo=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),d=Vo(1),Xe=Vo(2),U=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),zs=new WeakMap,ne=de.createTreeWalker(de,129);function Wo(t,e){if(!os(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Es!==void 0?Es.createHTML(e):e}const Ji=(t,e)=>{const s=t.length-1,o=[];let i,r=e===2?"<svg>":e===3?"<math>":"",n=Se;for(let l=0;l<s;l++){const a=t[l];let c,u,p=-1,f=0;for(;f<a.length&&(n.lastIndex=f,u=n.exec(a),u!==null);)f=n.lastIndex,n===Se?u[1]==="!--"?n=As:u[1]!==void 0?n=Ms:u[2]!==void 0?(qo.test(u[2])&&(i=RegExp("</"+u[2],"g")),n=oe):u[3]!==void 0&&(n=oe):n===oe?u[0]===">"?(n=i??Se,p=-1):u[1]===void 0?p=-2:(p=n.lastIndex-u[2].length,c=u[1],n=u[3]===void 0?oe:u[3]==='"'?Ts:Ps):n===Ts||n===Ps?n=oe:n===As||n===Ms?n=Se:(n=oe,i=void 0);const v=n===oe&&t[l+1].startsWith("/>")?" ":"";r+=n===Se?a+Zi:p>=0?(o.push(c),a.slice(0,p)+Bo+a.slice(p)+Z+v):a+Z+(p===-2?l:v)}return[Wo(t,r+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]};class Ne{constructor({strings:e,_$litType$:s},o){let i;this.parts=[];let r=0,n=0;const l=e.length-1,a=this.parts,[c,u]=Ji(e,s);if(this.el=Ne.createElement(c,o),ne.currentNode=this.el.content,s===2||s===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=ne.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const p of i.getAttributeNames())if(p.endsWith(Bo)){const f=u[n++],v=i.getAttribute(p).split(Z),m=/([.?@])?(.*)/.exec(f);a.push({type:1,index:r,name:m[2],strings:v,ctor:m[1]==="."?tr:m[1]==="?"?sr:m[1]==="@"?or:gt}),i.removeAttribute(p)}else p.startsWith(Z)&&(a.push({type:6,index:r}),i.removeAttribute(p));if(qo.test(i.tagName)){const p=i.textContent.split(Z),f=p.length-1;if(f>0){i.textContent=it?it.emptyScript:"";for(let v=0;v<f;v++)i.append(p[v],Ie()),ne.nextNode(),a.push({type:2,index:++r});i.append(p[f],Ie())}}}else if(i.nodeType===8)if(i.data===jo)a.push({type:2,index:r});else{let p=-1;for(;(p=i.data.indexOf(Z,p+1))!==-1;)a.push({type:7,index:r}),p+=Z.length-1}r++}}static createElement(e,s){const o=de.createElement("template");return o.innerHTML=e,o}}function ve(t,e,s=t,o){var n,l;if(e===U)return e;let i=o!==void 0?(n=s._$Co)==null?void 0:n[o]:s._$Cl;const r=Ue(e)?void 0:e._$litDirective$;return(i==null?void 0:i.constructor)!==r&&((l=i==null?void 0:i._$AO)==null||l.call(i,!1),r===void 0?i=void 0:(i=new r(t),i._$AT(t,s,o)),o!==void 0?(s._$Co??(s._$Co=[]))[o]=i:s._$Cl=i),i!==void 0&&(e=ve(t,i._$AS(t,e.values),i,o)),e}class er{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:o}=this._$AD,i=((e==null?void 0:e.creationScope)??de).importNode(s,!0);ne.currentNode=i;let r=ne.nextNode(),n=0,l=0,a=o[0];for(;a!==void 0;){if(n===a.index){let c;a.type===2?c=new ke(r,r.nextSibling,this,e):a.type===1?c=new a.ctor(r,a.name,a.strings,this,e):a.type===6&&(c=new ir(r,this,e)),this._$AV.push(c),a=o[++l]}n!==(a==null?void 0:a.index)&&(r=ne.nextNode(),n++)}return ne.currentNode=de,i}p(e){let s=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,s),s+=o.strings.length-2):o._$AI(e[s])),s++}}class ke{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,s,o,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=o,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=ve(this,e,s),Ue(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==U&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Qi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&Ue(this._$AH)?this._$AA.nextSibling.data=e:this.T(de.createTextNode(e)),this._$AH=e}$(e){var r;const{values:s,_$litType$:o}=e,i=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=Ne.createElement(Wo(o.h,o.h[0]),this.options)),o);if(((r=this._$AH)==null?void 0:r._$AD)===i)this._$AH.p(s);else{const n=new er(i,this),l=n.u(this.options);n.p(s),this.T(l),this._$AH=n}}_$AC(e){let s=zs.get(e.strings);return s===void 0&&zs.set(e.strings,s=new Ne(e)),s}k(e){os(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let o,i=0;for(const r of e)i===s.length?s.push(o=new ke(this.O(Ie()),this.O(Ie()),this,this.options)):o=s[i],o._$AI(r),i++;i<s.length&&(this._$AR(o&&o._$AB.nextSibling,i),s.length=i)}_$AR(e=this._$AA.nextSibling,s){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,s);e!==this._$AB;){const i=Ss(e).nextSibling;Ss(e).remove(),e=i}}setConnected(e){var s;this._$AM===void 0&&(this._$Cv=e,(s=this._$AP)==null||s.call(this,e))}}class gt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,o,i,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=s,this._$AM=i,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=h}_$AI(e,s=this,o,i){const r=this.strings;let n=!1;if(r===void 0)e=ve(this,e,s,0),n=!Ue(e)||e!==this._$AH&&e!==U,n&&(this._$AH=e);else{const l=e;let a,c;for(e=r[0],a=0;a<r.length-1;a++)c=ve(this,l[o+a],s,a),c===U&&(c=this._$AH[a]),n||(n=!Ue(c)||c!==this._$AH[a]),c===h?e=h:e!==h&&(e+=(c??"")+r[a+1]),this._$AH[a]=c}n&&!i&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class tr extends gt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}}class sr extends gt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}}class or extends gt{constructor(e,s,o,i,r){super(e,s,o,i,r),this.type=5}_$AI(e,s=this){if((e=ve(this,e,s,0)??h)===U)return;const o=this._$AH,i=e===h&&o!==h||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,r=e!==h&&(o===h||i);i&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var s;typeof this._$AH=="function"?this._$AH.call(((s=this.options)==null?void 0:s.host)??this.element,e):this._$AH.handleEvent(e)}}class ir{constructor(e,s,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){ve(this,e)}}const rr={I:ke},Pt=Oe.litHtmlPolyfillSupport;Pt==null||Pt(Ne,ke),(Oe.litHtmlVersions??(Oe.litHtmlVersions=[])).push("3.3.3");const nr=(t,e,s)=>{const o=(s==null?void 0:s.renderBefore)??e;let i=o._$litPart$;if(i===void 0){const r=(s==null?void 0:s.renderBefore)??null;o._$litPart$=i=new ke(e.insertBefore(Ie(),r),r,void 0,s??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ae=globalThis;let $=class extends me{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var s;const e=super.createRenderRoot();return(s=this.renderOptions).renderBefore??(s.renderBefore=e.firstChild),e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=nr(s,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return U}};var Ro;$._$litElement$=!0,$.finalized=!0,(Ro=ae.litElementHydrateSupport)==null||Ro.call(ae,{LitElement:$});const Tt=ae.litElementPolyfillSupport;Tt==null||Tt({LitElement:$});(ae.litElementVersions??(ae.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ar={attribute:!0,type:String,converter:ot,reflect:!1,hasChanged:ss},lr=(t=ar,e,s)=>{const{kind:o,metadata:i}=s;let r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),o==="setter"&&((t=Object.create(t)).wrapped=!0),r.set(s.name,t),o==="accessor"){const{name:n}=s;return{set(l){const a=e.get.call(this);e.set.call(this,l),this.requestUpdate(n,a,t,!0,l)},init(l){return l!==void 0&&this.C(n,void 0,t,l),l}}}if(o==="setter"){const{name:n}=s;return function(l){const a=this[n];e.call(this,l),this.requestUpdate(n,a,t,!0,l)}}throw Error("Unsupported decorator location: "+o)};function b(t){return(e,s)=>typeof s=="object"?lr(t,e,s):((o,i,r)=>{const n=i.hasOwnProperty(r);return i.constructor.createProperty(r,o),n?Object.getOwnPropertyDescriptor(i,r):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function x(t){return b({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const dr=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function mt(t,e){return(s,o,i)=>{const r=n=>{var l;return((l=n.renderRoot)==null?void 0:l.querySelector(t))??null};return dr(s,o,{get(){return r(this)}})}}const cr="https://api.filerobot.com",hr=3e4,ur=2,pr=400;function fr(t){return t===404||t===408||t===429||t>=500}const gr=t=>new Promise(e=>setTimeout(e,t));function Ko(t,e){return`${(e||cr).replace(/\/+$/,"")}/${t}`}async function mr(t,e,s,o={}){const i=`${Ko(t,s)}/key/${encodeURIComponent(e)}`,r=o.retries??ur,n=o.retryDelayMs??pr;let l=new Error("SASS key exchange failed");for(let a=0;a<=r;a++){a>0&&await gr(n*a);const c=new AbortController,u=setTimeout(()=>c.abort(),hr);try{const p=await fetch(i,{signal:c.signal,cache:"no-store"});if(clearTimeout(u),!p.ok){if(l=new Error(`SASS key exchange failed (HTTP ${p.status})`),fr(p.status)&&a<r)continue;throw l}const f=await p.json();if(f.status==="error")throw new Error(`SASS key exchange failed: ${f.msg||"Unknown error"}`);return f.key}catch(p){if(clearTimeout(u),p instanceof DOMException&&p.name==="AbortError")throw new Error("SASS key exchange timed out");if(p instanceof TypeError&&a<r){l=p;continue}throw p}}throw l}function Ls(t,e){const s={};switch(t.mode){case"security-template":if(!e)throw new Error("[dam-core] Cannot build auth headers for security-template mode: SASS key exchange has not been performed. Call resolveAuth() first, or use sass-key mode.");s["X-Filerobot-Key"]=e;break;case"sass-key":s["X-Filerobot-Key"]=t.sassKey;break}return t.airboxPuid&&(s["X-Filerobot-Airbox-Puid"]=t.airboxPuid),s}function vr(t){return t.mode==="securityTemplate"||t.mode==="sassKey"}function jt(t){return vr(t)?t.mode==="securityTemplate"?{mode:"security-template",container:t.projectToken,securityTemplateId:t.securityTemplateKey,airboxPuid:t.airboxPuid}:{mode:"sass-key",container:t.projectToken,sassKey:t.sassKey,airboxPuid:t.airboxPuid}:t}async function Ds(t,e){const s=jt(t),o=Ko(s.container,e);if(s.mode==="security-template"){const i=await mr(s.container,s.securityTemplateId,e);return{apiBase:o,headers:Ls(s,i),sassKey:i}}return{apiBase:o,headers:Ls(s)}}const br=3e4;class Yo extends Error{constructor(e,s,o){super(e),this.status=s,this.code=o,this.name="DamApiError"}}class is{constructor(e,s,o){this.baseUrl=`${e.apiBase}/v5`,this.headers=e.headers,this.auth=s,this.apiDomain=o}static async create(e,s){const o=await Ds(e,s);return new is(o,e,s)}get(e,s){return this.send(this.buildUrl(e,s),{method:"GET"})}post(e,s){return this.sendJson("POST",e,s)}put(e,s){return this.sendJson("PUT",e,s)}delete(e,s){return this.sendJson("DELETE",e,s)}query(e,s,o){return this.send(this.buildUrl(e,s),{method:"QUERY",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})}buildUrl(e,s){const o=new URL(`${this.baseUrl}${e}`);if(s)for(const[i,r]of Object.entries(s))r!=null&&o.searchParams.set(i,Array.isArray(r)?r.join(","):String(r));return o}absoluteUrl(e){return`${this.baseUrl}${e}`}get authKey(){return this.headers["X-Filerobot-Key"]}sendJson(e,s,o){return this.send(new URL(`${this.baseUrl}${s}`),{method:e,headers:{"Content-Type":"application/json"},body:o===void 0?void 0:JSON.stringify(o)})}async send(e,s,o=!1){var n;const i=new AbortController,r=setTimeout(()=>i.abort(),br);try{const l=await fetch(e.toString(),{...s,headers:{...this.headers,...s.headers},signal:i.signal});if(clearTimeout(r),l.status===401&&!o&&((n=this.auth)==null?void 0:n.mode)==="security-template"){const u=await Ds(this.auth,this.apiDomain);return this.headers=u.headers,this.send(e,s,!0)}if(!l.ok){let u=`API error: ${l.status} ${l.statusText}`,p;try{const f=await l.json();f!=null&&f.msg&&(u=`API error: ${l.status} - ${f.msg}`),typeof(f==null?void 0:f.code)=="string"&&(p=f.code)}catch{}throw new Yo(u,l.status,p)}if(l.status===204)return;const a=await l.text();if(!a)return;const c=JSON.parse(a);if((c==null?void 0:c.status)==="error")throw new Error(`API error: ${c.msg||"Unknown error"}`);return c}catch(l){throw clearTimeout(r),l instanceof DOMException&&l.name==="AbortError"?new Error("API request timed out"):l}}}function Go(t){var o,i;const e=t.path??t.name,s=e.replace(/\/[^/]*$/,"")||"/";return{uuid:t.uuid,name:t.name.split("/").pop()||t.name,path:e,parentPath:s,createdAt:t.created_at,modifiedAt:t.modified_at??t.updated_at,fileCount:(o=t.count)==null?void 0:o.files_direct,totalFileCount:(i=t.count)==null?void 0:i.files_recursive}}async function Ze(t,e={}){const s=e.sortBy??"name",o=e.sortDirection??"asc";return((await t.get("/folders",{folder:e.folderPath??"/",recursive:e.recursive??0,limit:e.limit??1e3,offset:e.offset??0,q:e.q,sort:`${s}:${o}`})).folders??[]).map(Go)}async function xr(t,e){var o;return(o=(await t.get("/folders",{folder:e,limit:1})).base)==null?void 0:o.uuid}async function wr(t,e,s){const o=s.replace(/\/+$/,""),i=o?`${o}/${e}`:`/${e}`,r=await t.post("/folders",{name:i});if(r.status!=="success"||!r.folder)throw new Error(r.msg||"Failed to create folder");return Go(r.folder)}async function yr(t,e,s){const o=await t.put(`/folder/${encodeURIComponent(e)}/name`,{name:s});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to rename folder")}async function $r(t,e){const s=await t.delete("/folders",{folders_uuids:e});if((s==null?void 0:s.status)==="error")throw new Error(s.msg||"Failed to delete folders")}async function kr(t,e,s){const o=await t.post("/folders",{folders_uuids:e,new_folder_name:s});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to move folders")}const _r={name:t=>t.name,mimeType:t=>t.type,bytes:t=>{var e;return(e=t.size)==null?void 0:e.bytes},createdAt:t=>t.created_at,modifiedAt:t=>t.modified_at},Cr={name:t=>t.name,mimeType:t=>t.fileType,bytes:t=>t.size,createdAt:t=>t.createdAt,modifiedAt:t=>t.modifiedAt};let Sr;const Er=()=>Sr??(Sr=new Intl.Collator("en",{sensitivity:"base",ignorePunctuation:!0})),G=t=>t&&Date.parse(t)||0,Os={name:t=>(e,s)=>Er().compare(t.name(e)??"",t.name(s)??""),size:t=>(e,s)=>(t.bytes(e)??0)-(t.bytes(s)??0),type:t=>(e,s)=>(t.mimeType(e)??"").localeCompare(t.mimeType(s)??""),modified_at:t=>(e,s)=>G(t.modifiedAt(e))-G(t.modifiedAt(s)),updated_at:t=>(e,s)=>G(t.modifiedAt(e))-G(t.modifiedAt(s)),created_at:t=>(e,s)=>G(t.createdAt(e))-G(t.createdAt(s)),uploaded:t=>(e,s)=>G(t.createdAt(e))-G(t.createdAt(s)),relevance:null,title:null,color:null,files_count_recursive:null,files_size_recursive:null};function Fs(t,e,s){const o=Object.hasOwn(Os,t)?Os[t]:null;if(!o)return()=>0;const i=o(s);return e==="asc"?i:(r,n)=>i(n,r)}function Ar(t,e,s){return s?Fs(t,e,s):Fs(t,e,_r)}const ee="filerobot.com",Mr=`assets.${ee}`,Pr=`preview.${ee}`,g="https://scaleflex.cloudimg.io/v7/assets/file-types/v3/",Tr=["vh","ci_url_encoded","secret_key","ci_seal","force_download"],Xo=[...Tr,"tl_px","br_px","r","flip","force_format","q"],zr=["aspect_ratio","gravity"],Lr=["w","h","width","height","func","org_if_sml"];let Rs=!1;const Dr=/(^|\.)(filerobot\.com|filerobot\.io|cloudimg\.io)$/i;function Or(t,e){return t==="r"&&Number(e)%90!==0}function Fr(t){if(!t.p)return null;const e={size:[],serveOriginal:[],framing:[],unverified:[]};for(const[s,o]of Object.entries(t))s==="p"||Xo.includes(s)&&!Or(s,o)||(s==="download"||s==="func"&&o==="proxy"?e.serveOriginal.push(s):Lr.includes(s)?e.size.push(s):zr.includes(s)?e.framing.push(s):e.unverified.push(s));return Object.values(e).some(s=>s.length)?e:null}const Is={size:"the preset owns the size (the CDN ignores a width and stretches with a height); drop the size",serveOriginal:"the CDN drops the preset and serves the original",framing:"it frames differently there; put it on a layer above the preset",unverified:"not verified with a preset, the result depends on the preset's definition"};function Rr(t){return Object.keys(Is).filter(e=>t[e].length).map(e=>`${t[e].join(", ")} next to the preset (p=): ${Is[e]}`).join("; ")}function Ir(t,e){if(Rs||!Dr.test(e))return;const s=Fr(Object.fromEntries(t));s&&(Rs=!0,console.warn(`[dam-core] setUrlParams(): ${Rr(s)}. Only ${Xo.join(", ")} may sit next to a preset. Repair the URL with fixCdnParamsUrl(url, ctx). (Shown once.)`))}function j(t,e){if(!t)return t??"";let s;try{s=new URL(t)}catch{return t}if(s.protocol!=="https:"&&s.protocol!=="http:")return t;let o=!1;for(const[i,r]of Object.entries(e)){if(r==null||r===!1){s.searchParams.has(i)&&(s.searchParams.delete(i),o=!0);continue}const n=r===!0?"1":String(r),l=s.searchParams.getAll(i);(l.length!==1||l[0]!==n)&&(s.searchParams.set(i,n),o=!0)}return o?(Ir(s.searchParams,s.hostname),Ur(s.toString())):t}function Ur(t){return t.replace(/([?&])%24/g,"$1$")}function Zo(t){return t.startsWith("data:")||t.startsWith("blob:")}const Nr=/^(https?):\/\/([^/?#]+)([^?#]*)(\?[^#]*)?(#.*)?$/i,Us=/^[\w-]+$/,Hr=/^\/v7(?=\/)/i,Br=new Set(["api","www","assets","preview"]),jr=/^(?!scaleflex\.)[\w-]+\.(?:filerobot\.io|cloudimg\.io)$/i,qr=/(^|\.)(filerobot\.com|filerobot\.io|cloudimg\.io)$/i,Ns=/^\/https?%3A/i,Vr=t=>t.replace(Hr,"");function Wr(t){try{return decodeURIComponent(t)}catch{return t}}function Kr(t,e){return!!e&&t.toLowerCase()===e.toLowerCase()}function rs(t,e={}){const s=Nr.exec(t.trim());if(!s)return null;const o=s[2].toLowerCase(),i=s[3]??"",r=s[4]??"",n=s[5]??"",l=u=>{const p=i.length>1?Wr(i.slice(1)):"",f=p?rs(p,e):null;return{kind:u,host:o,token:(f==null?void 0:f.token)??null,path:i,search:r,hash:n,inner:p,innerMatch:f}};if(o===Mr){if(Ns.test(i))return l("assets-wrapped");const[,u,p]=/^\/([^/]+)(\/.+)$/.exec(i)??[];return!u||!Us.test(u)?null:{kind:"assets",host:o,token:u,path:p,search:r,hash:n}}if(o===Pr)return l("preview");let a=null,c=null;if(o.endsWith(`.${ee}`)){const u=o.slice(0,-(ee.length+1));if(!Us.test(u)||Br.has(u))return null;a="token",c=u}else Kr(o,e.containerCdn)?(a="cname",c=e.containerToken??null):e.containerToken&&jr.test(o)&&o.split(".")[0]===e.containerToken.toLowerCase()&&(a="legacy",c=e.containerToken);return a?Ns.test(i)?l(a):{kind:a,host:o,token:c,path:i,search:r,hash:n}:null}function Yr(t){return qr.test(t)}function Gr(t){var e;return((e=/^(?:https?:\/\/)?([^/?#]+)/i.exec((t==null?void 0:t.trim())??""))==null?void 0:e[1])??null}function Xr(t,e){var o;if(!t)return!1;if(Zo(t))return!!(e!=null&&e.allowInline);const s=rs(t,e);return s?e!=null&&e.containerToken?((o=s.token)==null?void 0:o.toLowerCase())===e.containerToken.toLowerCase():!0:!1}function ns(t,e){if(!t)return"";if(Zo(t))return t;const s=rs(t,e);if(!s)return t;const o=`${s.search}${s.hash}`,i=e.containerToken?`https://${e.containerToken}.${ee}`:null;switch(s.kind){case"assets":return`https://${s.token}.${ee}${Vr(s.path)}${o}`;case"assets-wrapped":case"legacy":case"cname":return i?`${i}${s.path}${o}`:t;default:return t}}function Qo(t,e,s={}){return!t||!e?t??"":Xr(t,s)?j(t,{secret_key:e}):t}function Zr(t,e){const{containerToken:s,containerCdn:o}=e;if(!t||!s||!o)return t??"";const i=`https://${s}.${ee}`;return t.startsWith(`${i}/`)?`https://${o}${t.slice(i.length)}`:t}function Jo(t){var s;const e=typeof t=="string"?t:(s=t==null?void 0:t.in_cdn)==null?void 0:s.actual;return typeof e=="string"&&e.startsWith("public")}const Q=[];function Qr(t){const e={...t};return Q.push(e),()=>{const s=Q.indexOf(e);s>=0&&Q.splice(s,1)}}function Jr(t){return(typeof t=="function"?t():t)||null}function en(t){return/^https?:\/\/[^/?#]+\/\.internal\//i.test(t)}function ei(t){const e=/^https?:\/\/([^/?#]+)/i.exec(t);return e?e[1].toLowerCase():null}function ti(t,e){for(let o=Q.length-1;o>=0;o--){const i=Q[o];if(t===`${i.containerToken.toLowerCase()}.${ee}`)return{registration:i,containerCdn:i.containerCdn??null};if(i.containerCdn&&t===i.containerCdn.toLowerCase())return{registration:i,containerCdn:i.containerCdn}}const s=new Set(Q.map(o=>o.containerToken));return e&&t===e.toLowerCase()&&s.size===1?{registration:Q[Q.length-1],containerCdn:e}:null}function tn(t,e={}){if(!t||e.isPublic||en(t))return t??"";const s=ei(t);if(!s)return t;const o=ti(s,e.containerCdn);return o?Qo(t,Jr(o.registration.secretKey),{containerCdn:o.containerCdn}):t}function sn(t,e={}){if(!t)return t??"";const s=ei(t);if(!s)return t;const o=ti(s,e.containerCdn);return o?ns(t,{containerToken:o.registration.containerToken,containerCdn:o.containerCdn}):t}function on(){let t=0,e=!0,s=null,o=null;const i=()=>{o==null||o(),o=e&&s?Qr(s):null};return{start:()=>(s=null,i(),++t),set(r,n){r===t&&(s=n,i())},connect(){e=!0,i()},disconnect(){e=!1,i()}}}const Hs=1048576,si={small:[null,1],medium:[1,10],large:[10,100],huge:[100,null]},rn={today:0,week:7,month:30,year:365};function rt(t,e){const s=new Date(e);return s.setUTCHours(0,0,0,0),s.setUTCDate(s.getUTCDate()-rn[t]),s}const oi=["cdn_permalink"],qt={},Ve=(t,e)=>e.split(" ").forEach(s=>qt[s]=t);Ve("image","jpg jpeg png gif webp svg avif bmp tif tiff heic ico");Ve("video","mp4 webm mov m4v avi mkv ogv");Ve("audio","mp3 wav ogg oga m4a aac flac");Ve("document","pdf doc docx xls xlsx ppt pptx txt csv rtf md");Ve("model","glb gltf obj fbx stl usdz ply 3ds dae");function nn(t){const e=(t.name.split(".").pop()||"").toLowerCase();if(qt[e]==="model")return"model";const s=(t.file_type||t.type||"").toLowerCase();return s.startsWith("image")?"image":s.startsWith("video")?"video":s.startsWith("audio")?"audio":s.includes("pdf")||s.includes("document")||s.includes("text")?"document":qt[e]??"other"}function as(t){var e,s,o,i,r,n,l,a,c,u,p,f,v,m,w,k;return{uuid:t.uuid,name:t.name,folder:(typeof t.folder=="string"?t.folder:(e=t.folder)==null?void 0:e.name)||"/",folderUuid:typeof t.folder=="string"||(s=t.folder)==null?void 0:s.uuid,type:nn(t),fileType:t.file_type??t.type,cdnUrl:((o=t.url)==null?void 0:o.cdn_permalink)??((i=t.url)==null?void 0:i.cdn)??t.cdn_permalink??t.cdn_url,thumbnailUrl:((r=t.info)==null?void 0:r.video_thumbnail)??((n=t.info)==null?void 0:n.thumbnail)??((l=t.info)==null?void 0:l.image_thumbnail)??((a=t.data)==null?void 0:a.thumbnail)??((c=t.info)==null?void 0:c.preview),...t.visibility===void 0?{}:{isPublic:Jo(t.visibility)},size:typeof t.size=="object"?(u=t.size)==null?void 0:u.bytes:t.size,duration:((p=t.info)==null?void 0:p.video_duration)??((f=t.info)==null?void 0:f.duration),width:t.width??(((v=t.info)==null?void 0:v.img_w)||((m=t.info)==null?void 0:m.video_w)),height:t.height??(((w=t.info)==null?void 0:w.img_h)||((k=t.info)==null?void 0:k.video_h)),createdAt:t.created_at,modifiedAt:t.modified_at}}function an(t){var n;const e=t.fields??oi,s=t.sortBy??"created_at",o=t.sortDirection??"desc",i=[];if(t.search&&i.push(t.search),t.q&&i.push(t.q),(n=t.types)!=null&&n.length&&i.push(`type:${t.types.map(l=>`"${l}"`).join(",")}`),t.sizeBucket){const[l,a]=si[t.sizeBucket];i.push(`size:"${l??""}..${a??""}"`)}if(t.durationRange){const{min:l,max:a}=t.durationRange;(l!=null||a!=null)&&i.push(`video_duration:"${l??""}..${a??""}"`)}const r=Date.now();return t.createdWithin&&i.push(`created>"${rt(t.createdWithin,r).toISOString()}"`),t.updatedWithin&&i.push(`updated>"${rt(t.updatedWithin,r).toISOString()}"`),{offset:t.offset??0,limit:t.limit??100,format:"json,regvar:api,select:internal",preview:2301,recursive:t.recursive??1,fields:e.length?e:void 0,sort:`${s}:${o}`,folder:t.folder,q:i.length?i.join(" "):void 0}}async function zt(t,e={}){const s=an(e),o=await t.get("/files",s),i=(o.files??[]).map(as),r=typeof o.total=="number"?o.total:o.count??i.length;return{assets:i,total:r}}const ln={image:"image",video:"video",audio:"audio",document:"document",model:"other",archive:"other",font:"other",other:"other"};function dn(t,e,s){var o;if((o=e.types)!=null&&o.length&&!e.types.includes(ln[t.type]))return!1;if(e.sizeBucket){const[i,r]=si[e.sizeBucket];if(t.size==null||i!=null&&t.size<i*Hs||r!=null&&t.size>=r*Hs)return!1}if(e.durationRange){const{min:i,max:r}=e.durationRange;if(t.duration==null||i!=null&&t.duration<i||r!=null&&t.duration>r)return!1}return!(e.createdWithin&&!((t.createdAt?Date.parse(t.createdAt):NaN)>=rt(e.createdWithin,s).getTime())||e.updatedWithin&&!((t.modifiedAt?Date.parse(t.modifiedAt):NaN)>=rt(e.updatedWithin,s).getTime()))}function cn(t,e){const s=i=>i.normalize("NFC").toLowerCase(),o=s(t.name);return s(e).split(/\s+/).every(i=>o.includes(i))}function hn(t,e,s){return[...t].sort(Ar(e,s,Cr))}async function un(t,e,s={}){const o=s.fields??oi,i=new Array(e.length);let r=0;const n=async()=>{for(;r<e.length;){const a=r++;try{const c=await t.get(`/file/${encodeURIComponent(e[a])}`,{format:"json,regvar:api,select:internal",preview:2301,fields:o.length?o:void 0});c!=null&&c.file&&(i[a]=as(c.file))}catch{}}},l=Math.min(s.concurrency??8,e.length);return await Promise.all(Array.from({length:l},n)),i.filter(a=>a!==void 0)}const Bs=500;async function ii(t,e){const s=[];for(let i=0;i<e.length;i+=Bs)s.push(e.slice(i,i+Bs));return(await Promise.all(s.map(i=>t.query("/files",void 0,{files_uuids:i})))).flatMap(i=>(i.files??[]).map(as))}async function pn(t,e,s){const o=await t.put(`/file/${encodeURIComponent(e)}/name`,{name:s});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to rename file")}async function fn(t,e){const s=await t.delete("/files",{files_uuids:e});if((s==null?void 0:s.status)==="error")throw new Error(s.msg||"Failed to delete files")}async function gn(t,e,s){const o=await t.post("/files/move",{files_uuids:e,new_folder_name:s});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to move files")}async function mn(t){return(await t.get("/labels")).labels??[]}function vn(t){if(t.sid)return`labels:${t.sid.replace(/^#/,"")}`}async function ri(t,e){const s=await t.get(e);if(!Array.isArray(s==null?void 0:s.permissions))throw new Error(`No permissions in the answer of ${e}`);return s.permissions}const bn=(t,e)=>ri(t,`/folder/${encodeURIComponent(e)}/permissions`),xn=(t,e)=>ri(t,`/file/${encodeURIComponent(e)}/permissions`);async function wn(t,e){return e.length===0?{}:(await t.post("/folders/previews",{folders:e})).folders||{}}const Vt=100,js=1e3,qs={types:[],size:null,duration:null,created:null,updated:null},yn=3500,$n=8;class He{constructor(e,s={}){this.client=e,this.listeners=new Set,this.loadSeq=0,this.treeSeq=0,this.permissionsAsked=new Set,this.permissionsSeq=0,this.permissionQueue=[],this.permissionLanes=0,this.fetchedCount=0,this.selectionAnchor=null,this.favAdapter=s.favourites,this.onScopeChange=s.onScopeChange,this.root=`/${(s.rootFolder??"").replace(/^\/+|\/+$/g,"")}`,this.state={scope:{type:"folder",value:this.root},viewMode:s.viewMode??"grid",gridSize:s.gridSize??"m",sortBy:s.sortBy??"created_at",sortDirection:s.sortDirection??"desc",searchQuery:"",filters:{...qs},folders:[],folderPreviews:{},labels:[],assets:[],total:0,truncated:!1,hasMore:!1,loadingMore:!1,treeChildren:{},expandedFolders:new Set,selection:new Set,favourites:new Set,folderPermissions:{},filePermissions:{},loading:!1,error:null}}async init(){await Promise.all([this.root==="/"?this.loadLabels():void 0,this.loadFavourites(),this.loadFolderChildren(this.root)]),await this.load()}async loadFolderChildren(e){if(!this.state.treeChildren[e])try{const s=await Ze(this.client,{folderPath:e});this.set({treeChildren:{...this.state.treeChildren,[e]:s}})}catch{}}async toggleFolder(e){const s=new Set(this.state.expandedFolders);s.has(e)?(s.delete(e),this.set({expandedFolders:s})):(await this.loadFolderChildren(e),s.add(e),this.set({expandedFolders:s}))}async loadLabels(){try{this.set({labels:await mn(this.client)})}catch{}}async loadFavourites(){if(this.favAdapter)try{this.set({favourites:new Set(await this.favAdapter.list())})}catch{}}async toggleFavourite(e){const s=this.state.favourites.has(e),o=new Set(this.state.favourites);s?o.delete(e):o.add(e),this.set({favourites:o});try{this.favAdapter&&(s?await this.favAdapter.remove(e):await this.favAdapter.add(e))}catch{const i=new Set(this.state.favourites);s?i.add(e):i.delete(e),this.set({favourites:i});return}this.state.scope.type==="favourites"&&this.load()}getState(){return this.state}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}set(e){this.state={...this.state,...e};for(const s of this.listeners)s(this.state)}loadFolderPermissions(e){return this.askPermissions("folderPermissions",e,async()=>{var o,i;const s=((o=this.findFolder(r=>r.path===e))==null?void 0:o.uuid)??((i=this.state.assets.find(r=>r.folder===e))==null?void 0:i.folderUuid)??await xr(this.client,e);return s?bn(this.client,s):void 0})}loadFilePermissions(e){return this.askPermissions("filePermissions",e,()=>xn(this.client,e))}askPermissions(e,s,o){if(this.permissionsAsked.has(s))return Promise.resolve();this.permissionsAsked.add(s);const i=this.permissionsSeq;return new Promise(r=>{this.permissionQueue.push(async()=>{try{if(i!==this.permissionsSeq)return;const n=await o();if(!n||i!==this.permissionsSeq)return;this.set({[e]:{...this.state[e],[s]:n}})}catch{}finally{r()}}),this.runPermissionQueue()})}async runPermissionQueue(){if(!(this.permissionLanes>=$n)){this.permissionLanes++;for(let e=this.permissionQueue.shift();e;e=this.permissionQueue.shift())await e();this.permissionLanes--}}forgetPermissions(){this.permissionsSeq++,this.permissionsAsked.clear(),this.set({folderPermissions:{},filePermissions:{}})}isInRoot(e){return this.root==="/"?!0:`/${e.replace(/^\/+|\/+$/g,"")}/`.startsWith(`${this.root}/`)}setScope(e){var s;e.type==="folder"&&!this.isInRoot(e.value??"/")&&(e={type:"folder",value:this.root}),this.selectionAnchor=null,this.set({scope:e,selection:new Set}),(s=this.onScopeChange)==null||s.call(this,e),this.load()}openFolder(e){this.setScope({type:"folder",value:e})}openLabel(e){this.setScope({type:"label",value:e})}openFavourites(){this.setScope({type:"favourites"})}setViewMode(e){this.set({viewMode:e})}setGridSize(e){this.set({gridSize:e})}setSort(e,s){this.set({sortBy:e,sortDirection:s}),this.load()}setSearch(e){this.set({searchQuery:e}),this.load()}setFilters(e){this.set({filters:{...this.state.filters,...e}}),this.load()}toggleType(e){const s=this.state.filters.types;this.setFilters({types:s.includes(e)?s.filter(o=>o!==e):[...s,e]})}get activeFilterCount(){const{types:e,size:s,duration:o,created:i,updated:r}=this.state.filters;return e.length+(s?1:0)+(o?1:0)+(i?1:0)+(r?1:0)}clearFilters(){this.activeFilterCount&&(this.set({filters:{...qs}}),this.load())}toggleSelect(e,s=!1){const o=new Set(s?this.state.selection:[]),i=!o.has(e);i?o.add(e):o.delete(e),i&&(this.selectionAnchor=e),this.set({selection:o})}selectRange(e){const s=this.state.assets,o=s.findIndex(a=>a.uuid===e);if(o<0)return;const i=this.selectionAnchor!=null?s.findIndex(a=>a.uuid===this.selectionAnchor):-1;if(i<0){this.toggleSelect(e,!0);return}const[r,n]=i<=o?[i,o]:[o,i],l=new Set(this.state.selection);for(let a=r;a<=n;a++)l.add(s[a].uuid);this.set({selection:l})}setSelection(e){const s=new Set(e);let o=null;for(const i of s)o=i;this.selectionAnchor=o,this.set({selection:s})}clearSelection(){this.selectionAnchor=null,this.set({selection:new Set})}get currentFolderPath(){return this.state.scope.type==="folder"?this.state.scope.value??this.root:this.root}async refreshTree(){const e=++this.treeSeq,s=new Set([this.root,this.currentFolderPath,...this.state.expandedFolders]),o={};await Promise.all([...s].map(async i=>{try{o[i]=await Ze(this.client,{folderPath:i})}catch{}})),e===this.treeSeq&&this.set({treeChildren:{...this.state.treeChildren,...o}})}static parentOf(e){return e.replace(/\/[^/]*$/,"")||"/"}findFolderPath(e){return this.folderPath(e)}folderPath(e){var s;return(s=this.findFolder(o=>o.uuid===e))==null?void 0:s.path}findFolder(e){for(const s of[this.state.folders,...Object.values(this.state.treeChildren)]){const o=s.find(e);if(o)return o}}redirectScope(e,s){const{scope:o}=this.state;if(o.type!=="folder"||!o.value)return!1;const i=o.value;return i!==e&&!i.startsWith(e+"/")?!1:(s===null?this.openFolder(He.parentOf(e)):this.openFolder(i===e?s:s+i.slice(e.length)),!0)}async createFolder(e){await wr(this.client,e,this.currentFolderPath),await this.refreshTree(),this.forgetPermissions(),await this.load()}async renameFolderById(e,s){const o=this.folderPath(e);await yr(this.client,e,s),await this.refreshTree(),this.forgetPermissions();const i=o?`${He.parentOf(o).replace(/\/$/,"")}/${s}`:null;o&&i&&this.redirectScope(o,i)||await this.load()}async deleteFolderById(e){const s=this.folderPath(e);await $r(this.client,[e]),this.refreshCountsSoon(),await this.refreshTree(),this.forgetPermissions(),s&&this.redirectScope(s,null)||await this.load()}async moveFolderById(e,s){const o=this.folderPath(e);await kr(this.client,[e],s),this.refreshCountsSoon(),await this.refreshTree(),this.forgetPermissions();const i=(o==null?void 0:o.split("/").pop())??"",r=o?`${s.replace(/\/$/,"")}/${i}`:null;o&&r&&this.redirectScope(o,r)||await this.load()}async renameAsset(e,s){await pn(this.client,e,s),await this.load()}async deleteAssets(e){await fn(this.client,e),this.clearSelection(),this.refreshCountsSoon(),await this.load()}async moveAssets(e,s){await gn(this.client,e,s),this.forgetPermissions(),this.clearSelection(),this.refreshCountsSoon(),await this.load()}refreshCountsSoon(){clearTimeout(this.countsTimer),this.countsTimer=setTimeout(()=>void this.refreshCounts(),yn)}async refreshCounts(){if(this.state.scope.type==="folder")try{const e=await Ze(this.client,{folderPath:this.currentFolderPath}),s=new Map(e.map(o=>[o.uuid,o]));this.set({folders:this.state.folders.map(o=>{const{fileCount:i,totalFileCount:r}=s.get(o.uuid)??o;return{...o,fileCount:i,totalFileCount:r}})})}catch{}}dispose(){clearTimeout(this.countsTimer)}facetParams(){const{types:e,size:s,duration:o,created:i,updated:r}=this.state.filters;return{types:e.length?e:void 0,sizeBucket:s??void 0,durationRange:o??void 0,createdWithin:i??void 0,updatedWithin:r??void 0}}async fetchAssetsPage(e){const{scope:s,sortBy:o,sortDirection:i}=this.state,r=this.state.searchQuery||void 0,n=this.facetParams();if(s.type==="favourites"){const p=[...this.state.favourites],f=await un(this.client,p.slice(0,js)),v=Date.now(),m=f.filter(k=>this.isInRoot(k.folder)&&dn(k,n,v)&&cn(k,r??"")),w=hn(m,o,i);return{assets:w,total:w.length,truncated:p.length>js,hasMore:!1,fetched:0}}const l={sortBy:o,sortDirection:i,search:r,...n,offset:e,limit:Vt},a=this.root==="/"?void 0:this.root;let c;if(s.type==="folder"){const p=this.state.searchQuery.trim()?1:0;c=await zt(this.client,{...l,folder:s.value??this.root,recursive:p})}else if(s.type==="label"){const p=this.state.labels.find(v=>v.uuid===s.value),f=p?vn(p):void 0;c=await zt(this.client,{...l,folder:a,recursive:1,q:f})}else c=await zt(this.client,{...l,folder:a,recursive:1});const u=c.assets.length===Vt;return{assets:c.assets,total:c.total,truncated:!1,hasMore:u,fetched:c.assets.length}}async load(){const e=++this.loadSeq;this.set({loading:!0,loadingMore:!1,error:null});try{const s=Ze(this.client,{folderPath:this.currentFolderPath}),o=this.fetchAssetsPage(0),[i,r]=await Promise.all([s,o]);if(e!==this.loadSeq)return;this.fetchedCount=r.fetched,this.set({folders:i,assets:r.assets,total:r.total,truncated:r.truncated,hasMore:r.hasMore,loading:!1,treeChildren:{...this.state.treeChildren,[this.currentFolderPath]:i}}),this.loadFolderPreviews(i,e)}catch(s){if(e!==this.loadSeq)return;this.set({error:s instanceof Error?s.message:String(s),loading:!1,folders:[],assets:[],total:0,truncated:!1,hasMore:!1})}}async addVideoPosters(e){const s=e.filter(o=>{var i;return o.file_uuid&&((i=o.file_type)==null?void 0:i.startsWith("video"))});if(s.length)try{const o=await ii(this.client,[...new Set(s.map(r=>r.file_uuid))]),i=new Map(o.map(r=>[r.uuid,r.thumbnailUrl]));for(const r of s)r.poster_url=i.get(r.file_uuid)}catch{}}async loadFolderPreviews(e,s){if(this.state.scope.type!=="folder"||!e.length||this.state.searchQuery||this.activeFilterCount)return;const o=e.map(r=>r.uuid);let i={};try{i=await wn(this.client,o),await this.addVideoPosters(Object.values(i).flat())}catch{}s===this.loadSeq&&this.set({folderPreviews:Object.fromEntries(o.map(r=>[r,i[r]??[]]))})}async loadMore(){if(this.state.loading||this.state.loadingMore||!this.state.hasMore)return;const e=this.loadSeq;this.set({loadingMore:!0});try{const s=await this.fetchAssetsPage(this.fetchedCount);if(e!==this.loadSeq)return;this.fetchedCount+=s.fetched;const o=new Set(this.state.assets.map(r=>r.uuid)),i=s.assets.filter(r=>!o.has(r.uuid));this.set({assets:[...this.state.assets,...i],total:s.total,hasMore:s.hasMore,loadingMore:!1,error:null})}catch(s){if(e!==this.loadSeq)return;this.set({error:s instanceof Error?s.message:String(s),loadingMore:!1})}}}class kn{constructor(e="sfx-light-dam:favourites"){this.key=e}read(){try{const e=localStorage.getItem(this.key);return new Set(e?JSON.parse(e):[])}catch{return new Set}}write(e){try{localStorage.setItem(this.key,JSON.stringify([...e]))}catch{}}list(){return[...this.read()]}has(e){return this.read().has(e)}add(e){const s=this.read();s.add(e),this.write(s)}remove(e){const s=this.read();s.delete(e),this.write(s)}}const _n={excellent:90,good:75,fair:60},Cn={fullhd:1920,large:1200,medium:600,small:300},Sn={webp:"awebp,webp",gif:"agif,gif"};function En(t,{preset:e=!1}={}){const s={},o=!e&&!!(t.width||t.height);return o&&t.width&&(s.w=t.width),o&&t.height&&(s.h=t.height),t.quality!=null&&t.format!=="png"&&(s.q=t.quality),t.format&&(s.force_format=Sn[t.format]??t.format),t.fit&&o&&(s.func=t.fit),t.noUpscale&&o&&(s.org_if_sml=1),t.downloadAs&&(s.force_download=An(t.downloadAs,t.format)),Object.keys(s).length&&(s.download=null),s}function An(t,e){if(!e)return t;const s=e==="jpeg"?"jpg":e;return`${t.replace(/\.[^./\\]+$/,"")||t}.${s}`}const Mn='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path d="M24 4 42 14v20L24 44 6 34V14z" fill="#eef2ff" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/><path d="M24 4 42 14 24 24 6 14z" fill="#c7d2fe" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/><path d="M24 24v20M24 24 6 14M24 24 42 14" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/></svg>',N=`data:image/svg+xml,${encodeURIComponent(Mn)}`,st={_default:g+"GENERIC.svg?vh=9a518a",png:g+"PNG.svg?vh=96cd9a",jpg:g+"JPG.svg?vh=06e819",jpg2:g+"JPG2.svg?vh=f0eb7f",jpeg:g+"JPEG.svg?vh=6a65e9",gif:g+"GIF.svg?vh=c3c2c3",bmp:g+"BMP.svg?vh=d2243a",webp:g+"WEBP.svg?vh=fedd74",svg:g+"SVG.svg?vh=a15e46",tiff:g+"TIFF.svg?vh=1f30c3",tif:g+"TIF.svg?vh=b383c9",heic:g+"HEIC.svg?vh=84adfe",avif:g+"AVIF.svg?vh=536b30",ico:g+"ICO.svg?vh=79063d",psd:g+"PSD.svg?vh=be6140",psb:g+"PSB.svg?vh=678646",ai:g+"AI.svg?vh=84b254",dwg:g+"DWG.svg?vh=971fb3",mp4:g+"MP4.svg?vh=42f175",webm:g+"WEBM.svg?vh=26a84a",avi:g+"AVI.svg?vh=d22ba8",mpeg:g+"MPEG.svg?vh=ba93bb",ogv:g+"OGV.svg?vh=74d453","3gp":g+"3GP.svg?vh=f0d388","3g2":g+"3G2.svg?vh=04c652",swf:g+"SWF.svg?vh=3955e2",fla:g+"FLA.svg?vh=daf585",m3u8:g+"M3U8.svg?vh=7d5e62",mp3:g+"MP3.svg?vh=66bbef",wav:g+"WAV.svg?vh=d7a7d5",aac:g+"AAC.svg?vh=07f3f9",oga:g+"OGA.svg?vh=a5c622",opus:g+"OPUS.svg?vh=9548b1",weba:g+"WEBA.svg?vh=4dcf70",mid:g+"MID.svg?vh=3f0e29",midi:g+"MIDI.svg?vh=9fedec",cda:g+"CDA.svg?vh=85b83b",pdf:g+"PDF.svg?vh=18c5f7",doc:g+"DOC.svg?vh=d1b47c",docx:g+"DOCX.svg?vh=1eb6b0",txt:g+"TXT.svg?vh=307979",rtf:g+"RTF.svg?vh=978c5f",xls:g+"XLS.svg?vh=13b5f7",xlsx:g+"XLSX.svg?vh=79d64a",ppt:g+"PPT.svg?vh=4ee29b",pptx:g+"PPTX.svg?vh=8b1568",pps:g+"PPT.svg?vh=4ee29b",csv:g+"CSV.svg?vh=4add78",tsv:g+"TSV.svg?vh=800a87",ssv:g+"SSV.svg?vh=f930c4",psv:g+"PSV.svg?vh=de269f",odt:g+"ODT.svg?vh=940781",ods:g+"ODS.svg?vh=9fbe9a",odp:g+"ODP.svg?vh=bf892d",dbf:g+"DBF.svg?vh=457bd4",vsd:g+"VSD.svg?vh=8a9ccb",abw:g+"ABW.svg?vh=313dc7",epub:g+"EPUB.svg?vh=15263d",azw:g+"AZW.svg?vh=a018b1",ics:g+"ICS.svg?vh=909f63",ogx:g+"OGX.svg?vh=f694d2",zip:g+"ZIP.svg?vh=84f98b",rar:g+"RAR.svg?vh=1d6423","7z":g+"7Z.svg?vh=e007e5",tar:g+"TAR.svg?vh=603aed",gz:g+"GZ.svg?vh=de13f7",bz:g+"BZ.svg?vh=0374ff",bz2:g+"BZ2.svg?vh=e14294",arc:g+"ARC.svg?vh=942fad",jar:g+"JAR.svg?vh=149796",mpkg:g+"MPKG.svg?vh=dea655",ttf:g+"TTF.svg?vh=d2e2c1",otf:g+"OTF.svg?vh=c904fd",woff:g+"WOFF.svg?vh=4b8177",woff2:g+"WOFF2.svg?vh=b532d3",eot:g+"EOT.svg?vh=a54980",js:g+"JS.svg?vh=524691",mjs:g+"MJS.svg?vh=d57921",ts:g+"TS.svg?vh=9af3ae",css:g+"CSS.svg?vh=287863",html:g+"HTML.svg?vh=fa7a87",htm:g+"HTM.svg?vh=21323d",xhtml:g+"XHTML.svg?vh=e6d6a9",xul:g+"XUL.svg?vh=6c9c71",json:g+"JSON.svg?vh=104c9e",jsonld:g+"JSONLD.svg?vh=f30c0f",xml:g+"XML.svg?vh=7f7194",php:g+"PHP.svg?vh=503e36",sh:g+"SH.svg?vh=3b820e",csh:g+"CSH.svg?vh=08c0cc",exe:g+"EXE.svg?vh=ccca53",iso:g+"ISO.svg?vh=064b8f",bin:g+"BIN.svg?vh=1e9618",glb:N,gltf:N,obj:N,fbx:N,stl:N,usdz:N,ply:N,"3ds":N,dae:N};function Bd(){return st._default}const Pn={"image/svg+xml":"svg","image/vnd.adobe.photoshop":"psd","video/quicktime":"mp4","video/x-msvideo":"avi","audio/mpeg":"mp3","audio/x-wav":"wav","audio/wave":"wav","audio/ogg":"oga","video/ogg":"ogv","application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx","application/vnd.ms-excel":"xls","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"xlsx","application/vnd.ms-powerpoint":"ppt","application/vnd.openxmlformats-officedocument.presentationml.presentation":"pptx","application/vnd.oasis.opendocument.text":"odt","application/vnd.oasis.opendocument.spreadsheet":"ods","application/vnd.oasis.opendocument.presentation":"odp","application/epub+zip":"epub","application/x-zip-compressed":"zip","application/x-7z-compressed":"7z","application/x-rar-compressed":"rar","application/vnd.rar":"rar","application/gzip":"gz","application/x-tar":"tar","application/ld+json":"jsonld","application/xhtml+xml":"xhtml","text/plain":"txt","text/javascript":"js","application/javascript":"js","text/calendar":"ics","font/sfnt":"ttf"};function Tn(t){const e=(t??"").split(";")[0].trim().toLowerCase();return e.includes("/")?Pn[e]??e.split("/")[1]:""}function _e(t,e){const s=((t==null?void 0:t.split(".").pop())||"").toLowerCase();return st[s]||st[Tn(e)]||st._default}function zn(t){return t?j(t,{w:600,force_format:"webp,jpeg",doc_page:1,bypass_process_proxy:1,func:null}):""}const Ln=8e8,Dn=new Set("dng cr2 cr3 crw nef nrw arw sr2 srf orf raw rw2 raf pef srw x3f erf mrw 3fr dcr kdc".split(" ")),On=new Set("x-adobe-dng x-canon-cr2 x-canon-cr3 x-canon-crw x-nikon-nef x-nikon-nrw x-sony-arw x-sony-sr2 x-sony-srf x-olympus-orf x-panasonic-raw x-panasonic-rw2 x-fuji-raf x-pentax-pef x-samsung-srw x-sigma-x3f x-epson-erf x-minolta-mrw x-hasselblad-3fr x-kodak-dcr x-kodak-kdc".split(" ").map(t=>`image/${t}`)),Fn=new Set("jpg jpeg png gif webp svg avif bmp tif tiff heic heif ico psd".split(" ")),Rn=new Set("mp4 webm mov m4v avi mkv ogv".split(" ")),In="fdt",Un="text/xml+sfxtemplate";function ni(t){const e=(t.mime??"").toLowerCase(),s=(t.name.split(".").pop()??"").toLowerCase();return e===Un||s===In}function Nn(t){const e=(t.mime??"").toLowerCase(),s=(t.name.split(".").pop()??"").toLowerCase(),o=!e.includes("/");return On.has(e)||Dn.has(s)?"raw":ni(t)?"image":e.includes("pdf")||o&&s==="pdf"?"pdf":o&&Fn.has(s)?"image":o&&Rn.has(s)?"video":e.startsWith("image")?"image":e.startsWith("video")?"video":"other"}const ie=(...t)=>t.find(e=>!!e)??"",Hn=new Set(["w","h","q","dpr","func","gravity","force_format"]);function Bn(t,e){if(!t||!e)return t;const s=e.replace(/^\?/,"").split("&").filter(o=>{if(!o)return!1;const i=o.split("=")[0];let r=i;try{r=decodeURIComponent(i)}catch{}return!Hn.has(r)});return s.length?`${t}${t.includes("?")?"&":"?"}${s.join("&")}`:t}function vt(t,e,s={}){const{thumbnailWidth:o=240,thumbnailFunc:i="bound"}=s,r=t.isPublic?null:s.secretKey,n=ie(t.cdnPermalinkUrl,t.cdnUrl),l=n?Qo(ns(n,e),r,e):"",a=ni(t)?Bn(l,t.templateQuery):l,c=t.thumbnailUrl??"",u=t.previewUrl??"",p=t.videoThumbnailUrl??"";let f,v;switch(Nn(t)){case"raw":{const w=a?j(a,{w:o,func:i}):"";f=v=ie(u,c,w);break}case"image":{const w=a?j(a,{w:o,func:i}):"";f=ie(c,u,w),v=ie(a,u,c);break}case"video":f=v=ie(p,c,u);break;case"pdf":{const w=a?j(zn(a),{w:o}):"";f=v=ie(c,u,w);break}default:f=v=ie(c,u)}const m=(t.size??0)>Ln;return{imageUrl:v,thumbnailUrl:f,originalUrl:a,downloadUrl:(m||!a)&&t.publicUrl?t.publicUrl:a,iconUrl:_e(t.name,t.mime)}}function jn(t){const e=t.url;return typeof e=="object"&&e!==null}function ls(t){var s,o,i,r,n,l;if(!jn(t))return{name:t.name,mime:t.fileType||t.type,size:t.size,isPublic:t.isPublic,cdnUrl:t.cdnUrl,thumbnailUrl:t.thumbnailUrl};const e=t.info??{};return{name:t.name,mime:t.mime||t.type,size:(s=t.size)==null?void 0:s.bytes,isPublic:t.visibility===void 0?void 0:Jo(t.visibility),cdnUrl:(o=t.url)==null?void 0:o.cdn,cdnPermalinkUrl:(i=t.url)==null?void 0:i.cdn_permalink,publicUrl:(r=t.url)==null?void 0:r.public,thumbnailUrl:e.thumbnail||e.image_thumbnail||((n=t.data)==null?void 0:n.thumbnail),previewUrl:e.preview,videoThumbnailUrl:e.video_thumbnail,templateQuery:(l=e.custom)==null?void 0:l.template_query}}function bt(t){if(t==null||!Number.isFinite(t)||t<0)return"—";const e=["B","KB","MB","GB","TB"];let s=t,o=0;for(;s>=1024&&o<e.length-1;)s/=1024,o++;const i=(l,a)=>{const c=a>0&&Math.round(l*10)/10<10?1:0,u=l.toFixed(c);return{str:u,rounded:Number(u)}},r=i(s,o);let n=r.str;return r.rounded>=1024&&o<e.length-1&&(s/=1024,o++,n=i(s,o).str),`${n} ${e[o]}`}function nt(t){if(!t)return"—";const e=new Date(t);return Number.isNaN(e.getTime())?t:e.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function ai(t,e){return t&&e?`${t} × ${e}`:"—"}function li(t,e){let s;const o=((...i)=>{clearTimeout(s),s=setTimeout(()=>t(...i),e)});return o.cancel=()=>clearTimeout(s),o}const qn=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,Wt="/";function at(t){const e=t.trim().toLowerCase();return qn.test(e)?e.slice(0,-4):e}function Vn(t){const e=new Map;for(const s of Object.keys(t.uuids)){const o=at(s);e.has(o)||e.set(o,s)}return[...e.values()]}function Vs(t,e){var i;const s=[];let o=0;for(const r of t){const n=(i=e[r])==null?void 0:i.title;n?s.push(n):o+=1}return{titles:s,hiddenCount:o}}function Ws(t){const e=t.replace(/\/+$/,"");return e&&!e.startsWith(Wt)?`${Wt}${e}`:e}function Wn(t,e){return t===e||t.startsWith(`${e}${Wt}`)}function Kn(t){const e=new Map;for(const[s,o]of Object.entries(t.uuids)){const i=at(s),r=e.get(i)??new Set;o.forEach(n=>r.add(n)),e.set(i,r)}return e}function Yn({selection:t,inUse:e,folderFiles:s=[]}){const o=Kn(e),i=new Set,r=new Set,n=[];for(const a of t.files){const c=at(a.uuid),u=o.get(c);!(u!=null&&u.size)||i.has(c)||(i.add(c),u.forEach(p=>r.add(p)),n.push({uuid:a.uuid,portals:Vs(u,e.portals)}))}const l=t.folders.map(a=>({folder:a,path:Ws(a.path),fileCount:0,portalUuids:new Set}));for(const a of s){const c=at(a.uuid),u=o.get(c);if(!(u!=null&&u.size)||i.has(c))continue;const p=Ws(a.folderPath),f=l.find(({path:v})=>Wn(p,v));f&&(i.add(c),f.fileCount+=1,u.forEach(v=>{f.portalUuids.add(v),r.add(v)}))}return{files:n,folders:l.filter(({fileCount:a})=>a>0).map(({folder:a,fileCount:c,portalUuids:u})=>({uuid:a.uuid,path:a.path,fileCount:c,portals:Vs(u,e.portals)})),portalCount:r.size,hasPortalReferences:Object.keys(e.portals).length>0}}const Gn="https://api-portals.scaleflex.com",Xn=1e4,Zn=5*6e4,R={SKIPPED:"skipped",NONE:"none",IN_USE:"inUse",FAILED:"failed"},Qn=403;class di extends Error{constructor(e){super(`portals-api answered ${e}`),this.status=e}}const Ks=new Map;async function Ys(t,e,s){const o=new AbortController,i=setTimeout(()=>o.abort(),Xn),r=()=>o.abort();s==null||s.addEventListener("abort",r);try{const n=await fetch(t,{headers:e,signal:o.signal});if(!n.ok)throw new di(n.status);return await n.json()}finally{clearTimeout(i),s==null||s.removeEventListener("abort",r)}}const Gs=t=>t instanceof di&&t.status===Qn;function Jn({client:t,container:e,baseUrl:s=Gn}){const o=s.replace(/\/+$/,""),i=`${o}|${e}`,r=()=>({"X-Filerobot-Key":t.authKey??"","X-Project-Container":e}),n=async l=>{if((Ks.get(i)??0)>Date.now())return!0;try{const{count:a}=await Ys(`${o}/portals/count`,r(),l);return a>0?!1:(Ks.set(i,Date.now()+Zn),!0)}catch(a){if(Gs(a))throw a;return null}};return{async check(l,a){try{if(await n(a))return{status:R.SKIPPED};const c=await Ys(`${o}/assets/in-use`,r(),a);if(Object.keys(c.portals??{}).length===0)return{status:R.SKIPPED};const u=l.folders.length?Vn(c):[],p=u.length?(await ii(t,u)).map(m=>({uuid:m.uuid,folderPath:m.folder})):[],f=Yn({selection:l,inUse:c,folderFiles:p});return{status:f.files.length+f.folders.length>0?R.IN_USE:R.NONE,impact:f}}catch(c){return Gs(c)?{status:R.SKIPPED}:{status:R.FAILED}}}}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ds={ATTRIBUTE:1,CHILD:2,ELEMENT:6},xt=t=>(...e)=>({_$litDirective$:t,values:e});let wt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,s,o){this._$Ct=e,this._$AM=s,this._$Ci=o}_$AS(e,s){return this.update(e,s)}update(e,s){return this.render(...s)}};const Lt=t=>t.includes("-")?t:t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`);class ea extends wt{constructor(e){if(super(e),this._appliedProps=new Set,e.type!==ds.ELEMENT)throw new Error("cspStyle must be used as an element directive: <el ${cspStyle({...})}>")}render(e){return U}update(e,[s]){if(s===this._lastStyles)return U;this._lastStyles=s;const{style:o}=e.element,i=s??{};for(const r of this._appliedProps)(!(r in i)||i[r]==null||i[r]==="")&&(o.removeProperty(Lt(r)),this._appliedProps.delete(r));for(const[r,n]of Object.entries(i))n!=null&&n!==""?(o.setProperty(Lt(r),n),this._appliedProps.add(r)):this._appliedProps.has(r)&&(o.removeProperty(Lt(r)),this._appliedProps.delete(r));return U}}const yt=xt(ea);function ci(t,e){customElements.get(t)||customElements.define(t,e)}const A=t=>e=>(ci(t,e),e);var ta=Object.defineProperty,sa=Object.getOwnPropertyDescriptor,cs=(t,e,s,o)=>{for(var i=o>1?void 0:o?sa(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&ta(e,s,i),i};const oa={sparkles:[{tag:"path",attrs:{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"}},{tag:"path",attrs:{d:"M5 3v4"}},{tag:"path",attrs:{d:"M19 17v4"}},{tag:"path",attrs:{d:"M3 5h4"}},{tag:"path",attrs:{d:"M17 19h4"}}],search:[{tag:"circle",attrs:{cx:"11",cy:"11",r:"8"}},{tag:"path",attrs:{d:"m21 21-4.3-4.3"}}],check:"M20 6 9 17l-5-5","check-check":[{tag:"path",attrs:{d:"M18 6 7 17l-5-5"}},{tag:"path",attrs:{d:"m22 10-7.5 7.5L13 16"}}],close:[{tag:"path",attrs:{d:"M18 6 6 18"}},{tag:"path",attrs:{d:"m6 6 12 12"}}],"chevron-left":"m15 18-6-6 6-6","chevron-right":"m9 18 6-6-6-6","chevron-down":"m6 9 6 6 6-6",download:[{tag:"path",attrs:{d:"M12 15V3"}},{tag:"path",attrs:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}},{tag:"path",attrs:{d:"m7 10 5 5 5-5"}}],upload:[{tag:"path",attrs:{d:"M12 3v12"}},{tag:"path",attrs:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}},{tag:"path",attrs:{d:"m17 8-5-5-5 5"}}],fullscreen:[{tag:"path",attrs:{d:"M8 3H5a2 2 0 0 0-2 2v3"}},{tag:"path",attrs:{d:"M21 8V5a2 2 0 0 0-2-2h-3"}},{tag:"path",attrs:{d:"M3 16v3a2 2 0 0 0 2 2h3"}},{tag:"path",attrs:{d:"M16 21h3a2 2 0 0 0 2-2v-3"}}],trash:[{tag:"path",attrs:{d:"M10 11v6"}},{tag:"path",attrs:{d:"M14 11v6"}},{tag:"path",attrs:{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}},{tag:"path",attrs:{d:"M3 6h18"}},{tag:"path",attrs:{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}}],more:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"1"}},{tag:"circle",attrs:{cx:"19",cy:"12",r:"1"}},{tag:"circle",attrs:{cx:"5",cy:"12",r:"1"}}],grid:[{tag:"rect",attrs:{x:"3",y:"3",width:"18",height:"18",rx:"2"}},{tag:"path",attrs:{d:"M12 3v18"}},{tag:"path",attrs:{d:"M3 12h18"}}],list:[{tag:"path",attrs:{d:"M3 5h.01"}},{tag:"path",attrs:{d:"M3 12h.01"}},{tag:"path",attrs:{d:"M3 19h.01"}},{tag:"path",attrs:{d:"M8 5h13"}},{tag:"path",attrs:{d:"M8 12h13"}},{tag:"path",attrs:{d:"M8 19h13"}}],preview:[{tag:"path",attrs:{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"3"}}],select:[{tag:"path",attrs:{d:"M5 12h14"}},{tag:"path",attrs:{d:"M12 5v14"}}],"gallery-vertical-end":[{tag:"path",attrs:{d:"M7 2h10"}},{tag:"path",attrs:{d:"M5 6h14"}},{tag:"rect",attrs:{width:"18",height:"12",x:"3",y:"10",rx:"2"}}],filter:[{tag:"path",attrs:{d:"M2 5h20"}},{tag:"path",attrs:{d:"M6 12h12"}},{tag:"path",attrs:{d:"M9 19h6"}}],sort:[{tag:"path",attrs:{d:"m21 16-4 4-4-4"}},{tag:"path",attrs:{d:"M17 20V4"}},{tag:"path",attrs:{d:"m3 8 4-4 4 4"}},{tag:"path",attrs:{d:"M7 4v16"}}],"sort-asc":[{tag:"path",attrs:{d:"m3 8 4-4 4 4"}},{tag:"path",attrs:{d:"M7 4v16"}},{tag:"path",attrs:{d:"M11 12h4"}},{tag:"path",attrs:{d:"M11 16h7"}},{tag:"path",attrs:{d:"M11 20h10"}}],"sort-desc":[{tag:"path",attrs:{d:"m3 16 4 4 4-4"}},{tag:"path",attrs:{d:"M7 20V4"}},{tag:"path",attrs:{d:"M11 4h4"}},{tag:"path",attrs:{d:"M11 8h7"}},{tag:"path",attrs:{d:"M11 12h10"}}],image:[{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}},{tag:"circle",attrs:{cx:"9",cy:"9",r:"2"}},{tag:"path",attrs:{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}}],video:[{tag:"path",attrs:{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}},{tag:"rect",attrs:{x:"2",y:"6",width:"14",height:"12",rx:"2"}}],audio:[{tag:"path",attrs:{d:"M9 18V5l12-2v13"}},{tag:"circle",attrs:{cx:"6",cy:"18",r:"3"}},{tag:"circle",attrs:{cx:"18",cy:"16",r:"3"}}],music:[{tag:"path",attrs:{d:"M9 18V5l12-2v13"}},{tag:"circle",attrs:{cx:"6",cy:"18",r:"3"}},{tag:"circle",attrs:{cx:"18",cy:"16",r:"3"}}],document:[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 9H8"}},{tag:"path",attrs:{d:"M16 13H8"}},{tag:"path",attrs:{d:"M16 17H8"}}],"file-text":[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 9H8"}},{tag:"path",attrs:{d:"M16 13H8"}},{tag:"path",attrs:{d:"M16 17H8"}}],file:[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}}],archive:[{tag:"rect",attrs:{width:"20",height:"5",x:"2",y:"3",rx:"1"}},{tag:"path",attrs:{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}},{tag:"path",attrs:{d:"M10 12h4"}}],font:[{tag:"path",attrs:{d:"M12 4v16"}},{tag:"path",attrs:{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}},{tag:"path",attrs:{d:"M9 20h6"}}],text:[{tag:"path",attrs:{d:"M12 4v16"}},{tag:"path",attrs:{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}},{tag:"path",attrs:{d:"M9 20h6"}}],clapperboard:[{tag:"path",attrs:{d:"m12.296 3.464 3.02 3.956"}},{tag:"path",attrs:{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}},{tag:"path",attrs:{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}},{tag:"path",attrs:{d:"m6.18 5.276 3.1 3.899"}}],folder:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z","folder-open":"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2","folder-plus":[{tag:"path",attrs:{d:"M12 10v6"}},{tag:"path",attrs:{d:"M9 13h6"}},{tag:"path",attrs:{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}}],inbox:[{tag:"path",attrs:{d:"M22 12L16 12L14 15L10 15L8 12L2 12"}},{tag:"path",attrs:{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}}],tags:[{tag:"path",attrs:{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}},{tag:"path",attrs:{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}},{tag:"circle",attrs:{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor"}}],tag:[{tag:"path",attrs:{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}},{tag:"circle",attrs:{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}}],hash:[{tag:"path",attrs:{d:"M4 9h16"}},{tag:"path",attrs:{d:"M4 15h16"}},{tag:"path",attrs:{d:"M10 3 8 21"}},{tag:"path",attrs:{d:"M14 3 16 21"}}],calendar:[{tag:"path",attrs:{d:"M8 2v4"}},{tag:"path",attrs:{d:"M16 2v4"}},{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"4",rx:"2"}},{tag:"path",attrs:{d:"M3 10h18"}}],"file-type":[{tag:"path",attrs:{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}},{tag:"path",attrs:{d:"M14 2v4a2 2 0 0 0 2 2h4"}},{tag:"path",attrs:{d:"M2 13v-1h6v1"}},{tag:"path",attrs:{d:"M5 12v6"}},{tag:"path",attrs:{d:"M4 18h2"}}],scaling:[{tag:"path",attrs:{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}},{tag:"path",attrs:{d:"M14 15H9v-5"}},{tag:"path",attrs:{d:"M20 9V4h-5"}},{tag:"path",attrs:{d:"M20 4l-6 6"}}],history:[{tag:"path",attrs:{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}},{tag:"path",attrs:{d:"M3 3v5h5"}},{tag:"path",attrs:{d:"M12 7v5l4 2"}}],"swatch-book":[{tag:"path",attrs:{d:"M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"}},{tag:"path",attrs:{d:"M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"}},{tag:"path",attrs:{d:"M7 17h.01"}},{tag:"path",attrs:{d:"m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"}}],"badge-check":[{tag:"path",attrs:{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}},{tag:"path",attrs:{d:"m9 12 2 2 4-4"}}],"file-check-2":[{tag:"path",attrs:{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}},{tag:"path",attrs:{d:"M14 2v4a2 2 0 0 0 2 2h4"}},{tag:"path",attrs:{d:"m3 15 2 2 4-4"}}],"user-star":[{tag:"path",attrs:{d:"M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}},{tag:"path",attrs:{d:"M8 15H7a4 4 0 0 0-4 4v2"}},{tag:"circle",attrs:{cx:"10",cy:"7",r:"4"}}],"calendar-check-2":[{tag:"path",attrs:{d:"M8 2v4"}},{tag:"path",attrs:{d:"M16 2v4"}},{tag:"path",attrs:{d:"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}},{tag:"path",attrs:{d:"M3 10h18"}},{tag:"path",attrs:{d:"m16 20 2 2 4-4"}}],box:[{tag:"path",attrs:{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}},{tag:"path",attrs:{d:"m3.3 7 8.7 5 8.7-5"}},{tag:"path",attrs:{d:"M12 22V12"}}],"layout-grid":[{tag:"rect",attrs:{width:"7",height:"7",x:"3",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"14",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"14",y:"14",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"3",y:"14",rx:"1"}}],"layout-template":[{tag:"rect",attrs:{width:"18",height:"7",x:"3",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"9",height:"7",x:"3",y:"14",rx:"1"}},{tag:"rect",attrs:{width:"5",height:"7",x:"16",y:"14",rx:"1"}}],pin:[{tag:"path",attrs:{d:"M12 17v5"}},{tag:"path",attrs:{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 2-2H6a2 2 0 0 0 2 2 1 1 0 0 1 1 1z"}}],"pin-off":[{tag:"path",attrs:{d:"M12 17v5"}},{tag:"path",attrs:{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 2-2H6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v2.34"}},{tag:"path",attrs:{d:"M2 2l20 20"}},{tag:"path",attrs:{d:"M9 12a2 2 0 0 1-1.11 1.79l-1.78.9"}},{tag:"path",attrs:{d:"M17 17H5"}}],lock:[{tag:"rect",attrs:{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}},{tag:"path",attrs:{d:"M7 11V7a5 5 0 0 1 10 0v4"}}],"lock-keyhole":[{tag:"circle",attrs:{cx:"12",cy:"16",r:"1"}},{tag:"rect",attrs:{x:"3",y:"10",width:"18",height:"12",rx:"2"}},{tag:"path",attrs:{d:"M7 10V7a5 5 0 0 1 10 0v3"}}],"lock-keyhole-open":[{tag:"circle",attrs:{cx:"12",cy:"16",r:"1"}},{tag:"rect",attrs:{x:"3",y:"10",width:"18",height:"12",rx:"2"}},{tag:"path",attrs:{d:"M7 10V7a5 5 0 0 1 9.33-2.5"}}],info:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 16v-4"}},{tag:"path",attrs:{d:"M12 8h.01"}}],globe:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}},{tag:"path",attrs:{d:"M2 12h20"}}],"circle-check-big":[{tag:"path",attrs:{d:"M21.801 10A10 10 0 1 1 17 3.335"}},{tag:"path",attrs:{d:"m9 11 3 3L22 4"}}],"x-circle":[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"m15 9-6 6"}},{tag:"path",attrs:{d:"m9 9 6 6"}}],ban:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"m4.9 4.9 14.2 14.2"}}],clock:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 6v6l4 2"}}],"toggle-left":[{tag:"rect",attrs:{width:"20",height:"14",x:"2",y:"5",rx:"7"}},{tag:"circle",attrs:{cx:"9",cy:"12",r:"3"}}],"file-digit":[{tag:"path",attrs:{d:"M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 16h2v6"}},{tag:"path",attrs:{d:"M10 22h4"}},{tag:"rect",attrs:{width:"4",height:"6",x:"2",y:"16",rx:"2"}}],"decimals-arrow-right":[{tag:"path",attrs:{d:"M10 18h10"}},{tag:"path",attrs:{d:"m17 21 3-3-3-3"}},{tag:"path",attrs:{d:"M3 11h.01"}},{tag:"rect",attrs:{width:"5",height:"8",x:"15",y:"3",rx:"2.5"}},{tag:"rect",attrs:{width:"5",height:"8",x:"6",y:"3",rx:"2.5"}}],"text-initial":[{tag:"path",attrs:{d:"M15 5h6"}},{tag:"path",attrs:{d:"M15 12h6"}},{tag:"path",attrs:{d:"M3 19h18"}},{tag:"path",attrs:{d:"m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12"}},{tag:"path",attrs:{d:"M3.92 10h6.16"}}],"text-align-justify":[{tag:"path",attrs:{d:"M3 5h18"}},{tag:"path",attrs:{d:"M3 12h18"}},{tag:"path",attrs:{d:"M3 19h18"}}],paperclip:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551","link-2":[{tag:"path",attrs:{d:"M9 17H7A5 5 0 0 1 7 7h2"}},{tag:"path",attrs:{d:"M15 7h2a5 5 0 1 1 0 10h-2"}},{tag:"path",attrs:{d:"M8 12h8"}}],"circle-dot":[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"1"}}],"square-check":[{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"3",rx:"2"}},{tag:"path",attrs:{d:"m9 12 2 2 4-4"}}],locate:[{tag:"path",attrs:{d:"M2 12h3"}},{tag:"path",attrs:{d:"M19 12h3"}},{tag:"path",attrs:{d:"M12 2v3"}},{tag:"path",attrs:{d:"M12 19v3"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"7"}}],"list-ordered":[{tag:"path",attrs:{d:"M11 5h10"}},{tag:"path",attrs:{d:"M11 12h10"}},{tag:"path",attrs:{d:"M11 19h10"}},{tag:"path",attrs:{d:"M4 4h1v5"}},{tag:"path",attrs:{d:"M4 9h2"}},{tag:"path",attrs:{d:"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"}}],plus:[{tag:"path",attrs:{d:"M5 12h14"}},{tag:"path",attrs:{d:"M12 5v14"}}],component:[{tag:"path",attrs:{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}}],copy:[{tag:"rect",attrs:{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}},{tag:"path",attrs:{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}}],link:[{tag:"path",attrs:{d:"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"}},{tag:"path",attrs:{d:"M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"}}],move:[{tag:"path",attrs:{d:"M5 9 2 12l3 3"}},{tag:"path",attrs:{d:"M9 5l3-3 3 3"}},{tag:"path",attrs:{d:"M15 19l-3 3-3-3"}},{tag:"path",attrs:{d:"M19 9l3 3-3 3"}},{tag:"path",attrs:{d:"M2 12h20"}},{tag:"path",attrs:{d:"M12 2v20"}}],pencil:[{tag:"path",attrs:{d:"M12 20h9"}},{tag:"path",attrs:{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"}}],unlock:[{tag:"rect",attrs:{x:"5",y:"11",width:"14",height:"10",rx:"2"}},{tag:"path",attrs:{d:"M8 11V7a4 4 0 0 1 7.5-2"}}],star:[{tag:"path",attrs:{d:"m12 17.3-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z"}}],"star-filled":[{tag:"path",attrs:{d:"m12 17.3-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z",fill:"currentColor"}}],dot:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"5",fill:"currentColor"}}]};let Be=class extends ${constructor(){super(...arguments),this.name="",this.size=20}render(){const t=oa[this.name];if(!t)return h;const e=typeof t=="string"?Xe`<path d=${t}></path>`:t.map(s=>{const{tag:o,attrs:i}=s;return o==="circle"?Xe`<circle cx=${i.cx} cy=${i.cy} r=${i.r} fill=${i.fill??"none"}></circle>`:o==="rect"?Xe`<rect width=${i.width} height=${i.height} x=${i.x} y=${i.y} rx=${i.rx??"0"} ry=${i.ry??"0"}></rect>`:Xe`<path d=${i.d} fill=${i.fill??"none"}></path>`});return d`
      <svg
        ${yt({"--icon-size":`${this.size}px`})}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        ${e}
      </svg>
    `}};Be.styles=[_`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      svg {
        width: var(--icon-size, 20px);
        height: var(--icon-size, 20px);
      }
    `];cs([b()],Be.prototype,"name",2);cs([b({type:Number})],Be.prototype,"size",2);Be=cs([A("sfx-icon")],Be);var ia=Object.defineProperty,ra=Object.getOwnPropertyDescriptor,hi=(t,e,s,o)=>{for(var i=o>1?void 0:o?ra(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&ia(e,s,i),i};let lt=class extends ${constructor(){super(...arguments),this.size=24}render(){return d`<div
      class="spinner"
      ${yt({width:`${this.size}px`,height:`${this.size}px`})}
    ></div>`}};lt.styles=[_`
      :host {
        display: inline-flex;
      }
      .spinner {
        border: 2px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-top-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `];hi([b({type:Number})],lt.prototype,"size",2);lt=hi([A("sfx-spinner")],lt);var na=Object.defineProperty,aa=Object.getOwnPropertyDescriptor,ui=(t,e,s,o)=>{for(var i=o>1?void 0:o?aa(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&na(e,s,i),i};let dt=class extends ${constructor(){super(...arguments),this.variant="default"}render(){return d`<span class="badge"><slot></slot></span>`}};dt.styles=[_`
      :host {
        display: inline-flex;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        height: 24px;
        padding: 0 8px;
        font-size: 0.75rem;
        font-weight: 500;
        border-radius: 9999px;
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      }
      :host([variant='primary']) .badge {
        background: var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
    `];ui([b({reflect:!0})],dt.prototype,"variant",2);dt=ui([A("sfx-badge")],dt);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const la=t=>t??h;var da=Object.defineProperty,We=(t,e,s,o)=>{for(var i=void 0,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=n(e,s,i)||i);return i&&da(e,s,i),i};const Xs=6,Ee=4,ca=()=>typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover"),ws=class ws extends ${constructor(){super(...arguments),this.text="",this.placement="top",this.multiline=!1,this.floating=!1,this._open=!1,this._scrollRoots=[],this._hovered=!1,this._focused=!1,this._cancelWait=()=>clearTimeout(this._wait),this._onEnter=()=>{this._hovered=!0,this._cancelWait();const e=this._usePopover?parseFloat(getComputedStyle(this).getPropertyValue("--sfx-tooltip-delay")):0;e>0?this._wait=setTimeout(()=>this.show(),e):this.show()},this._onMouseLeave=()=>{this._hovered=!1,this._cancelWait(),this._focused||this.hide()},this._onFocusOut=e=>{e.relatedTarget instanceof Node&&this.contains(e.relatedTarget)||(this._focused=!1,this._hovered||this.hide())},this._onScroll=()=>this.hide(),this._onFocusIn=e=>{const s=e.target;let o=!0;try{o=!!(s!=null&&s.matches(":focus-visible"))}catch{}o&&(this._focused=!0,this.show())},this._onKeyDown=e=>{e.key!=="Escape"||!this._open||(e.preventDefault(),e.stopPropagation(),this.hide())}}get _usePopover(){return this.floating&&ca()}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this._onEnter),this.addEventListener("mouseleave",this._onMouseLeave),this.addEventListener("focusin",this._onFocusIn),this.addEventListener("focusout",this._onFocusOut),this.addEventListener("keydown",this._onKeyDown),this.addEventListener("pointerdown",this._cancelWait)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this._onEnter),this.removeEventListener("mouseleave",this._onMouseLeave),this.removeEventListener("focusin",this._onFocusIn),this.removeEventListener("focusout",this._onFocusOut),this.removeEventListener("keydown",this._onKeyDown),this.removeEventListener("pointerdown",this._cancelWait),this._cancelWait(),this.hide()}show(){const e=this._tip;!this._usePopover||!e||!this.text||(this._open||(e.showPopover(),this._open=!0,this._listenForScroll(!0)),this._position(e))}hide(){var e;if(this._open){this._open=!1,this._listenForScroll(!1);try{(e=this._tip)==null||e.hidePopover()}catch{}}}get open(){return this._open}updated(e){super.updated(e),!(!e.has("text")||!this._open)&&(this.text?this._tip&&this._position(this._tip):this.hide())}_listenForScroll(e){e&&(this._scrollRoots=this._enclosingRoots());const s={capture:!0,passive:!0},o=[...this._scrollRoots.map(i=>[i,"scroll"]),[window,"scroll"],[window,"wheel"],[window,"touchmove"]];for(const[i,r]of o)e?i.addEventListener(r,this._onScroll,s):i.removeEventListener(r,this._onScroll,s);e||(this._scrollRoots=[])}_enclosingRoots(){const e=[];let s=this.getRootNode();for(;s instanceof ShadowRoot;)e.push(s),s=s.host.getRootNode();return s instanceof Document&&e.push(s),e}_position(e){const s=this.getBoundingClientRect(),o=e.getBoundingClientRect(),i=window.innerWidth||document.documentElement.clientWidth,r=window.innerHeight||document.documentElement.clientHeight,n=s.top-Xs-o.height,l=s.bottom+Xs,a=n>=Ee,c=l+o.height<=r-Ee,u=this.placement==="bottom"?c||!a?l:n:a||!c?n:l,p=s.left+s.width/2-o.width/2,f=Math.max(Ee,Math.min(p,i-o.width-Ee));e.style.top=`${Math.max(Ee,u)}px`,e.style.left=`${f}px`}render(){const e=this._usePopover,s=["tip",this.placement==="bottom"?"bottom":"",e?"popover":""].filter(Boolean).join(" ");return d`
      <slot></slot>
      <div class=${s} role="tooltip" popover=${la(e?"manual":void 0)}>
        ${this.text}
      </div>
    `}};ws.styles=[_`
      :host {
        position: relative;
        display: inline-flex;
      }
      .tip {
        display: none;
        position: absolute;
        bottom: calc(100% + 6px);
        left: 50%;
        transform: translateX(-50%);
        white-space: nowrap;
        /* Theming hooks — defaults are the original dark tip. Set them on the host (or an
           ancestor) to restyle, e.g. dam-metadata's light field-hint tooltip. */
        padding: var(--sfx-tooltip-padding, 4px 8px);
        font-size: var(--sfx-tooltip-font-size, 0.75rem);
        font-weight: 400;
        background: var(--sfx-tooltip-bg, var(--sfx-foreground, oklch(0.37 0.022 248.413)));
        color: var(--sfx-tooltip-fg, var(--sfx-background, oklch(1 0 0)));
        border-radius: var(--sfx-tooltip-radius, 4px);
        box-shadow: var(--sfx-tooltip-shadow, none);
        pointer-events: none;
        z-index: 100;
      }
      .tip.bottom {
        bottom: auto;
        top: calc(100% + 6px);
      }
      :host(:hover) .tip:not(.popover) {
        display: block;
      }
      :host([multiline]) .tip {
        white-space: normal;
        width: max-content;
        max-width: var(--sfx-tooltip-max-width, 280px);
        text-align: start;
        line-height: var(--sfx-tooltip-line-height, 1.4);
        overflow-wrap: anywhere;
      }
      /* Top-layer tip: neutralise the UA popover styles; coordinates are set from JS. */
      .tip.popover {
        position: fixed;
        inset: auto;
        margin: 0;
        border: 0;
        transform: none;
        overflow: visible;
      }
      .tip.popover:popover-open {
        display: block;
      }
    `];let te=ws;We([b()],te.prototype,"text");We([b()],te.prototype,"placement");We([b({type:Boolean,reflect:!0})],te.prototype,"multiline");We([b({type:Boolean,reflect:!0})],te.prototype,"floating");We([mt(".tip")],te.prototype,"_tip");var ha=Object.getOwnPropertyDescriptor,ua=(t,e,s,o)=>{for(var i=o>1?void 0:o?ha(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=n(i)||i);return i};let Zs=class extends te{};Zs=ua([A("sfx-tooltip")],Zs);const Dt=(t,e)=>t.replace(/\{\{(\w+)\}\}/g,(s,o)=>String(e[o]??"")),pa=(t,e,s)=>{if(typeof e=="string")return Dt(e,s??{});if(typeof e=="object"&&e!==null){const o=e,i=o.count;if(i!==void 0){const r=String((i===1?o.defaultValue_one:o.defaultValue_other)??o.defaultValue??t);return Dt(r,o)}return Dt(String(o.defaultValue??t),o)}return t};var fa=Object.defineProperty,hs=(t,e,s,o)=>{for(var i=void 0,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=n(e,s,i)||i);return i&&fa(e,s,i),i};const ys=class ys extends ${constructor(){super(...arguments),this.t=pa,this.duration=6e3,this._toasts=[],this._nextId=0}show(e,s="error"){const o=++this._nextId;this._toasts=[...this._toasts,{id:o,message:e,type:s,leaving:!1}],setTimeout(()=>this._dismiss(o),this.duration)}_dismiss(e){const s=this._toasts.findIndex(i=>i.id===e);if(s===-1)return;const o=[...this._toasts];o[s]={...o[s],leaving:!0},this._toasts=o,setTimeout(()=>{this._toasts=this._toasts.filter(i=>i.id!==e)},200)}_iconForType(e){return e==="error"?d`<svg
        class="toast-icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      >
        <circle cx="8" cy="8" r="6.5" />
        <line x1="8" y1="5" x2="8" y2="8.5" />
        <circle cx="8" cy="11" r="0.5" fill="currentColor" stroke="none" />
      </svg>`:e==="warning"?d`<svg
        class="toast-icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M8 1.5l6.5 12H1.5z" />
        <line x1="8" y1="6.5" x2="8" y2="9.5" />
        <circle cx="8" cy="11.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>`:d`<svg
      class="toast-icon"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
    >
      <circle cx="8" cy="8" r="6.5" />
      <line x1="8" y1="7" x2="8" y2="11" />
      <circle cx="8" cy="5" r="0.5" fill="currentColor" stroke="none" />
    </svg>`}render(){return this._toasts.length===0?d``:d`
      <div class="toast-stack">
        ${this._toasts.map(e=>d`
            <div class="toast toast--${e.type} ${e.leaving?"leaving":""}" role="alert">
              ${this._iconForType(e.type)}
              <span class="toast-msg">${e.message}</span>
              <button
                class="toast-close"
                @click=${()=>this._dismiss(e.id)}
                aria-label=${this.t("dismiss","Dismiss")}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                >
                  <line x1="4" y1="4" x2="12" y2="12" />
                  <line x1="12" y1="4" x2="4" y2="12" />
                </svg>
              </button>
            </div>
          `)}
      </div>
    `}};ys.styles=_`
    :host {
      display: block;
      position: absolute;
      bottom: 12px;
      right: 12px;
      z-index: 1050;
      pointer-events: none;
      font-family: var(--sfx-up-font, inherit);
    }

    .toast-stack {
      display: flex;
      flex-direction: column-reverse;
      gap: 6px;
      align-items: flex-end;
    }

    .toast {
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      gap: 8px;
      max-width: 360px;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      line-height: 1.4;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      animation: toast-in 0.25s ease forwards;
      word-break: break-word;
    }
    .toast.leaving {
      animation: toast-out 0.2s ease forwards;
    }

    .toast--error {
      background: #fef2f2;
      color: #991b1b;
      border: 1px solid #fecaca;
    }
    .toast--warning {
      background: #fffbeb;
      color: #92400e;
      border: 1px solid #fde68a;
    }
    .toast--info {
      background: #eff6ff;
      color: #1e40af;
      border: 1px solid #bfdbfe;
    }

    .toast-icon {
      flex-shrink: 0;
      width: 16px;
      height: 16px;
      margin-top: 1px;
    }

    .toast-msg {
      flex: 1;
      min-width: 0;
    }

    .toast-close {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      border: none;
      background: none;
      cursor: pointer;
      padding: 0;
      color: inherit;
      opacity: 0.5;
      transition: opacity 0.12s;
    }
    .toast-close:hover {
      opacity: 1;
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    @keyframes toast-out {
      from {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      to {
        opacity: 0;
        transform: translateY(8px) scale(0.96);
      }
    }
  `;let be=ys;hs([b({attribute:!1})],be.prototype,"t");hs([b({type:Number})],be.prototype,"duration");hs([x()],be.prototype,"_toasts");ci("sfx-toast",be);var ga=Object.defineProperty,ma=Object.getOwnPropertyDescriptor,us=(t,e,s,o)=>{for(var i=o>1?void 0:o?ma(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&ga(e,s,i),i};let je=class extends ${constructor(){super(...arguments),this.open=!1,this.align="start",this._handleOutsideClick=t=>{this.open&&!t.composedPath().includes(this)&&(this.open=!1)},this._handleKeyDown=t=>{t.key==="Escape"&&this.open&&(this.open=!1)}}render(){return d`
      <slot name="trigger" @click=${()=>this.open=!this.open}></slot>
      <div class="content ${this.align==="end"?"end":""} ${this.open?"open":""}">
        <slot></slot>
      </div>
    `}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._handleOutsideClick),document.addEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._handleOutsideClick),document.removeEventListener("keydown",this._handleKeyDown)}};je.styles=[_`
      :host {
        position: relative;
        display: inline-block;
      }
      .content {
        display: none;
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        z-index: 50;
        min-width: 200px;
        background: var(--sfx-card, oklch(1 0 0));
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        padding: 8px;
      }
      .content.end {
        left: auto;
        right: 0;
      }
      .content.open {
        display: block;
      }
    `];us([x()],je.prototype,"open",2);us([b()],je.prototype,"align",2);je=us([A("sfx-popover")],je);var va=Object.defineProperty,ba=Object.getOwnPropertyDescriptor,$t=(t,e,s,o)=>{for(var i=o>1?void 0:o?ba(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&va(e,s,i),i};let xe=class extends ${constructor(){super(...arguments),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this._hasLabel=!1,this._handleHostClick=()=>{this.dispatchEvent(new CustomEvent("sfx-toggle",{detail:{checked:!this.checked},bubbles:!0,composed:!0}))}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._handleHostClick)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this._handleHostClick)}_onSlotChange(t){const e=t.target;this._hasLabel=e.assignedNodes({flatten:!0}).length>0,this.requestUpdate()}render(){return d`
      <div class="box">
        <svg
          class="check"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M20 6 9 17l-5-5"></path>
        </svg>
        <svg
          class="dash"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14"></path>
        </svg>
      </div>
      <span class="label" ?hidden=${!this._hasLabel}
        ><slot @slotchange=${this._onSlotChange}></slot
      ></span>
    `}};xe.styles=[_`
      :host {
        display: inline-flex;
        align-items: center;
        cursor: pointer;
      }
      .box {
        width: 16px;
        height: 16px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 150ms;
        background: var(--sfx-background, oklch(1 0 0));
      }
      :host(:hover) .box {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      :host([checked]) .box {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .check {
        display: none;
        color: var(--sfx-primary-foreground, oklch(1 0 0));
      }
      :host([checked]) .check {
        display: block;
      }
      :host([indeterminate]) .box {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .dash {
        display: none;
        color: var(--sfx-primary-foreground, oklch(1 0 0));
      }
      :host([indeterminate]:not([checked])) .dash {
        display: block;
      }
      :host([indeterminate]:not([checked])) .check {
        display: none;
      }
      :host([disabled]) {
        opacity: 0.5;
        pointer-events: none;
      }
      .label {
        margin-left: var(--sfx-checkbox-gap, 8px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        display: inline-flex;
        align-items: center;
      }
      .label[hidden] {
        display: none;
      }
    `];$t([b({type:Boolean,reflect:!0})],xe.prototype,"checked",2);$t([b({type:Boolean,reflect:!0})],xe.prototype,"indeterminate",2);$t([b({type:Boolean,reflect:!0})],xe.prototype,"disabled",2);xe=$t([A("sfx-checkbox")],xe);const Ke=_`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`,xa=_`
  button:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
    outline-offset: 2px;
  }
`;var wa=Object.defineProperty,ya=Object.getOwnPropertyDescriptor,ue=(t,e,s,o)=>{for(var i=o>1?void 0:o?ya(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&wa(e,s,i),i};let q=class extends ${constructor(){super(...arguments),this.value="",this.options=[],this.disabled=!1,this.clearable=!1,this.direction="vertical",this._onKeydown=t=>{const e=this.options.filter(i=>!this.disabled&&!i.disabled);if(e.length===0)return;const s=e.findIndex(i=>i.value===this.value);let o=null;switch(t.key){case"ArrowDown":case"ArrowRight":t.preventDefault(),o=s<0?0:(s+1)%e.length;break;case"ArrowUp":case"ArrowLeft":t.preventDefault(),o=s<0?e.length-1:(s-1+e.length)%e.length;break;case" ":case"Enter":t.preventDefault(),s>=0?this._select(e[s]):e.length>0&&this._select(e[0]);return;default:return}o!==null&&this._select(e[o])}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","radiogroup"),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0"),this.addEventListener("keydown",this._onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._onKeydown)}render(){return d`
      ${this.options.map(t=>d`
          <div
            class="option"
            role="radio"
            aria-checked=${t.value===this.value}
            aria-disabled=${this.disabled||t.disabled?"true":h}
            @click=${()=>this._select(t)}
          >
            <div class="radio"><div class="dot"></div></div>
            ${t.icon?d`<sfx-icon name=${t.icon} .size=${16}></sfx-icon>`:h}
            <span class="label">${t.label}</span>
          </div>
        `)}
    `}_select(t){if(this.disabled||t.disabled)return;const e=this.clearable&&t.value===this.value?"":t.value;this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:e},bubbles:!0,composed:!0}))}};q.styles=[Ke,_`
      :host {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      :host([direction='horizontal']) {
        flex-direction: row;
        gap: 16px;
      }
      :host([columns='2']) {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .option {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        padding: 2px 0;
      }
      .option[aria-disabled='true'] {
        opacity: 0.5;
        cursor: default;
        pointer-events: none;
      }
      .radio {
        width: var(--sfx-radio-size, 18px);
        height: var(--sfx-radio-size, 18px);
        min-width: var(--sfx-radio-size, 18px);
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: border-color 150ms;
        background: var(--sfx-background, oklch(1 0 0));
      }
      .radio .dot {
        width: var(--sfx-radio-dot-size, 10px);
        height: var(--sfx-radio-dot-size, 10px);
        border-radius: 50%;
        background: transparent;
        transition: background 150ms;
      }
      .option:hover .radio {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      .option[aria-checked='true'] .radio {
        border-color: var(
          --sfx-radio-checked-border,
          var(--sfx-primary, oklch(0.578 0.198 268.129))
        );
      }
      .option[aria-checked='true'] .radio .dot {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .label {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        user-select: none;
      }
    `];ue([b()],q.prototype,"value",2);ue([b({type:Array})],q.prototype,"options",2);ue([b({type:Boolean})],q.prototype,"disabled",2);ue([b({type:Boolean})],q.prototype,"clearable",2);ue([b({reflect:!0})],q.prototype,"direction",2);ue([b({reflect:!0})],q.prototype,"columns",2);q=ue([A("sfx-radio-group")],q);var $a=Object.defineProperty,ka=Object.getOwnPropertyDescriptor,P=(t,e,s,o)=>{for(var i=o>1?void 0:o?ka(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&$a(e,s,i),i};let E=class extends ${constructor(){super(...arguments),this.value="",this.label="",this.icon="",this.variant="default",this.clearable=!1,this.options=[],this._open=!1,this._focusedIndex=-1,this._menuPosition="below",this._menuAlign="align-left",this._menuTop=0,this._menuBottom=0,this._menuLeft=0,this._menuRight=0,this._menuWidth=0,this._handleOutsideClick=t=>{t.composedPath().includes(this)||(this._open=!1,document.removeEventListener("click",this._handleOutsideClick))}}close(){this._open=!1}render(){const t=this.options.find(o=>o.value===this.value),e=this.icon||(t==null?void 0:t.icon),s="sfx-dropdown-menu";return d`
      <button
        class="trigger"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded=${this._open}
        aria-controls=${s}
        @click=${this._toggle}
        @keydown=${this._handleTriggerKeydown}
      >
        ${e?d`<sfx-icon name=${e} .size=${16}></sfx-icon>`:h}
        ${this.label?d`<span class="label">${this.label}${t?": ":""}</span>`:h}${t?t.label:""}
        ${this.clearable&&t?d`<span class="clear-trigger" @click=${this._clear}
              ><sfx-icon name="close" .size=${12}></sfx-icon
            ></span>`:d`<sfx-icon name="chevron-down" .size=${14}></sfx-icon>`}
      </button>
      ${this._open?d`
            <div
              id=${s}
              class="menu ${this._menuPosition} ${this._menuAlign}"
              ${yt({[this._menuPosition==="below"?"top":"bottom"]:`${this._menuPosition==="below"?this._menuTop:this._menuBottom}px`,[this._menuAlign==="align-left"?"left":"right"]:`${this._menuAlign==="align-left"?this._menuLeft:this._menuRight}px`,...this._menuWidth?{"min-width":`${this._menuWidth}px`}:{}})}
              role="listbox"
              @keydown=${this._handleMenuKeydown}
            >
              ${this.options.map((o,i)=>d`
                  <button
                    class="option ${i===this._focusedIndex?"focused":""}"
                    role="option"
                    aria-selected=${o.value===this.value}
                    @click=${()=>this._select(o.value)}
                    @mouseenter=${()=>{this._focusedIndex=i}}
                  >
                    <span class="option-label">
                      ${o.icon?d`<sfx-icon name=${o.icon} .size=${16}></sfx-icon>`:h}
                      ${o.label}
                    </span>
                    ${o.value===this.value?d`<sfx-icon name="check" .size=${14}></sfx-icon>`:h}
                  </button>
                `)}
            </div>
          `:h}
    `}_toggle(){this._open=!this._open,this._open?(this._focusedIndex=this.options.findIndex(t=>t.value===this.value),this._updateMenuPosition(),this.dispatchEvent(new CustomEvent("dropdown-open",{bubbles:!0,composed:!0})),document.addEventListener("click",this._handleOutsideClick),this.updateComplete.then(()=>this._focusCurrentOption())):document.removeEventListener("click",this._handleOutsideClick)}_clear(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:""},bubbles:!0,composed:!0}))}_select(t){this._open=!1,document.removeEventListener("click",this._handleOutsideClick),this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:t},bubbles:!0,composed:!0}))}_updateMenuPosition(){const t=this.getBoundingClientRect();this._menuWidth=t.width;const e=window.innerHeight-t.bottom,s=t.top,o=Math.min(this.options.length*36+8,300);this._menuPosition=e<o&&s>e?"above":"below",this._menuPosition==="below"?this._menuTop=t.bottom+4:this._menuBottom=window.innerHeight-t.top+4;const i=window.innerWidth-t.left;this._menuAlign=i<200?"align-right":"align-left",this._menuAlign==="align-left"?this._menuLeft=t.left:this._menuRight=window.innerWidth-t.right}_handleTriggerKeydown(t){t.key==="ArrowDown"||t.key==="ArrowUp"||t.key==="Enter"||t.key===" "?(t.preventDefault(),this._open||(this._open=!0,this._focusedIndex=t.key==="ArrowUp"?this.options.length-1:Math.max(0,this.options.findIndex(e=>e.value===this.value)),this._updateMenuPosition(),this.dispatchEvent(new CustomEvent("dropdown-open",{bubbles:!0,composed:!0})),document.addEventListener("click",this._handleOutsideClick),this.updateComplete.then(()=>this._focusCurrentOption()))):t.key==="Escape"&&this._open&&(t.preventDefault(),t.stopPropagation(),this._open=!1,document.removeEventListener("click",this._handleOutsideClick))}_handleMenuKeydown(t){var e,s,o,i;switch(t.key){case"ArrowDown":t.preventDefault(),this._focusedIndex=(this._focusedIndex+1)%this.options.length,this._focusCurrentOption();break;case"ArrowUp":t.preventDefault(),this._focusedIndex=(this._focusedIndex-1+this.options.length)%this.options.length,this._focusCurrentOption();break;case"Enter":case" ":t.preventDefault(),this._focusedIndex>=0&&this._focusedIndex<this.options.length&&(this._select(this.options[this._focusedIndex].value),(s=(e=this.shadowRoot)==null?void 0:e.querySelector(".trigger"))==null||s.focus());break;case"Escape":t.preventDefault(),t.stopPropagation(),this._open=!1,document.removeEventListener("click",this._handleOutsideClick),(i=(o=this.shadowRoot)==null?void 0:o.querySelector(".trigger"))==null||i.focus();break;case"Tab":this._open=!1,document.removeEventListener("click",this._handleOutsideClick);break;case"Home":t.preventDefault(),this._focusedIndex=0,this._focusCurrentOption();break;case"End":t.preventDefault(),this._focusedIndex=this.options.length-1,this._focusCurrentOption();break}}_focusCurrentOption(){var e;const t=(e=this.shadowRoot)==null?void 0:e.querySelectorAll(".option");t&&this._focusedIndex>=0&&this._focusedIndex<t.length&&t[this._focusedIndex].focus()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._handleOutsideClick)}};E.styles=[Ke,_`
      :host {
        position: relative;
        display: inline-block;
      }
      .trigger {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        height: var(--sfx-dropdown-height, 36px);
        padding: 0 var(--sfx-dropdown-padding, 12px);
        box-sizing: border-box;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        background: var(--sfx-background, oklch(1 0 0));
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        font-size: var(--sfx-dropdown-font-size, var(--sfx-font-size-sm, 0.875rem));
        font-weight: var(--sfx-dropdown-font-weight, 400);
        cursor: pointer;
        white-space: nowrap;
      }
      .trigger:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      :host([variant='borderless']) .trigger {
        border-color: transparent;
        background: none;
      }
      :host([variant='borderless']) .trigger:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .menu {
        position: fixed;
        z-index: 50;
        min-width: 160px;
        background: var(--sfx-card, oklch(1 0 0));
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        padding: 4px;
      }
      .menu.below {
        bottom: auto;
      }
      .menu.above {
        top: auto;
      }
      .menu.align-left {
        right: auto;
      }
      .menu.align-right {
        left: auto;
      }
      .option {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 6px 12px;
        justify-content: space-between;
        border: none;
        background: none;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        text-align: left;
        cursor: pointer;
        border-radius: 4px;
      }
      .option:hover,
      .option.focused {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .option-label {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .option[aria-selected='true'] {
        background: var(--sfx-selection-bg, oklch(0.578 0.198 268.129 / 0.08));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .option[aria-selected='true'] > sfx-icon {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .trigger .label {
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
      }
      .clear-trigger {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        margin: 0 -4px 0 auto;
        border: none;
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .clear-trigger:hover {
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      }
      .clear-trigger sfx-icon {
        color: inherit;
      }
      .trigger sfx-icon {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        margin-left: auto;
      }
      .option sfx-icon {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .option[aria-selected='true'] sfx-icon {
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
    `];P([b()],E.prototype,"value",2);P([b()],E.prototype,"label",2);P([b()],E.prototype,"icon",2);P([b({reflect:!0})],E.prototype,"variant",2);P([b({type:Boolean})],E.prototype,"clearable",2);P([b({type:Array})],E.prototype,"options",2);P([x()],E.prototype,"_open",2);P([x()],E.prototype,"_focusedIndex",2);P([x()],E.prototype,"_menuPosition",2);P([x()],E.prototype,"_menuAlign",2);P([x()],E.prototype,"_menuTop",2);P([x()],E.prototype,"_menuBottom",2);P([x()],E.prototype,"_menuLeft",2);P([x()],E.prototype,"_menuRight",2);P([x()],E.prototype,"_menuWidth",2);E=P([A("sfx-dropdown")],E);var _a=Object.defineProperty,Ca=Object.getOwnPropertyDescriptor,kt=(t,e,s,o)=>{for(var i=o>1?void 0:o?Ca(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&_a(e,s,i),i};let we=class extends ${constructor(){super(...arguments),this.names=[],this.cut=!1}connectedCallback(){super.connectedCallback(),!(typeof ResizeObserver>"u")&&(this.observer=new ResizeObserver(()=>this.fit()),this.observer.observe(this))}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this.observer)==null||t.disconnect()}updated(t){t.has("names")&&this.fit()}fit(){const{line:t}=this;if(!t)return;const[e,...s]=Array.from(t.children),o=()=>t.scrollWidth>t.clientWidth;e.hidden=!0;for(const i of s)i.hidden=!1;this.cut=o();for(const i of s.slice(0,-1)){if(!o())break;e.hidden=!1,i.hidden=!0}}render(){const t=this.names.join(" / "),e=this.names.length-1;return d`<sfx-tooltip text=${this.cut?t:""} floating multiline
      ><span class="full">${t}</span
      ><span class="line" aria-hidden="true"
        ><span hidden>… / </span>${this.names.map((s,o)=>d`<span>${s}${o<e?" / ":""}</span>`)}</span
      ></sfx-tooltip
    >`}};we.styles=_`
    :host {
      display: block;
      min-width: 0;
    }
    sfx-tooltip {
      display: flex;
    }
    .line {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: pre;
    }
    [hidden] {
      display: none;
    }
    .full {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      user-select: none;
    }
  `;kt([b({attribute:!1})],we.prototype,"names",2);kt([x()],we.prototype,"cut",2);kt([mt(".line")],we.prototype,"line",2);we=kt([A("sfx-path-text")],we);var Sa=Object.defineProperty,Ea=Object.getOwnPropertyDescriptor,Ye=(t,e,s,o)=>{for(var i=o>1?void 0:o?Ea(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&Sa(e,s,i),i};let ce=class extends ${constructor(){super(...arguments),this.heading="File info",this.rows=[],this.collapsible=!1,this.open=!0}toggle(){this.collapsible&&(this.open=!this.open)}renderHead(){const t=d`<span>${this.heading}</span><span class="spacer"></span>`;return this.collapsible?d`<button
      class="head"
      type="button"
      aria-expanded=${this.open?"true":"false"}
      @click=${()=>this.toggle()}
    >
      ${t}
      <svg class="chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="m6 9 6 6 6-6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>`:d`<div class="head">${t}</div>`}render(){return d`
      ${this.renderHead()}
      ${this.open?d`<dl>
            ${this.rows.map(t=>d`<dt>${t.label}</dt>
                  <dd title=${t.title??h}>
                    <sfx-path-text .names=${[t.value].flat()}></sfx-path-text>
                  </dd>`)}
          </dl>`:h}
    `}};ce.styles=_`
    :host {
      display: block;
      font-family: var(--sfx-font-family, system-ui, -apple-system, sans-serif);
      font-size: 0.8125rem;
      line-height: 1.5;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      margin: 0;
      padding: 12px var(--sfx-asset-info-inset, 0px);
      background: none;
      border: none;
      font: inherit;
      font-weight: 600;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      text-align: left;
    }
    button.head {
      cursor: pointer;
    }
    button.head:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    }
    .head .spacer {
      flex: 1;
    }
    .chevron {
      width: 14px;
      height: 14px;
      flex: 0 0 auto;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      transition: transform 200ms;
    }
    :host([open]) .chevron {
      transform: rotate(180deg);
    }
    dl {
      display: grid;
      grid-template-columns: 100px minmax(0, 1fr);
      gap: 12px;
      margin: 0;
      padding: 6px var(--sfx-asset-info-inset, 0px) 18px;
    }
    dt {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
    dd {
      margin: 0;
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      overflow-wrap: anywhere;
    }
    @media (prefers-reduced-motion: reduce) {
      .chevron {
        transition: none;
      }
    }
  `;Ye([b()],ce.prototype,"heading",2);Ye([b({attribute:!1})],ce.prototype,"rows",2);Ye([b({type:Boolean})],ce.prototype,"collapsible",2);Ye([b({type:Boolean,reflect:!0})],ce.prototype,"open",2);ce=Ye([A("sfx-asset-info")],ce);var Aa=Object.defineProperty,Ma=Object.getOwnPropertyDescriptor,ps=(t,e,s,o)=>{for(var i=o>1?void 0:o?Ma(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&Aa(e,s,i),i};let qe=class extends ${constructor(){super(...arguments),this.items=[],this.rootLabel="Root"}_navigate(t){this.dispatchEvent(new CustomEvent("breadcrumb-navigate",{detail:{uuid:t},bubbles:!0,composed:!0}))}render(){return this.items.length===0?d``:d`
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <button @click=${()=>this._navigate("")}>${this.rootLabel}</button>
        ${this.items.map((t,e)=>d`
            <sfx-icon name="chevron-right" .size=${14}></sfx-icon>
            ${e<this.items.length-1?d`<button @click=${()=>this._navigate(t.uuid)}>${t.name}</button>`:d`<span class="current">${t.name}</span>`}
          `)}
      </nav>
    `}};qe.styles=_`
    :host {
      display: block;
      padding: 4px 20px 12px;
    }
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: var(--sfx-font-size-sm, 0.875rem);
    }
    button {
      border: none;
      background: none;
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      cursor: pointer;
      padding: 4px 6px;
      border-radius: 4px;
      font-family: var(--sfx-font-family, system-ui, sans-serif);
      font-size: var(--sfx-font-size-sm, 0.875rem);
    }
    button:first-child {
      margin-left: -6px;
    }
    button:hover {
      background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
    }
    .current {
      color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
      font-weight: 500;
      padding: 4px 6px;
    }
    sfx-icon {
      color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
    }
  `;ps([b({type:Array})],qe.prototype,"items",2);ps([b()],qe.prototype,"rootLabel",2);qe=ps([A("sfx-breadcrumb")],qe);const pi=_`
  @media (hover: none) and (pointer: coarse) {
    input,
    textarea,
    select {
      font-size: 16px !important;
    }
  }
`;var Pa=Object.defineProperty,Ta=Object.getOwnPropertyDescriptor,T=(t,e,s,o)=>{for(var i=o>1?void 0:o?Ta(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&Pa(e,s,i),i};let y=class extends ${constructor(){super(...arguments),this.kind="confirm",this.heading="",this.message="",this.value="",this.placeholder="",this.confirmLabel="Confirm",this.cancelLabel="Cancel",this.danger=!1,this.loading=!1,this.confirmDisabled=!1,this.closable=!1,this.centered=!1,this.divided=!1,this.error=null,this._handleDocKeyDown=t=>{t.key==="Escape"&&y._stack[y._stack.length-1]===this&&(t.preventDefault(),this._cancel())}}connectedCallback(){super.connectedCallback(),y._stack.push(this),document.addEventListener("keydown",this._handleDocKeyDown),requestAnimationFrame(()=>{var t,e;(t=this._input)==null||t.focus(),(e=this._input)==null||e.select()})}disconnectedCallback(){document.removeEventListener("keydown",this._handleDocKeyDown),y._stack=y._stack.filter(t=>t!==this),super.disconnectedCallback()}get inputValue(){var t;return(((t=this._input)==null?void 0:t.value)??this.value).trim()}_onInput(t){this.dispatchEvent(new CustomEvent("sfx-dialog-input",{detail:{value:t.target.value},bubbles:!0,composed:!0}))}_confirm(){this.loading||this.confirmDisabled||this.dispatchEvent(new CustomEvent("sfx-dialog-confirm",{detail:{value:this.kind==="prompt"?this.inputValue:""},bubbles:!0,composed:!0}))}_cancel(){this.dispatchEvent(new CustomEvent("sfx-dialog-cancel",{bubbles:!0,composed:!0}))}_onBackdrop(t){t.target===t.currentTarget&&this._cancel()}_onInputKeyDown(t){t.key==="Enter"&&(t.preventDefault(),this._confirm())}render(){return d`
      <div class="backdrop" @click=${this._onBackdrop}>
        <div class="dialog" role="dialog" aria-modal="true" aria-label=${this.heading}>
          <slot name="icon"></slot>
          ${this.heading?d`<div class="title">${this.heading}</div>`:h}
          ${this.message&&this.kind==="confirm"?d`<div class="message">${this.message}</div>`:h}
          <slot></slot>
          ${this.kind==="prompt"?d`<input
                type="text"
                placeholder=${this.placeholder}
                .value=${this.value}
                ?disabled=${this.loading}
                @input=${this._onInput}
                @keydown=${this._onInputKeyDown}
                aria-label=${this.heading||this.placeholder}
                aria-invalid=${this.error?"true":"false"}
              />`:h}
          ${this.error?d`<div class="error" role="alert">${this.error}</div>`:h}
          <slot name="footer">
            <div class="actions">
              <button class="btn" @click=${this._cancel}>${this.cancelLabel}</button>
              <button
                class="btn ${this.danger?"btn-danger":"btn-primary"}"
                @click=${this._confirm}
                ?disabled=${this.loading||this.confirmDisabled}
              >
                ${this.loading?d`<span class="loading-content"
                      ><sfx-spinner .size=${14}></sfx-spinner> ${this.confirmLabel}</span
                    >`:this.confirmLabel}
              </button>
            </div>
          </slot>
          ${this.closable?d`<button class="close" aria-label="Close" @click=${this._cancel}>
                <sfx-icon name="close" .size=${20}></sfx-icon>
              </button>`:h}
        </div>
      </div>
    `}};y.styles=[Ke,pi,_`
      :host {
        display: block;
      }
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: var(--sfx-dialog-z-index, 100);
        background: oklch(0 0 0 / 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: sfx-dlg-backdrop-in 150ms ease-out;
      }
      .dialog {
        position: relative;
        background: var(--sfx-background, oklch(1 0 0));
        border-radius: var(--sfx-radius-lg, 12px);
        padding: 24px 28px 20px;
        max-width: var(--sfx-dialog-max-width, 440px);
        width: 90%;
        box-shadow: 0 16px 48px oklch(0 0 0 / 0.16);
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        animation: sfx-dlg-dialog-in 180ms ease-out;
      }
      @keyframes sfx-dlg-backdrop-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes sfx-dlg-dialog-in {
        from {
          opacity: 0;
          transform: scale(0.96);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .backdrop,
        .dialog {
          animation: none;
        }
      }
      .title {
        font-size: var(--sfx-dialog-title-size, 1rem);
        font-weight: var(--sfx-dialog-title-weight, 600);
        line-height: var(--sfx-dialog-title-line-height, inherit);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        margin-bottom: var(--sfx-dialog-title-gap, 6px);
      }
      :host([closable]:not([centered])) .title {
        padding-right: 32px;
      }
      /* Centred: optional icon on top, then heading and message; the buttons share the row. */
      :host([centered]) .dialog {
        max-height: calc(100dvh - 32px);
        overflow-y: auto;
      }
      :host([centered]) .title,
      :host([centered]) .message {
        text-align: center;
      }
      :host([centered]) .btn {
        flex: 1;
      }
      /* Divided: the title sits in its own bar, above a line across the window. */
      :host([divided]) .dialog {
        padding: 0 24px 24px;
        max-height: calc(100dvh - 32px);
        overflow-y: auto;
      }
      :host([divided]) .title {
        margin: 0 -24px 24px;
        padding: 18px 56px 17px 24px;
        border-bottom: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
      }
      :host([divided]) .close {
        top: 16px;
        right: 12px;
      }
      ::slotted([slot='icon']) {
        margin: 8px auto 12px;
      }
      /* The icon's right edge lines up with the content, its centre with the title. */
      .close {
        position: absolute;
        top: 22px;
        right: 22px;
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: none;
        border-radius: var(--sfx-radius-sm, 6px);
        background: none;
        color: var(
          --sfx-dialog-close-color,
          var(--sfx-muted-foreground, oklch(0.685 0.033 249.82))
        );
        cursor: pointer;
        transition: background 100ms;
      }
      .close:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .close:focus-visible {
        outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
      }
      .message {
        font-size: var(--sfx-font-size-sm, 0.875rem);
        color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
        margin-bottom: 16px;
        line-height: 1.5;
      }
      ::slotted(:not([slot])) {
        margin-bottom: 16px;
      }
      input {
        width: 100%;
        box-sizing: border-box;
        height: 36px;
        padding: 0 12px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        background: var(--sfx-background, oklch(1 0 0));
        outline: none;
      }
      input:hover {
        border-color: var(--sfx-secondary-foreground-50, oklch(53.03% 0.039 249.89 / 0.5));
      }
      input:focus {
        border-color: var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
        box-shadow: 0 0 0 2px var(--sfx-primary-10, oklch(0.578 0.198 268.129 / 0.1));
      }
      .error {
        font-size: 0.8125rem;
        color: var(--sfx-destructive, oklch(0.577 0.245 27.325));
        margin: 6px 0 0;
        line-height: 1.25rem;
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        margin-top: 16px;
      }
      .btn {
        min-height: var(--sfx-dialog-button-height, auto);
        padding: 8px 20px;
        border-radius: var(--sfx-radius-sm, 6px);
        font-size: var(--sfx-dialog-button-font-size, var(--sfx-font-size-sm, 0.875rem));
        font-weight: 500;
        cursor: pointer;
        transition: background 100ms;
        font-family: var(--sfx-font-family, system-ui, sans-serif);
        border: 1px solid
          var(--sfx-dialog-button-border, var(--sfx-border, oklch(92.86% 0.009 247.92)));
        background: var(--sfx-background, oklch(1 0 0));
        color: var(--sfx-dialog-button-color, var(--sfx-foreground, oklch(0.37 0.022 248.413)));
      }
      .btn:not(.btn-primary):not(.btn-danger):hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .btn-primary {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary-foreground, oklch(1 0 0));
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .btn-danger {
        background: var(--sfx-destructive, oklch(0.577 0.245 27.325));
        color: var(--sfx-destructive-foreground, oklch(1 0 0));
        border-color: var(--sfx-destructive, oklch(0.577 0.245 27.325));
      }
      .btn-primary:hover,
      .btn-danger:hover {
        opacity: 0.9;
      }
      .btn:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .loading-content {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    `];y._stack=[];T([b()],y.prototype,"kind",2);T([b()],y.prototype,"heading",2);T([b()],y.prototype,"message",2);T([b()],y.prototype,"value",2);T([b()],y.prototype,"placeholder",2);T([b()],y.prototype,"confirmLabel",2);T([b()],y.prototype,"cancelLabel",2);T([b({type:Boolean})],y.prototype,"danger",2);T([b({type:Boolean})],y.prototype,"loading",2);T([b({type:Boolean})],y.prototype,"confirmDisabled",2);T([b({type:Boolean,reflect:!0})],y.prototype,"closable",2);T([b({type:Boolean,reflect:!0})],y.prototype,"centered",2);T([b({type:Boolean,reflect:!0})],y.prototype,"divided",2);T([b()],y.prototype,"error",2);T([mt("input")],y.prototype,"_input",2);y=T([A("sfx-dialog")],y);var za=Object.defineProperty,La=Object.getOwnPropertyDescriptor,pe=(t,e,s,o)=>{for(var i=o>1?void 0:o?La(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&za(e,s,i),i};function Ae(t){const e=new Date(t);return e.setHours(0,0,0,0),e}function Qs(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()}let V=class extends ${constructor(){super(...arguments),this.value=null,this.minDate=null,this.maxDate=null,this.locale="",this._viewYear=0,this._viewMonth=0,this._viewInitialized=!1}willUpdate(){if(!this._viewInitialized){this._viewInitialized=!0;const t=this.value??new Date;this._viewYear=t.getFullYear(),this._viewMonth=t.getMonth()}}get _locale(){return this.locale||document.documentElement.lang||"en"}get _monthOptions(){const t=new Intl.DateTimeFormat(this._locale,{month:"long"});return Array.from({length:12},(e,s)=>({value:String(s),label:t.format(new Date(2e3,s,1))}))}get _yearOptions(){var s,o;const t=((s=this.minDate)==null?void 0:s.getFullYear())??this._viewYear-10,e=((o=this.maxDate)==null?void 0:o.getFullYear())??this._viewYear+10;return Array.from({length:e-t+1},(i,r)=>{const n=t+r;return{value:String(n),label:String(n)}})}get _weekdayLabels(){const t=new Intl.DateTimeFormat(this._locale,{weekday:"short"});return Array.from({length:7},(e,s)=>{const o=t.format(new Date(2e3,0,3+s)).slice(0,2);return o.charAt(0).toUpperCase()+o.slice(1)})}get _days(){const e=(new Date(this._viewYear,this._viewMonth,1).getDay()+6)%7,s=new Date(this._viewYear,this._viewMonth,1-e);return Array.from({length:42},(o,i)=>{const r=new Date(s.getFullYear(),s.getMonth(),s.getDate()+i);return{date:r,outside:r.getMonth()!==this._viewMonth}})}_isDisabled(t){return!!(this.minDate&&Ae(t)<Ae(this.minDate)||this.maxDate&&Ae(t)>Ae(this.maxDate))}_prevMonth(){this._viewMonth===0?(this._viewMonth=11,this._viewYear-=1):this._viewMonth-=1}_nextMonth(){this._viewMonth===11?(this._viewMonth=0,this._viewYear+=1):this._viewMonth+=1}_selectDay(t){this._isDisabled(t)||this.dispatchEvent(new CustomEvent("sfx-select",{detail:{date:t},bubbles:!0,composed:!0}))}render(){const t=Ae(new Date);return d`
      <div class="header">
        <button class="nav-btn" aria-label="Previous month" @click=${()=>this._prevMonth()}>
          <sfx-icon name="chevron-left" .size=${16}></sfx-icon>
        </button>
        <sfx-dropdown
          class="month-select"
          variant="borderless"
          .options=${this._monthOptions}
          .value=${String(this._viewMonth)}
          @sfx-change=${e=>{this._viewMonth=Number(e.detail.value)}}
        ></sfx-dropdown>
        <sfx-dropdown
          class="year-select"
          variant="borderless"
          .options=${this._yearOptions}
          .value=${String(this._viewYear)}
          @sfx-change=${e=>{this._viewYear=Number(e.detail.value)}}
        ></sfx-dropdown>
        <button class="nav-btn" aria-label="Next month" @click=${()=>this._nextMonth()}>
          <sfx-icon name="chevron-right" .size=${16}></sfx-icon>
        </button>
      </div>
      <div class="weekdays">
        ${this._weekdayLabels.map(e=>d`<span class="weekday">${e}</span>`)}
      </div>
      <div class="days">
        ${this._days.map(({date:e,outside:s})=>{const o=this._isDisabled(e),i=Qs(e,t),r=this.value?Qs(e,this.value):!1,n=["day",s&&"outside",i&&"today",r&&"selected"].filter(Boolean).join(" ");return d`
            <button class=${n} ?disabled=${o} @click=${()=>this._selectDay(e)}>
              ${e.getDate()}
            </button>
          `})}
      </div>
    `}};V.styles=[Ke,xa,_`
      :host {
        display: block;
        width: 264px;
        font-family: inherit;
      }
      .header {
        display: flex;
        align-items: center;
        gap: 2px;
        margin-bottom: 8px;
      }
      .nav-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        flex-shrink: 0;
        border: none;
        border-radius: var(--sfx-radius-sm, 6px);
        background: none;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        cursor: pointer;
      }
      .nav-btn:hover {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .month-select,
      .year-select {
        flex: 1;
        min-width: 0;
      }
      .weekdays {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        margin-bottom: 4px;
      }
      .weekday {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 28px;
        font-size: 0.75rem;
        font-weight: 500;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 2px;
      }
      .day {
        display: flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 1;
        border: none;
        border-radius: 9999px;
        background: none;
        font-size: var(--sfx-font-size-sm, 0.875rem);
        font-family: inherit;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        cursor: pointer;
      }
      .day:hover:not(:disabled) {
        background: var(--sfx-muted, oklch(0.974 0.006 239.819));
      }
      .day.outside {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .day.today {
        background: var(--sfx-selection-bg, oklch(0.578 0.198 268.129 / 0.08));
        color: var(--sfx-primary, oklch(0.578 0.198 268.129));
        font-weight: 500;
      }
      .day.selected,
      .day.selected.today {
        background: var(--sfx-primary, oklch(0.578 0.198 268.129));
        color: var(--sfx-primary-foreground, oklch(1 0 0));
        font-weight: 500;
      }
      .day:disabled {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        opacity: 0.4;
        cursor: default;
      }
    `];pe([b({attribute:!1})],V.prototype,"value",2);pe([b({attribute:!1})],V.prototype,"minDate",2);pe([b({attribute:!1})],V.prototype,"maxDate",2);pe([b()],V.prototype,"locale",2);pe([x()],V.prototype,"_viewYear",2);pe([x()],V.prototype,"_viewMonth",2);V=pe([A("sfx-calendar")],V);var Da=Object.defineProperty,Oa=Object.getOwnPropertyDescriptor,z=(t,e,s,o)=>{for(var i=o>1?void 0:o?Oa(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&Da(e,s,i),i};function Me(t){if(!t)return null;const[e,s,o]=t.split("-").map(Number);return!e||!s||!o?null:new Date(e,s-1,o)}function Js(t){const e=t.getFullYear(),s=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${e}-${s}-${o}`}function Fa(t){return new Intl.DateTimeFormat(t,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(2e3,0,1)).map(e=>e.type).filter(e=>e==="month"||e==="day"||e==="year")}function eo(t){return new Intl.DateTimeFormat(t,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(2e3,0,1)).map(e=>{switch(e.type){case"month":return"MM";case"day":return"DD";case"year":return"YYYY";default:return e.value}}).join("")}function Ra(t,e){const s=t.split(/[^0-9]+/).filter(Boolean);if(s.length!==3)return null;const o=Fa(e),i={};for(const[c,u]of o.entries()){const p=s[c];if(u==="year"?p.length!==4:p.length>2)return null;i[u]=Number(p)}const{month:r,day:n,year:l}=i;if(!r||!n||!l||r<1||r>12||n<1||n>31)return null;const a=new Date(l,r-1,n);return a.getFullYear()!==l||a.getMonth()!==r-1||a.getDate()!==n?null:a}let M=class extends ${constructor(){super(...arguments),this.value="",this.min="",this.max="",this.placeholder="",this.disabled=!1,this.locale="",this._draft="",this._error="",this._open=!1,this._popoverTop=0,this._popoverBottom=0,this._popoverLeft=0,this._popoverPosition="below",this._openCalendar=()=>{this.disabled||this._open||(this._open=!0,this._updatePopoverPosition(),document.addEventListener("click",this._handleOutsideClick),document.addEventListener("keydown",this._handleKeyDown))},this._toggleCalendar=()=>{this.disabled||(this._open?(this._open=!1,this._cleanupListeners()):this._openCalendar())},this._handleOutsideClick=t=>{this._open&&!t.composedPath().includes(this)&&(this._open=!1,this._cleanupListeners())},this._handleKeyDown=t=>{t.key==="Escape"&&this._open&&(t.preventDefault(),t.stopPropagation(),this._open=!1,this._cleanupListeners())}}get _effectiveLocale(){return this.locale||document.documentElement.lang||"en"}get _selectedDate(){return Me(this.value)}get _displayText(){const t=this._selectedDate;return t?new Intl.DateTimeFormat(this._effectiveLocale).format(t):""}willUpdate(t){var e,s;t.has("value")&&((s=(e=this.shadowRoot)==null?void 0:e.activeElement)==null?void 0:s.tagName)!=="INPUT"&&(this._draft=this._displayText,this._error="")}render(){const t=this._selectedDate;return d`
      <div
        class="field ${this._open?"open":""} ${this.disabled?"disabled":""} ${this._error?"error":""}"
      >
        <input
          type="text"
          .value=${this._draft}
          placeholder=${this.placeholder||eo(this._effectiveLocale)}
          ?disabled=${this.disabled}
          @input=${this._handleInput}
        />
        <button
          class="icon-btn"
          type="button"
          aria-label="Open calendar"
          ?disabled=${this.disabled}
          @click=${this._toggleCalendar}
        >
          <sfx-icon name="calendar" .size=${16}></sfx-icon>
        </button>
      </div>
      ${this._error?d`<div class="error-text">${this._error}</div>`:h}
      ${this._open?d`
            <div
              class="popover"
              ${yt({[this._popoverPosition==="below"?"top":"bottom"]:`${this._popoverPosition==="below"?this._popoverTop:this._popoverBottom}px`,left:`${this._popoverLeft}px`})}
            >
              <sfx-calendar
                .value=${t}
                .minDate=${Me(this.min)}
                .maxDate=${Me(this.max)}
                .locale=${this.locale}
                @sfx-select=${this._handleSelect}
              ></sfx-calendar>
            </div>
          `:h}
    `}_handleInput(t){this._draft=t.target.value,this._validateAndCommit(this._draft)}_validateAndCommit(t){if(!t){this._error="",this._commit("");return}const e=Ra(t,this._effectiveLocale),s=Me(this.min),o=Me(this.max),i=!!e&&(!!s&&e<s||!!o&&e>o);if(!e||i){this._error=`Invalid date. Use ${eo(this._effectiveLocale)}`;return}this._error="",this._commit(Js(e))}_commit(t){t!==this.value&&(this.value=t,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}_handleSelect(t){this._open=!1,this._cleanupListeners(),this._error="",this._commit(Js(t.detail.date))}_updatePopoverPosition(){const t=this.getBoundingClientRect(),e=340,s=window.innerHeight-t.bottom,o=t.top;this._popoverPosition=s<e&&o>s?"above":"below",this._popoverPosition==="below"?this._popoverTop=t.bottom+4:this._popoverBottom=window.innerHeight-t.top+4,this._popoverLeft=Math.min(t.left,window.innerWidth-284)}_cleanupListeners(){document.removeEventListener("click",this._handleOutsideClick),document.removeEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this._cleanupListeners()}};M.styles=[Ke,pi,_`
      :host {
        position: relative;
        display: inline-block;
        width: 100%;
        min-width: 0;
      }
      .field {
        display: flex;
        align-items: center;
        width: 100%;
        height: 36px;
        padding: 0 10px;
        box-sizing: border-box;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: var(--sfx-radius-sm, 6px);
        background: var(--sfx-background, oklch(1 0 0));
      }
      .field:hover:not(.disabled) {
        border-color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .field.disabled {
        opacity: 0.5;
      }
      .field.open,
      .field:focus-within {
        border-color: var(--sfx-primary, oklch(0.578 0.198 268.129));
      }
      .field.error {
        border-color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
      }
      input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        background: none;
        padding: 0;
        margin: 0;
        color: var(--sfx-foreground, oklch(0.37 0.022 248.413));
        font-family: inherit;
        font-size: var(--sfx-font-size-sm, 0.875rem);
      }
      input:disabled {
        cursor: default;
      }
      input::placeholder {
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
      }
      .icon-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-left: 8px;
        padding: 0;
        border: none;
        background: none;
        color: var(--sfx-muted-foreground, oklch(0.685 0.033 249.82));
        cursor: pointer;
      }
      .icon-btn:disabled {
        cursor: default;
      }
      .error-text {
        font-size: 0.8125rem;
        color: var(--sfx-destructive, oklch(0.577 0.215 27.325));
        margin-top: 4px;
      }
      .popover {
        position: fixed;
        z-index: 50;
        background: var(--sfx-card, oklch(1 0 0));
        border: 1px solid var(--sfx-border, oklch(92.86% 0.009 247.92));
        border-radius: var(--sfx-radius, 8px);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        padding: 10px;
      }
    `];z([b()],M.prototype,"value",2);z([b()],M.prototype,"min",2);z([b()],M.prototype,"max",2);z([b()],M.prototype,"placeholder",2);z([b({type:Boolean})],M.prototype,"disabled",2);z([b()],M.prototype,"locale",2);z([x()],M.prototype,"_draft",2);z([x()],M.prototype,"_error",2);z([x()],M.prototype,"_open",2);z([x()],M.prototype,"_popoverTop",2);z([x()],M.prototype,"_popoverBottom",2);z([x()],M.prototype,"_popoverLeft",2);z([x()],M.prototype,"_popoverPosition",2);M=z([A("sfx-date-input")],M);class Ia{constructor(e,s){this.host=e,this.store=s,this.connected=!1,e.addController(this)}setStore(e){this.store=e,this.connected&&this.bind(),this.host.requestUpdate()}get state(){return this.store.getState()}bind(){var e;(e=this.unsubscribe)==null||e.call(this),this.unsubscribe=this.store.subscribe(()=>this.host.requestUpdate())}hostConnected(){this.connected=!0,this.bind()}hostDisconnected(){var e;this.connected=!1,(e=this.unsubscribe)==null||e.call(this),this.unsubscribe=void 0}}const Ua=720,Na=780,Ha=700,Ba=560,ja=5;function to(t,e){if(!t)return{narrow:!1,compact:!1,shortPath:!1,tight:!1};const s=t<Ua,o=s?t:t-e-ja;return{narrow:s,compact:o<Na,shortPath:o<Ha,tight:o<Ba}}class qa{constructor(e,s){this.host=e,this.sidebarWidth=s,this.current=to(0,0),this.observer=null,this.content=null,e.addController(this)}hostConnected(){this.measure(),!(typeof ResizeObserver>"u")&&(this.observer=new ResizeObserver(()=>this.measure()),this.observer.observe(this.host))}hostUpdated(){var s;const e=((s=this.host.shadowRoot)==null?void 0:s.querySelector(".content"))??null;e!==this.content&&(this.content=e,this.measureScrollbar())}hostDisconnected(){var e;(e=this.observer)==null||e.disconnect(),this.observer=null}measureScrollbar(){var s;if(!((s=this.content)!=null&&s.offsetWidth))return;const e=this.content.offsetWidth-this.content.clientWidth;this.host.style.setProperty("--sfx-ld-scrollbar",`${e}px`)}measure(){const{clientHeight:e,clientWidth:s}=this.host;e&&this.host.style.setProperty("--sfx-ld-height",`${e}px`),s&&this.host.style.setProperty("--sfx-ld-width",`${s}px`),this.measureScrollbar();const o=to(s,this.sidebarWidth());Object.keys(o).every(r=>o[r]===this.current[r])||(this.current=o,this.host.requestUpdate())}}const so=16;class oo{constructor(e,s){this.host=e,this.options=s,this.active=!1,this.drag=null,this.start=o=>{if(o.button)return;o.preventDefault();const i=o.currentTarget,r=o.clientX,n=Math.min(this.width,this.max),l=this.width,a=this.options.handle==="right"?1:-1,c=p=>this.set(n+(p.clientX-r)*a),u=()=>{this.drag=null;const p=this.width!==l;i.removeEventListener("pointermove",c),i.removeEventListener("lostpointercapture",u),this.setActive(!1),p&&this.save()};i.setPointerCapture(o.pointerId),i.addEventListener("pointermove",c),i.addEventListener("lostpointercapture",u),this.drag={handle:i,end:u},this.setActive(!0)},this.onKeydown=o=>{if(o.key!=="ArrowLeft"&&o.key!=="ArrowRight")return;o.preventDefault(),o.stopPropagation();const i=o.key==="ArrowRight"==(this.options.handle==="right");this.set(Math.min(this.width,this.max)+(i?so:-so)),this.save()},this.toggle=()=>{this.set(this.width<this.max?this.max:this.options.initial),this.save()},this.width=s.initial,e.addController(this)}get min(){return this.options.min}get max(){const{max:e,min:s}=this.options;return Math.max(s,Math.round(typeof e=="function"?e():e))}hostConnected(){let e=0;const{storageKey:s}=this.options;try{s&&(e=Number(localStorage.getItem(s)))}catch{}this.set(e||this.width)}hostUpdated(){this.drag&&!this.drag.handle.isConnected&&this.drag.end()}hostDisconnected(){var e;(e=this.drag)==null||e.end()}reset(){this.set(this.options.initial)}set(e){var s,o;this.width=Math.min(this.max,Math.max(this.options.min,Math.round(e))),this.host.style.setProperty(this.options.cssVar,`${this.width}px`),(o=(s=this.options).onChange)==null||o.call(s),this.host.requestUpdate()}setActive(e){this.active=e,this.host.classList.toggle("resizing",e),this.host.requestUpdate()}save(){const{storageKey:e}=this.options;if(e)try{localStorage.setItem(e,String(this.width))}catch{}}}function fi(t,e,s){t.style.left=`${Math.round(e)}px`,t.style.top=`${Math.round(s)}px`;const o=t.getBoundingClientRect();Math.abs(o.top-s)<=1&&Math.abs(o.left-e)<=1||(t.style.left=`${Math.round(2*e-o.left)}px`,t.style.top=`${Math.round(2*s-o.top)}px`)}const Va=700;class Wa{constructor(e){this.host=e,this.anchor=null,this.onOver=s=>{if(s.pointerType==="touch")return;const o=s.target.closest("[data-tip], [data-tip-cut]");o!==this.anchor&&(this.hide(),o&&this.open(o))},this.onFocus=s=>{const o=s.target;o.dataset.tip&&o.matches(":focus-visible")&&this.open(o,0)},this.hide=()=>{var s;clearTimeout(this.timer),this.anchor=null,(s=this.tip)==null||s.hide()},e.addController(this)}hostConnected(){const e=this.host.shadowRoot??this.host;e.addEventListener("pointerover",this.onOver),e.addEventListener("focusin",this.onFocus);for(const s of["focusout","pointerdown","keydown"])e.addEventListener(s,this.hide,!0);this.host.addEventListener("pointerleave",this.hide)}hostDisconnected(){const e=this.host.shadowRoot??this.host;e.removeEventListener("pointerover",this.onOver),e.removeEventListener("focusin",this.onFocus);for(const s of["focusout","pointerdown","keydown"])e.removeEventListener(s,this.hide,!0);this.host.removeEventListener("pointerleave",this.hide),this.hide()}hostUpdated(){this.anchor&&!this.anchor.isConnected&&this.hide()}open(e,s=Va){var i;!e.dataset.tip&&e.scrollWidth<=e.clientWidth||e.matches("details[open] > summary")||(i=e.closest("sfx-popover"))!=null&&i.open||(this.anchor=e,this.timer=setTimeout(()=>{var r;return this.show(e,e.dataset.tip||((r=e.textContent)==null?void 0:r.trim())||"")},s))}show(e,s){const o=this.tip;if(!o||!e.isConnected)return this.hide();const i=e.getBoundingClientRect();o.style.cssText=`width:${i.width}px;height:${i.height}px`,fi(o,i.left,i.top),o.text=s,o.placement=e.closest(".toolbar")?"bottom":"top",o.updateComplete.then(()=>{this.anchor===e&&o.show()})}get tip(){var e;return((e=this.host.shadowRoot)==null?void 0:e.querySelector("sfx-tooltip.tip"))??null}}const io=.25,H=1,ro=5,Ot=2,Ka=3;class Ya{constructor(e){this.host=e,this.zoom=H,this.loading=!1,this.failed=!1,this.fullscreen=!1,this.hiRes=!1,this.x=0,this.y=0,this.uuid=null,this.drag=null,this.dragged=!1,this.loaded=()=>{this.loading=!1,this.host.requestUpdate()},this.onPointerDown=s=>{this.dragged=!1,!(this.zoom===H||s.button!==0)&&(s.currentTarget.setPointerCapture(s.pointerId),this.drag={id:s.pointerId,x:s.clientX-this.x,y:s.clientY-this.y,fromX:s.clientX,fromY:s.clientY})},this.onPointerMove=s=>{var r;if(((r=this.drag)==null?void 0:r.id)!==s.pointerId)return;const{fromX:o,fromY:i}=this.drag;Math.hypot(s.clientX-o,s.clientY-i)>Ka&&(this.dragged=!0),this.x=s.clientX-this.drag.x,this.y=s.clientY-this.drag.y,this.applyTransform()},this.onPointerEnd=s=>{var o;((o=this.drag)==null?void 0:o.id)===s.pointerId&&(this.drag=null)},this.onImageClick=s=>{if(!this.fullscreen||this.dragged)return;if(this.zoom>H){this.setZoom(H);return}const o=s.currentTarget.getBoundingClientRect();this.setZoom(Ot),this.x=(o.left+o.width/2-s.clientX)*(Ot-1),this.y=(o.top+o.height/2-s.clientY)*(Ot-1)},this.onFullscreenChange=()=>{var o;const s=this.stage;this.fullscreen=!!s&&((o=this.host.shadowRoot)==null?void 0:o.fullscreenElement)===s,this.fullscreen&&(this.hiRes=!0),s==null||s.focus({preventScroll:!0}),this.host.requestUpdate()},e.addController(this)}hostConnected(){document.addEventListener("fullscreenchange",this.onFullscreenChange)}hostDisconnected(){document.removeEventListener("fullscreenchange",this.onFullscreenChange)}hostUpdated(){this.applyTransform()}get canZoomIn(){return this.zoom<ro}get canZoomOut(){return this.zoom>H}get canFullscreen(){return!!document.fullscreenEnabled}show(e){((e==null?void 0:e.uuid)??null)!==this.uuid&&(this.uuid=(e==null?void 0:e.uuid)??null,this.zoom=H,this.x=this.y=0,this.drag=null,this.failed=!1,this.hiRes=this.fullscreen,this.loading=!!(e!=null&&e.cdnUrl)&&(e.type==="image"||e.type==="video"))}fail(e){e===this.uuid&&(this.failed=!0,this.loaded())}zoomIn(){this.setZoom(this.zoom+io)}zoomOut(){this.setZoom(this.zoom-io)}setZoom(e){const s=Math.min(ro,Math.max(H,e));this.x*=s/this.zoom,this.y*=s/this.zoom,this.zoom=s,s>H&&(this.hiRes=!0),this.host.requestUpdate()}get stage(){var e;return((e=this.host.shadowRoot)==null?void 0:e.querySelector(".lb-stage"))??null}applyTransform(){const e=this.stage,s=e==null?void 0:e.querySelector("img.hero");if(!e||!s)return;const o=Math.max(0,(s.offsetWidth*this.zoom-e.clientWidth)/2),i=Math.max(0,(s.offsetHeight*this.zoom-e.clientHeight)/2);this.x=Math.min(o,Math.max(-o,this.x)),this.y=Math.min(i,Math.max(-i,this.y)),s.style.transform=this.zoom===H?"":`translate(${this.x}px, ${this.y}px) scale(${this.zoom})`}enterFullscreen(){var e,s;(s=(e=this.stage)==null?void 0:e.requestFullscreen)==null||s.call(e).catch(()=>{})}exitFullscreen(){var e;(e=document.exitFullscreen)==null||e.call(document).catch(()=>{})}}const no=5,fe=40,ao=15;class fs{constructor(e,s){this.host=e,this.options=s,this.isActive=!1,this.rect={x:0,y:0,width:0,height:0},this.startX=0,this.startY=0,this.startClientX=0,this.startClientY=0,this.preMarquee=new Set,this.dragging=!1,this.scrollRAF=null,this.lastMouseEvent=null,this.cardRects=[],this.appliedSelection=null,this.handleMouseDown=o=>this.onMouseDown(o),this.handleMouseMove=o=>this.onMouseMove(o),this.handleMouseUp=()=>this.onMouseUp(),this.preventSelect=o=>o.preventDefault(),e.addController(this)}hostConnected(){}hostDisconnected(){this.detach()}attach(e){this.container!==e&&(this.detach(),this.container=e,e.addEventListener("mousedown",this.handleMouseDown))}detach(){var e,s;(e=this.container)==null||e.removeEventListener("mousedown",this.handleMouseDown),document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("selectstart",this.preventSelect),this.stopAutoScroll(),(s=this.container)==null||s.classList.remove("marqueeing"),this.container=void 0,this.lastMouseEvent=null,this.cardRects=[],this.appliedSelection=null}isInteractiveTarget(e){return this.options.isInteractiveTarget?this.options.isInteractiveTarget(e):e.composedPath().some(s=>s instanceof HTMLElement?s instanceof HTMLButtonElement||s instanceof HTMLInputElement||s instanceof HTMLAnchorElement?!0:s.hasAttribute("data-uuid")||s.tagName==="TR"||s.tagName==="TABLE":!1)}onMouseDown(e){if(e.button!==0||!this.container||this.isInteractiveTarget(e))return;const s=this.container.getBoundingClientRect();this.startX=e.clientX-s.left+this.container.scrollLeft,this.startY=e.clientY-s.top+this.container.scrollTop,this.startClientX=e.clientX,this.startClientY=e.clientY,this.preMarquee=new Set(this.options.getSelection(e)),this.dragging=!1,this.isActive=!1,document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("mouseup",this.handleMouseUp)}onMouseMove(e){var s;if(this.container){if(!this.dragging){const o=Math.abs(e.clientX-this.startClientX),i=Math.abs(e.clientY-this.startClientY);if(o<no&&i<no)return;this.dragging=!0,this.isActive=!0,this.container.classList.add("marqueeing"),document.addEventListener("selectstart",this.preventSelect),(s=window.getSelection())==null||s.removeAllRanges(),this.cacheCards()}this.lastMouseEvent=e,this.updateRect(e),this.maybeAutoScroll(e)}}updateRect(e){if(!this.container)return;const s=this.container.getBoundingClientRect(),o=e.clientX-s.left+this.container.scrollLeft,i=e.clientY-s.top+this.container.scrollTop;let r=Math.min(this.startX,o),n=Math.min(this.startY,i),l=Math.abs(o-this.startX),a=Math.abs(i-this.startY);r<0&&(l+=r,r=0),n<0&&(a+=n,n=0),r+l>this.container.scrollWidth&&(l=this.container.scrollWidth-r),n+a>this.container.scrollHeight&&(a=this.container.scrollHeight-n),this.rect={x:r,y:n,width:l,height:a},this.applyBoxStyle(),this.selectIntersecting()}maybeAutoScroll(e){if(!this.container||this.container.scrollHeight<=this.container.clientHeight){this.stopAutoScroll();return}const s=this.container.getBoundingClientRect(),o=e.clientY-s.top<fe||s.bottom-e.clientY<fe;o&&this.scrollRAF==null?this.scrollRAF=requestAnimationFrame(()=>this.autoScrollTick()):o||this.stopAutoScroll()}autoScrollTick(){if(this.scrollRAF=null,!this.container||!this.dragging||!this.lastMouseEvent||this.container.scrollHeight<=this.container.clientHeight)return;const e=this.container.getBoundingClientRect(),s=this.lastMouseEvent,o=s.clientY-e.top,i=e.bottom-s.clientY;let r=0;o<fe?r=-ao*(1-o/fe):i<fe&&(r=ao*(1-i/fe)),r!==0&&(this.container.scrollTop+=r,this.updateRect(s),this.scrollRAF=requestAnimationFrame(()=>this.autoScrollTick()))}stopAutoScroll(){this.scrollRAF!=null&&(cancelAnimationFrame(this.scrollRAF),this.scrollRAF=null)}onMouseUp(){var e;document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("selectstart",this.preventSelect),this.stopAutoScroll(),this.lastMouseEvent=null,this.dragging&&(this.dragging=!1,this.isActive=!1,this.rect={x:0,y:0,width:0,height:0},this.cardRects=[],this.appliedSelection=null,(e=this.container)==null||e.classList.remove("marqueeing"),this.host.requestUpdate())}cacheCards(){if(!this.container)return;const e=this.container.getBoundingClientRect(),s=this.container.scrollLeft,o=this.container.scrollTop;this.cardRects=[];for(const{uuid:i,el:r}of this.options.queryCards(this.container)){if(!i)continue;const n=r.getBoundingClientRect();this.cardRects.push({uuid:i,x:n.left-e.left+s,y:n.top-e.top+o,w:n.width,h:n.height})}}applyBoxStyle(){var s;const e=(s=this.container)==null?void 0:s.querySelector(".marquee-box");if(!e){this.host.requestUpdate();return}e.style.left=`${this.rect.x}px`,e.style.top=`${this.rect.y}px`,e.style.width=`${this.rect.width}px`,e.style.height=`${this.rect.height}px`}static sameSet(e,s){if(!s||e.size!==s.size)return!1;for(const o of e)if(!s.has(o))return!1;return!0}selectIntersecting(){const e=new Set(this.preMarquee),{x:s,y:o,width:i,height:r}=this.rect;for(const n of this.cardRects)s<n.x+n.w&&s+i>n.x&&o<n.y+n.h&&o+r>n.y&&e.add(n.uuid);fs.sameSet(e,this.appliedSelection)||(this.appliedSelection=e,this.options.setSelection(e))}}class Ga{constructor(e,s){this.onLoadMore=s,e.addController(this)}hostConnected(){}hostDisconnected(){this.disconnect()}observe(e,s,o="200px"){this.disconnect(),this.sentinel=e,this.observer=new IntersectionObserver(i=>{var r;(r=i[0])!=null&&r.isIntersecting&&this.onLoadMore()},{root:s??null,rootMargin:o}),this.observer.observe(e)}disconnect(){this.observer&&this.sentinel&&(this.observer.unobserve(this.sentinel),this.observer.disconnect()),this.observer=void 0,this.sentinel=void 0}}const Xa=_`
  :host {
    --sfx-ld-accent: oklch(0.578 0.198 268.129);
    --sfx-ld-accent-soft: oklch(0.578 0.198 268.129 / 0.1);
    /* Same values as the shared tokens (dam-ui theme/tokens.ts). */
    --sfx-ld-fg: oklch(0.37 0.022 248.413);
    --sfx-ld-muted: oklch(53.03% 0.039 249.89);
    --sfx-ld-icon: oklch(0.685 0.033 249.82); /* the shared icon grey */
    --sfx-ld-border: oklch(92.86% 0.009 247.92);
    --sfx-ld-bg: #ffffff;
    --sfx-ld-bg-alt: oklch(98.16% 0.002 247.84);
    --sfx-ld-hover: oklch(0.974 0.006 239.819);
    --sfx-ld-radius: 8px;
    --card-btn-shadow: 0 1px 2px -1px rgba(29, 37, 48, 0.1), 0 1px 3px rgba(29, 37, 48, 0.1);
    --sfx-ld-danger: oklch(0.577 0.215 27.325);
    --sfx-ld-warning: oklch(0.734 0.157 69.419);
    --sfx-ld-warning-text: oklch(0.456 0.095 58.822);

    /* Bridge light-dam's palette onto the canonical --sfx-* tokens that embedded
       @scaleflex/dam-ui primitives (e.g. <sfx-asset-info>) read, so they inherit
       this theme exactly. (One-directional ld→sfx; light-dam doesn't apply
       dam-ui's aliasLightDam, so there's no cycle.) */
    --sfx-foreground: var(--sfx-ld-fg);
    --sfx-muted-foreground: var(--sfx-ld-muted);
    --sfx-font-family: system-ui, -apple-system, sans-serif;
    /* Extended bridge for the sfx-* dialog/dropdown/checkbox/popover/tooltip primitives. */
    --sfx-primary: var(--sfx-ld-accent);
    --sfx-primary-foreground: #ffffff;
    --sfx-primary-10: var(--sfx-ld-accent-soft);
    --sfx-destructive: var(--sfx-ld-danger);
    --sfx-destructive-foreground: #ffffff;
    --sfx-background: var(--sfx-ld-bg);
    --sfx-card: var(--sfx-ld-bg);
    --sfx-border: var(--sfx-ld-border);
    /* Field outlines are a shade darker than borders; mixed so they follow a re-skinned border. */
    --sfx-input: color-mix(in oklab, var(--sfx-ld-border) 90%, var(--sfx-ld-fg));
    --sfx-muted: var(--sfx-ld-hover);
    --sfx-secondary-foreground: var(--sfx-ld-muted);
    --sfx-ring: var(--sfx-ld-accent);
    --sfx-radius: var(--sfx-ld-radius);
    /* The Hub's WithTooltip: a light tip, as in the uploader's hints. */
    --sfx-tooltip-delay: 700; /* the design system's; also in tip.controller.ts */
    --sfx-tooltip-bg: var(--sfx-ld-hover);
    --sfx-tooltip-fg: var(--sfx-ld-fg);
    --sfx-tooltip-radius: 6px;
    --sfx-tooltip-padding: 8px 12px;
    --sfx-tooltip-font-size: 14px;
    --sfx-tooltip-line-height: 20px;
    --sfx-tooltip-max-width: min(32rem, calc(100vw - 32px));
    --sfx-tooltip-shadow:
      0 1px 3px 0 oklch(26.18% 0.024 256.43 / 0.1), 0 1px 2px -1px oklch(26.18% 0.024 256.43 / 0.1);
    --sfx-radius-sm: 6px;
    --sfx-radius-lg: 12px;
    --sfx-font-size-sm: 0.875rem;
    /* <sfx-dialog> defaults to z-index 100, which would paint UNDER the preview
       lightbox (1000) and modal overlay (1100) — so rename/delete/move/download
       dialogs opened from the lightbox must layer above both. */
    --sfx-dialog-z-index: 1200;

    /* display intentionally NOT flex: the row layout lives on .layout below, so it
       survives a host setting display:block (which the docs/demo recommend for
       sizing — an outer "sfx-light-dam { display: ... }" rule would otherwise beat
       the low-specificity :host rule and collapse the sidebar/main into a stack). */
    display: block;
    position: relative;
    height: 100%;
    min-height: 420px;
    box-sizing: border-box;
    font-family:
      system-ui,
      -apple-system,
      sans-serif;
    font-size: 14px;
    color: var(--sfx-ld-fg);
    background: var(--sfx-ld-bg);
    border: 1px solid var(--sfx-ld-border);
    border-radius: var(--sfx-ld-radius);
    overflow: hidden;
  }
  * {
    box-sizing: border-box;
  }
  /* The actual two-column shell. Owns the flex row so the host's display can be
     anything (block/flex/inline-block) without breaking the layout. */
  .layout {
    --ld-inset: 20px; /* left and right of the toolbar, the filters and the files */
    display: flex;
    height: 100%;
    min-height: inherit;
  }
  .card:focus-visible,
  .nav-item:focus-visible,
  .crumb:focus-visible,
  .tree-label:focus-visible,
  .tree-toggle:focus-visible,
  thead th:focus-visible,
  tbody tr:focus-visible {
    outline: 2px solid var(--sfx-ld-accent);
    outline-offset: -2px;
    border-radius: 4px;
  }

  /* ── sidebar ─────────────────────────────────────────────────────────── */
  /* Width is driven by --sfx-ld-sidebar-w (set by the drag-resizer); the border
     lives on the resizer handle so it stays put while dragging. */
  .sidebar {
    flex: 0 0 var(--sfx-ld-sidebar-w, 240px);
    width: var(--sfx-ld-sidebar-w, 240px);
    background: var(--sfx-ld-bg);
    overflow: auto;
    padding: 14px 10px 10px; /* its first title is level with the search */
  }
  .sidebar-resizer {
    flex: 0 0 5px;
    align-self: stretch;
    margin-left: -1px;
    border-left: 1px solid var(--sfx-ld-border);
    cursor: col-resize;
    background: transparent;
    transition: background 0.12s;
    touch-action: none;
  }
  .sidebar-resizer:hover,
  .sidebar-resizer.active {
    background: var(--sfx-ld-accent-soft);
    border-left-color: var(--sfx-ld-accent);
  }
  :host(.resizing) {
    cursor: col-resize;
    user-select: none;
  }
  .sidebar h4 {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    color: var(--sfx-ld-muted);
    margin: 16px 8px 4px;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    height: 36px;
    padding: 0 8px;
    border-radius: 6px;
    cursor: pointer;
    color: var(--sfx-ld-fg);
    line-height: 20px;
  }
  .nav-item:hover {
    background: var(--sfx-ld-hover);
  }
  .nav-item[aria-current='true'] {
    background: color-mix(in oklab, var(--sfx-ld-accent) 7%, transparent);
    color: var(--sfx-ld-accent);
  }
  .nav-item > sfx-icon,
  .tree-label > sfx-icon {
    color: var(--sfx-ld-icon);
  }
  [aria-current='true']:is(.nav-item, .tree-row) sfx-icon {
    color: var(--sfx-ld-accent);
  }
  .nav-item .count {
    margin-left: auto;
    font-size: 12px;
    color: var(--sfx-ld-muted);
  }
  .nav-item .swatch {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    margin: 0 3px; /* as wide as the icons above, so the names line up */
    flex: 0 0 auto;
  }
  .nav-item .truncate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    flex: 1;
  }
  /* Laid over the element whose tip it shows (see tip.controller.ts). */
  .tip {
    position: fixed;
    pointer-events: none;
  }

  /* ── row kebab menu (folder actions) ─────────────────────────────────── */
  .row-menu {
    position: relative;
    margin-left: auto;
    flex: 0 0 auto;
  }
  .row-menu > summary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 2px;
    border: none;
    border-radius: 6px;
    background: none;
    color: var(--sfx-ld-muted);
    cursor: pointer;
    list-style: none;
    opacity: 0;
  }
  /* Hide the native disclosure triangle. */
  .row-menu > summary::-webkit-details-marker,
  .row-menu > summary::marker {
    display: none;
    content: '';
  }
  .row-menu > summary:hover {
    background: var(--sfx-ld-hover);
    color: var(--sfx-ld-fg);
  }
  /* Reveal the kebab on row hover/focus, or while its menu is open. */
  .nav-item:hover .row-menu > summary,
  .tree-row:hover .row-menu > summary,
  .tree-row:has(:focus-visible) .row-menu > summary,
  .row-menu[open] > summary {
    opacity: 1;
  }
  /* position: fixed (not absolute) + JS anchoring (see positionRowMenu in
     row-menu.ts) so the dropdown is never clipped by the sidebar's overflow. */
  .row-menu-list {
    position: fixed;
    z-index: 1000;
    min-width: 160px;
    padding: 4px;
    background: var(--sfx-ld-bg);
    border: 1px solid var(--sfx-ld-border);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
  .row-menu-item {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 7px 9px;
    border: none;
    border-radius: 6px;
    background: none;
    color: var(--sfx-ld-fg);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .row-menu-item sfx-icon {
    color: var(--sfx-ld-icon);
  }
  .row-menu-item:hover {
    background: var(--sfx-ld-hover);
  }
  .row-menu-item.danger,
  .row-menu-item.danger sfx-icon {
    color: var(--sfx-ld-danger);
  }
  .row-menu-item.danger:hover {
    background: color-mix(in oklab, var(--sfx-ld-danger) 10%, transparent);
  }

  /* ── folder tree ─────────────────────────────────────────────────────── */
  .tree-row {
    display: flex;
    align-items: center;
    min-height: 36px;
    border-radius: 6px;
  }
  /* The dots sit 8px from the row's edge, like the text of the items above. */
  .tree-row .row-menu {
    margin-right: 4px;
  }
  .tree-row .row-menu > summary {
    padding: 4px;
  }
  .tree-row:hover {
    background: var(--sfx-ld-hover);
  }
  .tree-row[aria-current='true'] {
    background: color-mix(in oklab, var(--sfx-ld-accent) 7%, transparent);
  }
  .tree-row[aria-current='true'] .tree-label {
    color: var(--sfx-ld-accent);
  }
  .tree-toggle,
  .tree-spacer {
    flex: 0 0 18px;
    width: 18px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: none;
    background: none;
    color: var(--sfx-ld-icon);
    cursor: pointer;
  }
  .tree-toggle .chev {
    display: flex;
    transition: transform 0.12s;
  }
  .tree-toggle .chev.open {
    transform: rotate(90deg);
  }
  .tree-label {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
    padding: 8px 4px;
    line-height: 20px;
    cursor: pointer;
  }
  /* Keep the folder icon from being squashed when the name is long. */
  .tree-label > sfx-icon {
    flex: 0 0 auto;
  }
  /* One-line folder names, ellipsised — never wrap to a second line. */
  .tree-label .truncate {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tree-empty {
    color: var(--sfx-ld-muted);
    font-size: 12px;
    padding: 4px 0;
  }

  /* ── main + toolbar ──────────────────────────────────────────────────── */
  .main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    position: relative;
  }
  .toolbar {
    padding: 20px var(--ld-inset) 0;
  }
  .layout.narrow {
    --ld-inset: 12px;
  }
  .layout.narrow .toolbar {
    padding-top: 10px;
  }
  /* One line that never wraps: the search and the path shrink, the controls don't. */
  .toolbar-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .toolbar-row > * {
    flex-shrink: 0;
  }
  .toolbar-row > .search {
    flex: 1000 1 0;
    min-width: 0;
    max-width: 560px;
  }
  .layout .toolbar.path-bar {
    padding-top: 12px;
    --menu-top: 174px;
  }
  .path-bar {
    --path-size: 16px; /* as the Hub's path, and Filter and sorting beside it */
  }
  .path-bar .breadcrumb,
  .path-bar sfx-breadcrumb {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
  }
  /* When the path is too long, cut its start: the current folder is at the end. */
  .path-bar sfx-breadcrumb {
    --sfx-font-size-sm: var(--path-size);
    display: flex;
    justify-content: flex-end;
    padding: 0 0 0 6px;
  }
  /* The first name starts at the edge, above the cards; its hover background reaches past it. */
  .path-bar sfx-breadcrumb:first-child {
    margin-left: -6px;
  }
  .path-bar .breadcrumb:first-child {
    margin-left: -4px;
  }
  .path-bar .current {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .toolbar sfx-dropdown {
    --sfx-dropdown-height: 40px;
    --sfx-dropdown-font-size: 16px;
    --sfx-dropdown-font-weight: 500;
    --sfx-muted-foreground: var(--sfx-ld-icon);
  }
  /* No edge, like the sort menu beside it; its hover background ends where the row above does. */
  .btn.quiet {
    padding: 0 12px;
    border-color: transparent;
  }
  .filter-trigger.quiet {
    font-size: 16px; /* as the sort menu's */
  }
  .view-menu .btn.btn {
    width: 40px;
    padding: 0;
    justify-content: center;
  }
  .layout.tight .toolbar-row > .search {
    max-width: none;
  }
  .layout.tight .search ~ .spacer {
    display: none; /* the search takes all the room */
  }
  /* Menus open from the row's right edge, so they stay inside a narrow widget. */
  .layout.compact .toolbar-row {
    position: relative;
  }
  .layout.compact .toolbar sfx-popover {
    position: static;
  }
  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 2px;
    font-size: var(--path-size);
    color: var(--sfx-ld-muted);
    flex: 0 1 auto; /* sit next to the result count; the .spacer pushes controls right */
    min-width: 0;
    overflow: hidden;
  }
  .breadcrumb .crumb {
    cursor: pointer;
    padding: 2px 4px;
    border-radius: 4px;
    white-space: nowrap;
  }
  .breadcrumb .crumb:hover {
    background: var(--sfx-ld-hover);
    color: var(--sfx-ld-fg);
  }
  .breadcrumb .crumb.current {
    color: var(--sfx-ld-fg);
    font-weight: 500;
    cursor: default;
  }
  .spacer {
    flex: 1;
  }
  /* Shown only behind the open drawer (see .layout.narrow below). */
  .nav-backdrop {
    display: none;
  }

  /* ── controls ────────────────────────────────────────────────────────── */
  /* The design system's scrollbar: thin, no track. */
  * {
    scrollbar-width: thin;
    scrollbar-color: var(--sfx-input) transparent;
  }
  button {
    font: inherit;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border: 1px solid var(--sfx-ld-border);
    border-radius: 6px;
    background: var(--sfx-ld-bg);
    color: var(--sfx-ld-fg);
    cursor: pointer;
    white-space: nowrap;
  }
  button:hover {
    background: var(--sfx-ld-hover);
  }
  button.primary {
    background: var(--sfx-ld-accent);
    border-color: var(--sfx-ld-accent);
    color: #fff;
  }
  button.primary:hover {
    filter: brightness(1.06);
  }
  /* A button with a caption, as the design system's outline button (dark text, as in Asset Picker). */
  button.btn {
    border-color: var(--sfx-input);
    font-weight: 500;
  }
  button.btn.primary {
    border-color: var(--sfx-ld-accent);
  }
  .btn:not(.primary, .active) > sfx-icon {
    color: var(--sfx-ld-icon);
  }
  button.icon {
    padding: 6px;
  }
  button.ghost {
    border-color: transparent;
    background: transparent;
  }
  button.ghost:hover {
    background: var(--sfx-ld-hover);
  }
  /* As Asset Picker's icon buttons. */
  button.ghost.icon {
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    color: var(--sfx-ld-icon);
  }
  button.ghost.icon:hover {
    color: var(--sfx-ld-fg);
  }
  button.danger {
    color: var(--sfx-ld-danger);
  }
  button[disabled],
  button[aria-disabled='true'] {
    opacity: 0.5;
    cursor: not-allowed;
  }
  /* every interactive toolbar control shares one height for a cohesive row */
  .toolbar button,
  .toolbar .search,
  .toolbar .filter-menu > summary {
    height: 40px;
    box-sizing: border-box;
  }
  /* The Hub's toolbar buttons: 40px with 16px text. A tight widget has room for 14px only. */
  .layout:not(.tight) .toolbar .btn:not(.quiet) {
    padding-inline: 16px;
    font-size: 16px;
  }
  .search {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 0 10px;
    border: 1px solid var(--sfx-input);
    border-radius: 6px;
    color: var(--sfx-ld-icon);
  }
  .search input {
    font: inherit;
    border: none;
    outline: none;
    padding: 6px 0;
    background: transparent;
    color: var(--sfx-ld-fg);
    flex: 1;
    min-width: 0;
    width: 0;
  }
  /* The browser's own cross looks different in each browser, and Firefox has none. */
  .search input::-webkit-search-cancel-button {
    display: none;
  }
  .search .search-clear {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    width: 24px;
    height: 24px;
    margin-right: -4px;
    padding: 0;
    border: none;
    border-radius: var(--sfx-radius-sm);
    background: none;
    color: inherit;
    cursor: pointer;
  }
  .search .search-clear:hover {
    background: var(--sfx-muted);
    color: var(--sfx-foreground);
  }
  .search input:placeholder-shown ~ .search-clear {
    display: none;
  }

  /* ── bulk bar ────────────────────────────────────────────────────────── */
  /* Selection bar: sits below .content, so showing it never moves the rows or cards
     under the pointer. Layout and tints follow the Hub's selection bar; the surface is
     the host's primary colour. */
  .bulkbar {
    flex: 0 0 auto;
    display: flex;
    container: ld-bulkbar / inline-size;
    align-items: center;
    gap: 8px;
    margin: 0 var(--ld-inset) 8px;
    padding: 10px 12px;
    background: var(--sfx-primary);
    border-radius: var(--sfx-radius-lg);
    color: var(--sfx-primary-foreground);
    font-size: var(--sfx-font-size-sm);
    animation: ld-bar-in 250ms ease-out;
  }
  @keyframes ld-bar-in {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
  .bulkbar .count {
    padding: 4px 12px;
    line-height: 20px;
    border-radius: 999px;
    background: oklch(1 0 0 / 0.15);
    font-weight: 600;
    white-space: nowrap;
  }
  /* Even gaps between button edges, not icons: the edges show on hover and focus. */
  .bulkbar .actions {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-left: auto;
  }
  .bulkbar .divider {
    width: 1px;
    height: 24px;
    background: oklch(1 0 0 / 0.25);
  }
  .bulkbar button {
    justify-content: center;
    height: 36px;
    padding: 0 16px;
    border: none;
    border-radius: var(--sfx-radius-sm);
    background: none;
    color: inherit;
    font-weight: 500;
    transition: background 100ms;
  }
  .bulkbar button.text {
    height: 32px;
    padding: 0 12px;
  }
  .bulkbar button.icon {
    width: 32px;
    height: 32px;
    padding: 0;
  }
  .bulkbar button.outlined {
    border: 1px solid oklch(1 0 0 / 0.25);
  }
  /* Stay on one row in a narrow host: Clear goes first (Close does the same), then the Move label
     and the dividers, then the word after the count. */
  @container ld-bulkbar (max-width: 480px) {
    .bulkbar .clear {
      display: none;
    }
  }
  @container ld-bulkbar (max-width: 430px) {
    .bulkbar button.outlined {
      width: 36px;
      padding: 0;
    }
    .bulkbar :is(.label, .divider) {
      display: none;
    }
    .bulkbar .actions {
      gap: 4px;
    }
    .bulkbar button.text {
      padding: 0 8px;
      white-space: nowrap;
    }
  }
  @container ld-bulkbar (max-width: 320px) {
    .bulkbar .word {
      display: none;
    }
  }
  .bulkbar button:hover {
    background: oklch(1 0 0 / 0.1);
  }
  .bulkbar button:focus-visible {
    outline: 2px solid var(--sfx-primary-foreground);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    .bulkbar {
      animation: none;
    }
  }
  /* The Portals' toast: 356px wide, 24px from the top, above the preview and every window. */
  .toast {
    --toast-bg: hsl(359 100% 97%);
    --toast-border: hsl(359 100% 94%);
    --toast-fg: hsl(360 100% 45%);
    position: fixed;
    top: 24px;
    left: 50%;
    z-index: 1300;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    box-sizing: border-box;
    width: min(356px, calc(100vw - 32px));
    padding: 16px;
    border: 1px solid var(--toast-border);
    border-radius: 8px;
    background: var(--toast-bg);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    color: var(--toast-fg);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.5;
    transform: translateX(-50%);
    animation: ld-toast-in 0.3s ease;
  }
  .toast.success {
    --toast-bg: hsl(143 85% 96%);
    --toast-border: hsl(145 92% 87%);
    --toast-fg: hsl(140 100% 27%);
  }
  .toast svg {
    flex: none;
    width: 20px;
    height: 20px;
  }
  .toast span {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .toast button {
    position: absolute;
    top: -7px;
    right: -9px;
    display: grid;
    place-items: center;
    width: 20px;
    height: 20px;
    padding: 0;
    border-color: var(--toast-border);
    border-radius: 50%;
    background: var(--toast-bg);
    color: inherit;
  }
  @keyframes ld-toast-in {
    from {
      opacity: 0;
      transform: translate(-50%, -100%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .toast {
      animation: none;
    }
  }

  /* ── content ─────────────────────────────────────────────────────────── */
  .content {
    position: relative;
    flex: 1;
    overflow: auto;
    /* The scrollbar takes its room from the right padding, so the cards end where the toolbar does. */
    scrollbar-gutter: stable;
    padding: 12px max(0px, var(--ld-inset) - var(--sfx-ld-scrollbar, 0px)) 12px var(--ld-inset);
  }
  /* During a marquee drag, kill text selection so dragging never highlights
     filenames or other copy under the rectangle. */
  .content.marqueeing {
    user-select: none;
    -webkit-user-select: none;
  }
  /* The drag-selection rectangle. Positioned in the scroll content's coordinate
     space (it scrolls with the grid) and ignores pointer events so it never
     steals the mouseup that ends the drag. */
  .marquee-box {
    position: absolute;
    z-index: 5;
    pointer-events: none;
    border: 1px solid var(--sfx-ld-accent);
    background: var(--sfx-ld-accent-soft);
    border-radius: 2px;
  }
  .state {
    padding: 40px 24px;
    text-align: center;
    color: var(--sfx-ld-muted);
  }
  .skeleton .card {
    cursor: default;
  }
  .bone {
    display: block;
    border-radius: 4px;
    background: var(--sfx-ld-border);
    animation: ld-bone 1.5s ease-in-out infinite;
  }
  .skeleton .card .thumb {
    border-radius: 0;
    background: var(--sfx-muted);
  }
  .bone.line {
    height: 14px;
    margin: 4px 0;
  }
  .bone.line.small {
    height: 10px;
    margin: 9px 0 4px;
  }
  .skeleton-row {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 12px 10px 12px 48px;
    border-bottom: 1px solid var(--sfx-ld-border);
  }
  tr.pending > td {
    padding: 0;
    border: 0;
  }
  .bone.list-thumb {
    flex: none;
    width: var(--list-thumb-w);
    height: var(--list-thumb-h);
    border-radius: 6px;
    background: var(--sfx-muted);
  }
  @keyframes ld-bone {
    50% {
      opacity: 0.5;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bone {
      animation: none;
    }
  }
  /* Richer centred placeholders: empty-folder CTA and the retryable error pane. */
  /* In the middle of the list area, as in Asset Picker. */
  .state.empty-state,
  .state.error-state {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100%;
  }
  .state > sfx-icon {
    margin-bottom: 16px;
    color: var(--sfx-ld-icon);
    opacity: 0.5;
  }
  .state > p {
    margin: 0;
    max-width: 42ch;
  }
  .state > .empty-title {
    margin-bottom: 4px;
    color: var(--sfx-ld-fg);
    font-size: 16px;
    font-weight: 500;
  }
  .state > button {
    margin-top: 20px;
  }
  .state.error-state > sfx-icon {
    color: var(--sfx-ld-danger);
    opacity: 1;
  }
  .trunc-note {
    margin-bottom: 10px;
    padding: 6px 10px;
    font-size: 14px;
    color: var(--sfx-ld-muted);
    background: var(--sfx-ld-bg-alt);
    border: 1px solid var(--sfx-ld-border);
    border-radius: 6px;
  }

  /* ── infinite scroll footer ──────────────────────────────────────────────── */
  .scroll-sentinel {
    height: 1px;
  }
  .load-more {
    padding: 14px;
    text-align: center;
    font-size: 14px;
    color: var(--sfx-ld-muted);
  }
  .load-more.done {
    opacity: 0.7;
  }
  .load-more.error {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: var(--sfx-ld-danger);
  }

  /* ── type filter dropdown ────────────────────────────────────────────────── */
  .filter-menu {
    position: relative;
  }
  .filter-trigger {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border: 1px solid var(--sfx-input);
    border-radius: 6px;
    background: var(--sfx-ld-bg);
    color: var(--sfx-ld-fg);
    cursor: pointer;
    white-space: nowrap;
  }
  .filter-trigger:hover {
    background: var(--sfx-ld-hover);
  }
  .btn.filter-trigger.active {
    border-color: var(--sfx-ld-accent);
    color: var(--sfx-ld-accent);
    background: var(--sfx-ld-accent-soft);
  }
  .filter-menu .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 8px;
    font-size: 11px;
    line-height: 1;
    background: var(--sfx-ld-accent);
    color: #fff;
  }
  /* panel lives in <sfx-popover>'s content (bg/border/shadow/positioning handled there) */
  /* Title and Clear all at the top right, as in the Hub's and Asset Picker's filters. They stay in
     place while the list scrolls. */
  .filter-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: -8px -8px 8px;
    padding: 8px 8px 8px 16px;
    border-bottom: 1px solid var(--sfx-ld-border);
    color: var(--sfx-ld-fg);
    font-size: 14px;
    font-weight: 500;
  }
  .toolbar .filter-clear {
    height: 28px;
    padding: 0 8px;
    border: none;
    border-radius: 6px;
    background: none;
    color: var(--sfx-ld-accent);
    font-size: 14px;
    font-weight: 500;
  }
  .toolbar .filter-clear:hover:not(:disabled) {
    background: var(--sfx-ld-accent-soft);
  }
  .toolbar .filter-clear:disabled {
    opacity: 0.5;
    cursor: default;
  }
  /* Menu rows as in the design system: 14px text, grey icon, blue tick on the right. The list
     reaches the panel's right edge so its scrollbar sits there. */
  .filter-list {
    /* The widget clips what it can't show, so a menu has to end above its bottom edge. */
    max-height: max(140px, min(70vh, 460px, var(--sfx-ld-height, 100vh) - var(--menu-top, 130px)));
    margin-right: -8px;
    padding-right: 8px;
    overflow-y: auto;
    text-align: start; /* Chrome maps the popover's align="end" attribute to text-align */
  }
  .filter-menu .filter-list {
    box-sizing: border-box;
    max-width: min(315px, var(--sfx-ld-width, 100vw) - 2 * var(--ld-inset) - 10px);
    --menu-top: 224px; /* with its title row */
  }
  .filter-group-label {
    padding: 4px 8px;
    font-size: 14px;
    color: var(--sfx-ld-muted);
  }
  * + .filter-group-label {
    margin-top: 8px;
    padding-top: 12px;
    border-top: 1px solid var(--sfx-ld-border);
  }
  .toolbar .filter-item {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 32px;
    padding: 0 8px;
    border: none;
    border-radius: 6px;
    background: none;
    color: var(--sfx-ld-fg);
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .toolbar .filter-item:hover {
    background: var(--sfx-ld-hover);
  }
  .filter-item .row-ic {
    color: var(--sfx-ld-icon);
  }
  .filter-item .tick {
    margin-left: auto;
    color: var(--sfx-ld-accent);
  }

  /* The Duration facet's From/To/Unit row styles itself — it's <ld-duration-filter>,
     with its own shadow root, so rules here could never reach it. */

  /* ── result count (toolbar) ──────────────────────────────────────────────── */
  .result-count {
    font-size: 14px;
    color: var(--sfx-ld-muted);
    white-space: nowrap;
  }
  /* The dot sits midway: 8px to the folder's name (less the padding around it) and to the count. */
  .result-count::before {
    content: '·';
    margin-right: 8px;
  }
  .breadcrumb + .result-count {
    margin-left: -4px;
  }
  sfx-breadcrumb + .result-count {
    margin-left: -6px;
  }

  /* ── active-filter chip bar ──────────────────────────────────────────────── */
  .filterbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    padding: 12px var(--ld-inset) 0;
  }
  .filterbar-label {
    font-size: 12px;
    font-weight: 600;
    color: var(--sfx-ld-muted);
    margin-right: 2px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 6px 3px 9px;
    border: 1px solid var(--sfx-ld-accent);
    border-radius: 999px;
    background: var(--sfx-ld-accent-soft);
    color: var(--sfx-ld-accent);
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
    white-space: nowrap;
  }
  .chip:hover {
    filter: brightness(0.97);
  }
  .chip .chip-x {
    display: inline-flex;
    border-radius: 999px;
    opacity: 0.65;
  }
  .chip:hover .chip-x {
    opacity: 1;
  }
  .chip-clear {
    border: none;
    background: none;
    padding: 3px 6px;
    color: var(--sfx-ld-muted);
    font-size: 14px;
    cursor: pointer;
    border-radius: 6px;
  }
  .chip-clear:hover {
    background: var(--sfx-ld-hover);
    color: var(--sfx-ld-fg);
  }

  /* ── grid ────────────────────────────────────────────────────────────── */
  /* ── subfolders (above the files) — the Hub's folder card ───────────────── */
  /* The Hub's section titles: 16px, medium, with a 20px arrow that turns when open. */
  .section-title {
    margin: 0 0 8px -4px; /* the title starts at the cards' edge, its hover area before it */
    font: inherit;
  }
  .section-title button {
    height: 32px;
    padding: 0 4px;
    border: none;
    background: none;
    font-size: 16px;
    font-weight: 500;
  }
  .section-title button:focus-visible {
    outline: 2px solid var(--sfx-ld-accent);
  }
  .section-title sfx-icon {
    color: var(--sfx-ld-icon);
    transition: transform 150ms;
  }
  .section-title [aria-expanded='true'] sfx-icon {
    transform: rotate(180deg);
  }
  tbody .section-row,
  tbody .section-row:hover {
    background: none;
    cursor: default;
  }
  .section-row td {
    padding: 12px 0 4px;
  }
  .section-row .section-title {
    margin: 0 0 0 -4px;
  }
  .grid.folders {
    margin-bottom: 24px;
  }
  .folder-item {
    position: relative;
    display: flex;
    min-width: 0;
  }
  .folder-card {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    min-width: 0;
    padding: 0;
    border: none;
    border-radius: 12px;
    background: none;
    text-align: left;
    line-height: 20px;
    filter: drop-shadow(0 1px 2px rgba(29, 37, 48, 0.05));
    transition: filter 0.15s;
  }
  .folder-card:hover {
    background: none;
    filter: drop-shadow(0 4px 8px rgba(29, 37, 48, 0.14));
  }
  .folder-card:focus-visible {
    outline: 2px solid var(--sfx-ld-accent);
    outline-offset: 2px;
  }
  .folder-tab {
    fill: var(--sfx-folder-bg, oklch(92.86% 0.009 247.92));
  }
  .folder-tab {
    flex: none;
    width: 49.64%;
    height: 36px; /* a 30px tab, plus 6px behind the body */
    margin-bottom: -6px;
  }
  .folder-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    padding: 12px;
    border-radius: 0 12px 12px 12px;
    background: var(--sfx-folder-bg, oklch(92.86% 0.009 247.92));
  }
  .covers {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    aspect-ratio: 264 / 148.25;
    overflow: hidden;
    border-radius: 6px;
    background: var(--sfx-muted, oklch(0.974 0.006 239.819));
  }
  .covers:has(img) {
    background: none;
  }
  .folder-empty {
    height: 54%;
    fill: var(--sfx-input, oklch(0.871 0.016 241.798));
  }
  .covers-side {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: inherit;
    min-width: 0;
    height: 100%;
  }
  .cover {
    flex: 1;
    display: block;
    min-width: 0;
    min-height: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
    background: var(--sfx-muted, oklch(0.974 0.006 239.819));
  }
  .cover.icon-fallback {
    object-fit: contain;
    padding: 8px;
    background: var(--sfx-ld-bg);
  }
  .folder-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .folder-card .name {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .folder-card .counts {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    min-height: 16px;
    overflow: hidden;
    font-size: 12px;
    line-height: 16px;
    color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
  }
  .grid.folders.rows {
    gap: 8px 16px;
  }
  .folder-chip {
    flex: 1;
    gap: 8px;
    min-width: 0;
    height: 40px;
    padding: 0 12px;
    border-radius: 8px;
    background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    text-align: left;
    line-height: 20px;
  }
  .folder-chip:hover {
    border-color: var(--sfx-input, oklch(0.871 0.016 241.798));
    background: var(--sfx-muted, oklch(0.974 0.006 239.819));
  }
  .folder-chip:focus-visible {
    outline: 2px solid var(--sfx-ld-accent);
    outline-offset: 2px;
  }
  .folder-chip sfx-icon {
    flex: none;
    color: var(--sfx-ld-muted);
  }
  .folder-chip .name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .folder-chip .count {
    color: var(--sfx-secondary-foreground, oklch(53.03% 0.039 249.89));
  }
  /* A name edited in place. The field reaches 5px past the name on each side, so the text
     itself stays where it was. */
  .name-field {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    min-height: 1lh; /* as tall as the name it replaces */
    font-weight: 400;
  }
  .name-field input {
    box-sizing: border-box;
    width: calc(100% + 10px);
    height: 24px;
    margin: -2px -5px;
    padding: 0 4px;
    border: 1px solid var(--sfx-ld-accent);
    border-radius: 6px;
    background: var(--sfx-ld-bg);
    color: var(--sfx-ld-fg);
    font: inherit;
    line-height: 20px;
    outline: none;
  }
  .name-field input:disabled {
    opacity: 0.6;
  }
  .name-field input[aria-invalid='true'] {
    border-color: var(--sfx-ld-danger);
  }
  .name-error {
    margin-top: 6px;
    color: var(--sfx-ld-danger);
    font-size: 12px;
    line-height: 16px;
    white-space: normal;
  }

  /* The same card at the size of a list row's preview. */
  .folder-thumb {
    display: flex;
    flex-direction: column;
    width: var(--list-thumb-w);
    height: var(--list-thumb-h);
  }
  .folder-thumb .folder-tab {
    height: 14.4px; /* a 12px tab, plus 2.4px behind the body */
    margin-bottom: -2.4px;
  }
  .folder-thumb .folder-body {
    min-height: 0;
    padding: 5px;
    border-radius: 0 6px 6px 6px;
  }
  .folder-thumb .covers {
    flex: 1;
    min-height: 0;
    gap: 3px;
    aspect-ratio: auto;
    border-radius: 2px;
  }
  .folder-thumb .cover {
    border-radius: 2px;
  }
  .folder-thumb .cover.icon-fallback {
    padding: 4px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(var(--card, 216px), 100%), 1fr));
    gap: 16px;
    align-content: start;
  }
  .card {
    position: relative;
    border: 1px solid var(--sfx-ld-border);
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    background: var(--sfx-ld-bg);
    transition:
      box-shadow 0.12s,
      border-color 0.12s;
  }
  .card:hover {
    border-color: var(--sfx-ld-muted);
  }
  .card.selected {
    border-color: var(--sfx-ld-accent);
    box-shadow: 0 0 0 1px var(--sfx-ld-accent);
  }
  /* selection checkbox — top-left circle, mirrors the favourite star */
  /* positioning wrapper for the square <sfx-checkbox> selection control */
  .select-box {
    position: absolute;
    top: 6px;
    left: 6px;
    z-index: 1;
    opacity: 0;
    transition: opacity 0.12s;
  }
  .card:hover .select-box,
  .card.selecting .select-box,
  .card.selected .select-box {
    opacity: 1;
  }
  /* The Hub's media ratio, with the whole picture inside it: cropping cuts heads off portraits. */
  .card .thumb {
    aspect-ratio: 288 / 159.21;
    width: 100%;
    object-fit: contain;
    display: block;
    background: var(--sfx-ld-bg);
  }
  /* About 70px on a medium card, as in asset-picker, so its label can be read. */
  .card .thumb.icon-fallback {
    object-fit: scale-down;
    padding: 12%;
  }
  /* The Hub's marks on a video: a 36px play badge and the length in the corner. */
  .media {
    position: relative;
  }
  .play-badge {
    position: absolute;
    inset: 0;
    margin: auto;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(79, 98, 118, 0.7);
    pointer-events: none;
  }
  .play-badge svg {
    width: 18px;
    height: 18px;
    fill: #fff;
    transform: translateX(1px); /* a triangle's weight sits left of its centre */
  }
  .duration {
    position: absolute;
    bottom: 6px;
    left: 6px;
    padding: 2px 4px;
    border-radius: 2px;
    background: rgba(79, 98, 118, 0.7);
    color: #fff;
    font-size: 11px;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
  }
  .thumb-cell .duration {
    bottom: 4px;
    left: 4px;
  }
  .card .meta {
    padding: 6px 8px;
    background: var(--sfx-muted);
    font-size: 14px;
  }
  /* The Hub's place, size and grey for the lock: at the end of the line with the file size. */
  .card .meta .sub-line {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 2px;
  }
  .private-mark {
    display: flex;
    flex: none;
    color: var(--sfx-ld-icon);
  }
  .card .meta .name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .card .meta .sub {
    flex: 1;
    min-width: 0;
    color: var(--sfx-ld-muted);
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* top-right card hover actions (download · favourite) */
  .card-actions {
    position: absolute;
    top: 6px;
    right: 6px;
    display: flex;
    gap: 6px;
  }
  /* The Hub's card button: a 32px white square with 6px corners, 28px on small cards. */
  .card-btn {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    padding: 0; /* override global button padding that pushed the glyph off-centre */
    gap: 0;
    border-radius: 6px;
    background: var(--sfx-ld-bg);
    box-shadow: var(--card-btn-shadow);
    border: none;
    color: var(--sfx-ld-muted);
    cursor: pointer;
    opacity: 0;
    transition:
      opacity 0.12s,
      background 0.12s;
  }
  .card-btn:hover {
    background: var(--sfx-ld-hover);
  }
  .grid.small .card-btn {
    width: 28px;
    height: 28px;
  }
  /* Download is the main action of the card, so it is filled. */
  .card-btn.primary,
  .card-btn.primary:hover {
    background: var(--sfx-ld-accent);
    color: #fff;
  }
  .card-btn.primary:hover {
    background: color-mix(in oklab, var(--sfx-ld-accent) 85%, #fff);
  }
  /* Solid, so a disabled button reads on any picture; shown on hover as the others. */
  .card-btn[aria-disabled='true'] {
    opacity: 0;
  }
  .card-btn.primary[aria-disabled='true'] {
    background: color-mix(in oklab, var(--sfx-ld-accent) 50%, #fff);
  }
  .card:hover .card-btn,
  .card:is(:focus-visible, :has(:focus-visible)) .card-btn,
  .card-btn.star.on {
    opacity: 1;
  }
  .card-btn.star.on {
    color: #f59e0b;
  }

  /* ── list ────────────────────────────────────────────────────────────── */
  .list {
    container-type: inline-size;
  }
  /* Row previews are the Hub's 117 x 78, and two thirds of that in a narrow widget. */
  table,
  .skeleton-row {
    --list-thumb-w: 117px;
    --list-thumb-h: 78px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }
  .layout.narrow :is(table, .skeleton-row) {
    --list-thumb-w: 78px;
    --list-thumb-h: 52px;
  }
  /* Set widths, so the columns stay put whatever the rows hold, or while they load. */
  thead th {
    box-sizing: content-box;
  }
  .thumb-col {
    min-width: var(--list-thumb-w);
  }
  thead th:nth-child(3) {
    width: 100%;
  }
  thead th:nth-child(4) {
    min-width: 44px;
  }
  thead th:nth-child(5) {
    min-width: 72px;
  }
  thead th:nth-child(6) {
    min-width: 84px;
  }
  thead th {
    text-align: left;
    padding: 8px 10px;
    color: var(--sfx-ld-muted);
    font-weight: 600;
    /* a collapsed border scrolls away with the rows; a shadow stays with the header */
    box-shadow: inset 0 -1px 0 var(--sfx-ld-border);
    position: sticky;
    top: -12px; /* cancels .content's padding, so rows can't show above the header */
    z-index: 1;
    background: var(--sfx-ld-bg);
    cursor: pointer;
    white-space: nowrap;
  }
  thead th.nosort {
    cursor: default;
  }
  tbody tr {
    cursor: pointer;
    border-bottom: 1px solid var(--sfx-ld-border);
  }
  tbody tr:hover {
    background: var(--sfx-ld-hover);
  }
  tbody tr[aria-selected='true'] {
    background: var(--sfx-ld-accent-soft);
  }
  td {
    padding: 12px 10px;
    vertical-align: middle;
  }
  /* Out of the text line, whose baseline would push the box off the row's centre. */
  th sfx-checkbox,
  td sfx-checkbox {
    display: flex;
    width: fit-content;
  }
  td.thumb-cell img,
  td.thumb-cell .ph {
    box-sizing: border-box;
    width: var(--list-thumb-w);
    height: var(--list-thumb-h);
    border: 1px solid var(--sfx-ld-border);
    border-radius: 6px;
    object-fit: contain;
    background: var(--sfx-muted, oklch(0.974 0.006 239.819));
    display: grid;
    place-items: center;
    font-size: 9px;
    color: var(--sfx-ld-muted);
  }
  td.thumb-cell img.icon-fallback {
    object-fit: contain;
    padding: 12px;
  }
  td.name-cell {
    font-weight: 500;
    width: 100%; /* takes what the other columns leave, and is cut rather than widen the table */
    max-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* The lock follows the name, so the names stay in line. */
  .name-cell .name-line {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .name-cell .name {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* The field's edges reach past the name. */
  td.name-cell:has(.name-field) {
    overflow: visible;
  }
  td.muted {
    color: var(--sfx-ld-muted);
    white-space: nowrap;
  }
  /* Too narrow for every column: drop Type, then Modified, then Size and the row's buttons. */
  @container (max-width: 720px) {
    :is(th, td):nth-child(4) {
      display: none;
    }
  }
  @container (max-width: 600px) {
    :is(th, td):nth-child(6) {
      display: none;
    }
  }
  @container (max-width: 440px) {
    :is(th, td):nth-child(5) {
      display: none;
    }
    /* The row's buttons are in the preview too; the names need their room. */
    :is(th, td):nth-child(7) {
      display: none;
    }
    thead th,
    td {
      padding-inline: 6px;
    }
  }
  .sort-ind {
    font-size: 10px;
    margin-left: 4px;
  }

  /* ── preview lightbox ────────────────────────────────────────────────── */
  .lightbox {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    grid-template: 56px minmax(0, 1fr) / minmax(0, 1fr) auto auto;
    background: var(--sfx-muted);
  }
  .lightbox:focus,
  .lb-stage:focus {
    outline: none; /* focused by script only, to keep the keyboard inside */
  }
  .lb-stage {
    flex: 1;
    min-width: 0;
    min-height: 0;
    position: relative;
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    place-items: center;
    padding: 32px;
    overflow: hidden;
    background: var(--sfx-muted);
  }
  .lb-stage.zoomable {
    padding-bottom: 72px; /* room for the zoom */
  }
  .lb-stage .hero {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: var(--sfx-radius-sm);
    color: var(--sfx-foreground);
  }
  /* Checkerboard, same as asset-picker's: visible only through transparent pixels. */
  .lb-stage img.hero {
    background: conic-gradient(
        var(--sfx-chess-a, #f0f0f0) 25%,
        var(--sfx-chess-b, #fff) 25% 50%,
        var(--sfx-chess-a, #f0f0f0) 50% 75%,
        var(--sfx-chess-b, #fff) 75%
      )
      0 0 / 16px 16px;
  }
  .lb-stage.zoomed img.hero {
    cursor: grab;
    touch-action: none;
  }
  .lb-stage.zoomed img.hero:active {
    cursor: grabbing;
  }
  .lb-stage video.hero {
    background: #000;
    width: auto;
  }
  .lb-stage iframe.hero {
    width: min(960px, 100%);
    height: 100%;
    border: none;
    background: #fff;
  }
  .lb-stage ld-model-viewer.hero {
    --ld-viewer-bar-bottom: -12px; /* 20px above the stage's edge, as .lb-zoom */
    width: min(960px, 100%);
    height: 100%;
  }
  /* Below the arrows (z-index 2), so browsing on doesn't have to wait for the file. */
  .lb-loading {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: grid;
    place-items: center;
    background: inherit;
    pointer-events: none;
  }
  .lb-zoom {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 2px;
    border-radius: var(--sfx-radius-sm);
    background: var(--sfx-background);
    color: var(--sfx-foreground);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }
  .lb-zoom button {
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: none;
    border-radius: 4px; /* the corners of the box, less its 2px padding */
    background: none;
    font-size: 16px;
    line-height: 1;
  }
  .lb-zoom button:hover {
    background: var(--sfx-muted);
  }
  .lb-zoom button[aria-disabled='true'] {
    opacity: 0.3;
    cursor: default;
    background: none;
  }
  .lb-zoom .pct {
    min-width: 44px;
    text-align: center;
    font-size: var(--sfx-font-size-sm);
    font-variant-numeric: tabular-nums;
    user-select: none;
  }
  .lb-fs-close {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 3;
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    border-radius: var(--sfx-radius-sm);
  }
  .lb-stage .hero-audio {
    background: var(--sfx-ld-bg);
    padding: 28px;
    min-width: min(440px, 80vw);
  }
  .lb-stage .hero-audio audio {
    width: 100%;
  }
  .lb-stage .hero-icon {
    background: var(--sfx-ld-bg-alt);
    padding: 56px;
    display: grid;
    place-items: center;
  }
  .lb-stage img.hero.icon-fallback {
    width: 96px;
    background: none;
  }
  .lb-stage .hero-icon img {
    width: 96px;
  }
  .lb-stage .hero-problem {
    gap: 24px;
    padding: 40px;
    background: none;
    text-align: center;
  }
  .lb-stage:fullscreen .hero-problem p {
    color: #fff;
  }
  .lb-stage .hero-problem img {
    width: 128px;
  }
  /* Sized for the big empty stage, as the Hub's full-page messages. */
  .hero-problem p {
    max-width: 400px;
    margin: 0;
    font-size: 16px;
    color: var(--sfx-ld-muted);
  }
  .hero-problem .title {
    margin-bottom: 4px;
    color: var(--sfx-foreground);
    font-size: 20px;
    font-weight: 600;
  }
  /* The Hub's lock for a private file. No file-type icon: it reads as a problem with the format. */
  .hero-problem sfx-icon {
    color: var(--sfx-ld-icon);
  }
  /* On the <sfx-tooltip> wrapper, not the button: the wrapper is position: relative by
     default, so an absolute button inside it would anchor to the wrapper, not the stage. */
  .lb-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
  }
  .lb-nav.prev {
    left: 16px;
  }
  .lb-nav.next {
    right: 16px;
  }
  /* Size and colours of asset-picker's preview arrows, corners of the portals' ones. */
  .lb-nav button {
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    border-radius: var(--sfx-radius-sm);
    background: var(--sfx-background);
    color: var(--sfx-foreground);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }
  .lb-nav button:hover {
    background: var(--sfx-muted);
  }
  /* Fullscreen: black stage, translucent dark controls (sizes as in the uploader's fullscreen
     view). The tint is dark grey, not white, so the icons stay readable on a light photo. The
     padding keeps the controls off the file at 100%. */
  .lb-stage:fullscreen {
    padding: 72px 84px;
    background: #000;
  }
  .lb-stage.zoomable:fullscreen:not(.zoomed) img.hero {
    cursor: zoom-in;
  }
  .lb-stage:fullscreen ld-model-viewer.hero {
    --ld-viewer-bar-bottom: -52px;
    --ld-viewer-bar-bg: rgba(50, 50, 50, 0.75);
    --ld-viewer-bar-fg: #fff;
    --ld-viewer-bar-shadow: none;
    --ld-viewer-bar-hover: rgba(255, 255, 255, 0.15);
    --ld-viewer-bar-focus: #fff;
    width: 100%;
  }
  .lb-stage:fullscreen .lb-nav.prev {
    left: 20px;
  }
  .lb-stage:fullscreen .lb-nav.next {
    right: 20px;
  }
  .lb-stage:fullscreen .lb-nav button,
  .lb-stage:fullscreen .lb-zoom,
  .lb-fs-close {
    background: rgba(50, 50, 50, 0.75);
    color: #fff;
    box-shadow: none;
  }
  .lb-stage:fullscreen .lb-nav button {
    width: 44px;
    height: 44px;
  }
  .lb-stage:fullscreen .lb-nav button:hover,
  .lb-fs-close:hover {
    background: rgba(90, 90, 90, 0.85);
  }
  .lb-stage:fullscreen .lb-nav button[aria-disabled='true'] {
    opacity: 0.3;
    cursor: default;
    background: rgba(50, 50, 50, 0.75);
  }
  .lb-stage:fullscreen .lb-zoom button {
    color: inherit;
  }
  .lb-stage:fullscreen .lb-zoom button:not([aria-disabled='true']):hover {
    background: rgba(255, 255, 255, 0.15);
  }
  .lb-stage:fullscreen button:focus-visible {
    outline-color: #fff;
  }
  @media (max-width: 760px) {
    .lb-stage:fullscreen {
      padding: 72px 16px;
    }
  }
  .lb-side {
    width: var(--sfx-ld-preview-w, 460px);
    max-width: calc(100vw - 400px);
    background: var(--sfx-ld-bg);
    display: flex;
    flex-direction: column;
  }
  /* As in the portals' preview: a 12px strip to grab over the panel's edge, whose line turns into
     a thicker accent one while hovered, focused or dragged. */
  .preview-divider {
    position: relative;
    z-index: 1;
    width: 12px;
    margin-right: -12px;
    cursor: col-resize;
    touch-action: none;
  }
  .preview-divider:focus {
    outline: none;
  }
  .preview-divider::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: 1px;
    background: var(--sfx-border);
    transition:
      width 0.15s,
      background-color 0.15s;
  }
  .preview-divider:hover::before,
  .preview-divider:focus-visible::before,
  .preview-divider.active::before {
    width: 3px;
    background: var(--sfx-ld-accent);
  }
  .lb-bar {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 16px;
    min-width: 0;
    padding: 0 16px;
    border-bottom: 1px solid var(--sfx-border);
    background: var(--sfx-ld-bg);
  }
  .lb-name {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }
  .lb-name .title {
    font-size: 16px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .lb-name .name-field {
    max-width: 480px;
  }
  .lb-actions,
  .lb-window {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .lb-actions {
    gap: 8px;
  }
  .lb-fav {
    box-sizing: border-box;
    height: 32px;
    padding: 0 10px;
  }
  .btn.lb-fav[aria-pressed='true'] > sfx-icon {
    color: #f59e0b;
  }
  .lb-window {
    margin-right: -9px; /* the cross, not its button, is in line with the chevron below */
    padding-left: 12px;
    border-left: 1px solid var(--sfx-border);
  }
  .lb-actions .row-menu {
    margin: 0;
  }
  .lb-actions .row-menu > summary {
    width: 32px;
    height: 32px;
    padding: 0;
    color: var(--sfx-ld-icon);
    opacity: 1;
  }
  .lb-actions .row-menu > summary:hover,
  .lb-actions .row-menu[open] > summary {
    background: var(--sfx-ld-hover);
    color: var(--sfx-ld-fg);
  }
  .lb-side-body {
    flex: 1;
    overflow: auto;
    --sfx-asset-info-inset: 16px;
    --sfx-muted-foreground: var(--sfx-ld-icon); /* labels and chevron, as in Asset Picker */
  }
  .lb-side-body sfx-asset-info {
    font-size: 14px;
  }
  /* The file-info list now renders inside the shared <sfx-asset-info> element
     (@scaleflex/dam-ui); its layout/typography live in that component. */
  .lb-footer {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--sfx-ld-border);
  }
  .lb-footer button {
    justify-content: center;
  }
  .split-btn {
    display: flex;
  }
  .split-btn > .primary {
    flex: 1;
  }
  .split-btn > .primary:not(:last-child) {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  /* Not a direct child: a tooltip wraps it. */
  .split-btn .btn.split-more {
    flex: 0 0 auto;
    padding: 0 8px;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    border-left: 1px solid rgba(255, 255, 255, 0.35);
  }
  @media (max-width: 760px) {
    .lightbox {
      grid-template: 56px minmax(0, 1fr) auto / minmax(0, 1fr);
    }
    /* Room for the name: the star alone. */
    .lb-fav {
      width: 32px;
      padding: 0;
      justify-content: center;
    }
    .lb-fav span {
      display: none;
    }
    .preview-divider {
      display: none;
    }
    .lb-side {
      width: auto;
      max-width: none;
      max-height: 46dvh;
      border-top: 1px solid var(--sfx-border);
    }
  }

  /* ── narrow widget: sidebar becomes an off-canvas drawer (see layout.controller.ts) ── */
  .layout.narrow .sidebar {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 60; /* above the toolbar's popovers (50) */
    width: min(300px, 84%);
    visibility: hidden; /* keeps the closed drawer out of the tab order */
    transform: translateX(-100%);
    transition:
      transform 0.22s ease,
      visibility 0s 0.22s;
  }
  .layout.narrow.nav-open .sidebar {
    visibility: visible;
    transform: none;
    transition: transform 0.22s ease;
    box-shadow: 6px 0 28px rgba(0, 0, 0, 0.22);
  }
  .layout.narrow .sidebar-resizer {
    display: none;
  }
  .layout.narrow.nav-open .nav-backdrop {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 55;
    background: rgba(17, 24, 39, 0.42);
  }
  @media (prefers-reduced-motion: reduce) {
    .layout.narrow .sidebar,
    .layout.narrow.nav-open .sidebar {
      transition: none;
    }
  }

  /* ── modal overlay (dialogs, move picker, upload) ────────────────────────── */
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(17, 24, 39, 0.5);
    display: grid;
    place-items: center;
    z-index: 1100; /* above the preview lightbox (1000) so modals layer over it reliably */
    padding: 24px;
  }
  .overlay .dialog {
    display: flex;
    flex-direction: column;
    background: var(--sfx-ld-bg);
    color: var(--sfx-ld-fg);
    border-radius: 12px;
    width: min(560px, 100%);
    max-height: calc(100vh - 48px);
    overflow: hidden;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
  }
  .overlay .dialog header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--sfx-ld-border);
    font-weight: 600;
    font-size: 15px;
  }
  .overlay .dialog .pad {
    padding: 16px;
    overflow: auto;
  }
  /* dialog footer — the base rule the prompt/confirm/upload actions rows rely on */
  .overlay .dialog .actions {
    display: grid;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--sfx-ld-border);
  }
  .overlay .dialog.prompt {
    width: min(440px, 100%);
  }
  /* Upload runs the embedded uploader in MODAL mode — it renders its own
     full-viewport backdrop, chrome, close button and minimize-to-background pill,
     so light-dam no longer frames it (only the load-error fallback uses .overlay). */

  /* ── download / embed options modal (body lives in the <sfx-dialog> slot) ──── */
  /* The portals' Options window: 14px labels, 40px controls with 16px text. */
  .dl-dialog {
    --sfx-dialog-max-width: 448px;
    --sfx-dialog-title-weight: 400;
  }
  .dl-body {
    display: flex;
    flex-direction: column;
    gap: 16px;
    container-type: inline-size;
  }
  .dl-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }
  .dl-field > label,
  .dl-label {
    font-size: 14px;
    line-height: 20px;
    color: var(--sfx-secondary-foreground);
  }
  .dl-field sfx-radio-group {
    --sfx-radio-size: 20px;
    --sfx-radio-dot-size: 12px;
    --sfx-radio-checked-border: var(--sfx-input);
    flex-wrap: wrap;
    gap: 4px 16px;
  }
  .dl-quality {
    --sfx-dropdown-height: 40px;
    --sfx-dropdown-padding: 16px;
    --sfx-font-size-sm: 16px;
  }
  .dl-dims {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: end;
    gap: 8px;
  }
  .suffix-input {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 0 12px 0 16px;
    border: 1px solid var(--sfx-input);
    border-radius: 6px;
    background: var(--sfx-ld-bg);
  }
  .suffix-input:focus-within {
    border-color: var(--sfx-ld-accent);
  }
  .suffix-input input {
    width: 100%;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: var(--sfx-ld-fg);
    font: inherit;
    font-size: 16px;
    appearance: textfield;
  }
  .suffix-input input::-webkit-inner-spin-button {
    display: none;
  }
  .suffix-input input::placeholder {
    color: var(--sfx-ld-icon);
  }
  .suffix-input span {
    color: var(--sfx-secondary-foreground);
    font-size: 14px;
  }
  .dl-dims .lock {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    margin-bottom: 2px;
    padding: 0;
    border: none;
    background: none;
    color: var(--sfx-ld-icon);
  }
  .dl-dims .lock:hover {
    color: var(--sfx-secondary-foreground);
  }
  .dl-presets {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: -8px;
  }
  .dl-presets .link {
    padding: 0;
    border: none;
    background: none;
    color: var(--sfx-ld-accent);
    font-size: 16px;
    line-height: 24px;
  }
  .dl-presets .link[aria-pressed='true'] {
    font-weight: 700;
  }
  .dl-presets .short {
    display: none;
  }
  @container (max-width: 384px) {
    .dl-presets .long {
      display: none;
    }
    .dl-presets .short {
      display: inline;
    }
  }
  .dl-info {
    display: grid;
    color: var(--sfx-ld-icon);
  }
  .dl-footer {
    display: flex;
    gap: 12px;
    margin-top: 24px;
  }
  .dl-footer button {
    flex: 1;
    justify-content: center;
    gap: 8px;
    height: 40px;
    padding: 0 8px;
    font-size: 16px;
    font-weight: 500;
  }
  .dl-footer button:not(.primary) {
    border-color: var(--sfx-input);
    color: var(--sfx-secondary-foreground);
  }

  /* list row hover actions (download · favourite) */
  .row-actions {
    white-space: nowrap;
    text-align: right;
  }
  tbody tr .row-actions button {
    opacity: 0;
  }
  tbody tr:hover .row-actions button,
  tbody tr:is(:focus-visible, :has(:focus-visible)) .row-actions button,
  .row-actions button[aria-pressed='true'] {
    opacity: 1;
  }
  /* One step darker: the hovered row already has the usual hover colour. */
  .row-actions button:hover {
    background: var(--sfx-ld-border);
  }
  .row-actions button[aria-disabled='true'] sfx-icon {
    opacity: 0.4;
  }
  .row-actions button.ghost[aria-pressed='true'] {
    color: #f59e0b;
  }
  /* move picker — tree body + destination line live in the <sfx-dialog> slot */
  .picker-body {
    margin-top: 24px;
    max-height: 340px;
    overflow: auto;
  }
  .dest {
    font-size: 12px;
    color: var(--sfx-ld-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .dest-denied {
    margin: 6px 0 0;
    font-size: 14px;
    color: var(--sfx-ld-danger);
  }
  .dest-denied:empty {
    display: none;
  }
  .dest strong {
    font-weight: 500;
    color: var(--sfx-ld-fg);
  }
  .overlay .dialog input[type='text'] {
    width: 100%;
    font: inherit;
    padding: 8px 10px;
    border: 1px solid var(--sfx-ld-border);
    border-radius: 6px;
    color: var(--sfx-ld-fg);
    background: var(--sfx-ld-bg);
  }
  .overlay .dialog input[type='text']:focus-visible {
    outline: 2px solid var(--sfx-ld-accent);
    outline-offset: -1px;
    border-color: var(--sfx-ld-accent);
  }

  /* The Hub's dialog: 18px medium title, 40px buttons with 16px text. */
  sfx-dialog {
    --sfx-dialog-close-color: var(--sfx-ld-icon);
    --sfx-dialog-title-size: 18px;
    --sfx-dialog-title-weight: 500;
    --sfx-dialog-title-line-height: 28px;
    --sfx-dialog-button-height: 40px;
    --sfx-dialog-button-font-size: 16px;
    --sfx-dialog-button-border: var(--sfx-input);
    --sfx-dialog-button-color: var(--sfx-secondary-foreground);
  }

  sfx-dialog[kind='prompt'] {
    --sfx-dialog-title-gap: 16px;
  }

  .usage-note {
    margin: 12px 0 0;
    font-size: 14px;
    line-height: 20px;
  }
  .usage-note--muted {
    text-align: center;
    color: var(--sfx-ld-muted);
  }
  /* The Hub's warning alert: pale amber, icon on the left. */
  .usage-note--warning {
    position: relative;
    padding: 12px 16px 12px 44px;
    border: 1px solid color-mix(in oklab, var(--sfx-ld-warning) 5%, transparent);
    border-radius: var(--sfx-ld-radius);
    background: color-mix(in oklab, var(--sfx-ld-warning) 5%, transparent);
    color: var(--sfx-ld-warning-text);
  }
  .usage-icon {
    position: absolute;
    top: 12px;
    left: 12px;
    width: 20px;
    height: 20px;
  }
  .usage-portals {
    font-size: 12px;
    line-height: 16px;
    color: var(--sfx-ld-muted);
  }
  .dialog-icon {
    display: grid;
    place-items: center;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    background: color-mix(in oklab, var(--sfx-ld-accent) 12%, transparent);
    color: var(--sfx-ld-accent);
  }
  .dialog-icon.danger {
    background: color-mix(in oklab, var(--sfx-ld-danger) 12%, transparent);
    color: var(--sfx-ld-danger);
  }
  .usage-note--warning p {
    margin: 0;
  }
  .usage-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 240px;
    margin: 12px 0 0;
    padding: 0;
    overflow-y: auto;
    list-style: none;
  }
  .usage-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .usage-thumb {
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 4px;
    object-fit: cover;
  }
  .delete-question {
    margin: 0;
    font-size: 16px;
    line-height: 24px;
    text-align: center;
    overflow-wrap: anywhere;
    color: var(--sfx-ld-fg);
  }
  .usage-note strong {
    font-weight: 500;
  }
  .usage-text > * {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .usage-folder {
    flex: none;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    color: var(--sfx-ld-muted);
  }
  .usage-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
`,Za={upload:!0,createFolder:!0,rename:!0,delete:!0,move:!0,folderActions:!1,favourites:!0};/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Qa}=rr,lo=t=>t,Ja=t=>t.strings===void 0,co=()=>document.createComment(""),Pe=(t,e,s)=>{var r;const o=t._$AA.parentNode,i=e===void 0?t._$AB:e._$AA;if(s===void 0){const n=o.insertBefore(co(),i),l=o.insertBefore(co(),i);s=new Qa(n,l,t,t.options)}else{const n=s._$AB.nextSibling,l=s._$AM,a=l!==t;if(a){let c;(r=s._$AQ)==null||r.call(s,t),s._$AM=t,s._$AP!==void 0&&(c=t._$AU)!==l._$AU&&s._$AP(c)}if(n!==i||a){let c=s._$AA;for(;c!==n;){const u=lo(c).nextSibling;lo(o).insertBefore(c,i),c=u}}}return s},re=(t,e,s=t)=>(t._$AI(e,s),t),el={},gi=(t,e=el)=>t._$AH=e,tl=t=>t._$AH,Ft=t=>{t._$AR(),t._$AA.remove()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ho=(t,e,s)=>{const o=new Map;for(let i=e;i<=s;i++)o.set(t[i],i);return o},W=xt(class extends wt{constructor(t){if(super(t),t.type!==ds.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let o;s===void 0?s=e:e!==void 0&&(o=e);const i=[],r=[];let n=0;for(const l of t)i[n]=o?o(l,n):n,r[n]=s(l,n),n++;return{values:r,keys:i}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,o]){const i=tl(t),{values:r,keys:n}=this.dt(e,s,o);if(!Array.isArray(i))return this.ut=n,r;const l=this.ut??(this.ut=[]),a=[];let c,u,p=0,f=i.length-1,v=0,m=r.length-1;for(;p<=f&&v<=m;)if(i[p]===null)p++;else if(i[f]===null)f--;else if(l[p]===n[v])a[v]=re(i[p],r[v]),p++,v++;else if(l[f]===n[m])a[m]=re(i[f],r[m]),f--,m--;else if(l[p]===n[m])a[m]=re(i[p],r[m]),Pe(t,a[m+1],i[p]),p++,m--;else if(l[f]===n[v])a[v]=re(i[f],r[v]),Pe(t,i[p],i[f]),f--,v++;else if(c===void 0&&(c=ho(n,v,m),u=ho(l,p,f)),c.has(l[p]))if(c.has(l[f])){const w=u.get(n[v]),k=w!==void 0?i[w]:null;if(k===null){const O=Pe(t,i[p]);re(O,r[v]),a[v]=O}else a[v]=re(k,r[v]),Pe(t,i[p],k),i[w]=null;v++}else Ft(i[f]),f--;else Ft(i[p]),p++;for(;v<=m;){const w=Pe(t,a[m+1]);re(w,r[v]),a[v++]=w}for(;p<=f;){const w=i[p++];w!==null&&Ft(w)}return this.ut=n,gi(t,a),U}});function K(t){return e=>{e.target===e.currentTarget&&(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),t())}}const ct=t=>t.split("/").filter(Boolean),_t=t=>ct(t).pop()??"Home";function gs(t,e){const s=ct(t),o=ct(e);return s.every((i,r)=>i===o[r])?o.slice(s.length):o}const Kt=(t,e)=>`/${[...ct(t),...e].join("/")}`,sl=(t,e)=>mi(t,e).join(" / "),mi=(t,e)=>[_t(t),...gs(t,e)],L="You don’t have permission to do this here",vi=(t,e)=>!!t&&!t.includes(e),ye=(t,e,s)=>vi(t.folderPermissions[e],s),ol=(t,e,s)=>vi(t.filePermissions[e],s),bi=({assets:t,selection:e})=>[...new Set(t.filter(s=>e.has(s.uuid)).map(s=>s.folder))],uo=(t,e)=>bi(t).some(s=>ye(t,s,e));function il(t,e){var o;const s=t.currentTarget.closest("details.row-menu");s==null||s.removeAttribute("open"),(o=s==null?void 0:s.querySelector("summary"))==null||o.focus({preventScroll:!0}),e()}function rl(t,e){const s=t.currentTarget;if(!s.open)return;const o=s.querySelector("summary"),i=s.querySelector(".row-menu-list");if(!o||!i)return;const r=o.getBoundingClientRect(),n=i.offsetHeight,a=r.bottom+4+n<=window.innerHeight?r.bottom+2:r.top-n-2,c=e==="start"?r.left:r.right-i.offsetWidth;fi(i,c,a)}function xi(t,e,{tip:s=e,align:o="end",onOpen:i}={}){return d`<details
    class="row-menu"
    name="sfx-ld-row-menu"
    @click=${r=>r.stopPropagation()}
    @toggle=${r=>{rl(r,o),r.currentTarget.open&&(i==null||i())}}
  >
    <summary class="ghost icon" aria-label=${e} data-tip=${s}>
      <sfx-icon name="more" .size=${16}></sfx-icon>
    </summary>
    <div class="row-menu-list" role="menu">
      ${t.map(r=>d`<button
            class="row-menu-item ${r.danger?"danger":""}"
            role="menuitem"
            aria-disabled=${r.deniedReason?"true":h}
            aria-description=${r.deniedReason??h}
            data-tip=${r.deniedReason??h}
            @click=${n=>!r.deniedReason&&il(n,r.run)}
          >
            <sfx-icon name=${r.icon} .size=${16}></sfx-icon><span>${r.label}</span>
          </button>`)}
    </div>
  </details>`}function nl(t,{uuid:e,name:s,path:o}){const{state:i,store:r,features:n,actions:l}=t;if(!n.folderActions)return h;const a=u=>ye(i,o,u)?L:void 0,c=[];return n.rename&&c.push({icon:"pencil",label:"Rename",deniedReason:a("DIR_RENAME"),run:()=>l.renameFolder(e,s,"tree")}),n.move&&c.push({icon:"move",label:"Move",deniedReason:a("DIR_MOVE"),run:()=>l.moveFolder(e,s)}),n.delete&&c.push({icon:"trash",label:"Delete",danger:!0,deniedReason:a("DIR_DELETE"),run:()=>l.deleteFolder(e,s)}),c.length?xi(c,"Folder actions",{onOpen:()=>void r.loadFolderPermissions(o)}):h}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Fe=(t,e)=>{var o;const s=t._$AN;if(s===void 0)return!1;for(const i of s)(o=i._$AO)==null||o.call(i,e,!1),Fe(i,e);return!0},ht=t=>{let e,s;do{if((e=t._$AM)===void 0)break;s=e._$AN,s.delete(t),t=e}while((s==null?void 0:s.size)===0)},wi=t=>{for(let e;e=t._$AM;t=e){let s=e._$AN;if(s===void 0)e._$AN=s=new Set;else if(s.has(t))break;s.add(t),dl(e)}};function al(t){this._$AN!==void 0?(ht(this),this._$AM=t,wi(this)):this._$AM=t}function ll(t,e=!1,s=0){const o=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0)if(e)if(Array.isArray(o))for(let r=s;r<o.length;r++)Fe(o[r],!1),ht(o[r]);else o!=null&&(Fe(o,!1),ht(o));else Fe(this,t)}const dl=t=>{t.type==ds.CHILD&&(t._$AP??(t._$AP=ll),t._$AQ??(t._$AQ=al))};class cl extends wt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,s,o){super._$AT(e,s,o),wi(this),this.isConnected=e._$AU}_$AO(e,s=!0){var o,i;e!==this.isConnected&&(this.isConnected=e,e?(o=this.reconnected)==null||o.call(this):(i=this.disconnected)==null||i.call(this)),s&&(Fe(this,e),ht(this))}setValue(e){if(Ja(this._$Ct))this._$Ct._$AI(e,this);else{const s=[...this._$Ct._$AH];s[this._$Ci]=e,this._$Ct._$AI(s,this,0)}}disconnected(){}reconnected(){}}const Rt=new WeakMap,hl=xt(class extends cl{render(t){return h}update(t,[e]){var o;const s=e!==this.G;return s&&this.rt(void 0),(s||this.lt!==this.ct)&&(this.G=e,this.ht=(o=t.options)==null?void 0:o.host,this.rt(this.ct=t.element)),h}rt(t){if(this.G!==void 0)if(this.isConnected||(t=void 0),typeof this.G=="function"){const e=this.ht??globalThis;let s=Rt.get(e);s===void 0&&(s=new WeakMap,Rt.set(e,s)),s.get(this.G)!==void 0&&this.G.call(this.ht,void 0),s.set(this.G,t),t!==void 0&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){var t,e;return typeof this.G=="function"?(t=Rt.get(this.ht??globalThis))==null?void 0:t.get(this.G):(e=this.G)==null?void 0:e.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),Yt=t=>{var e;return((e=/\.[a-z0-9]*[a-z][a-z0-9]*$/i.exec(t))==null?void 0:e[0])??""},ul=(t,e)=>t.length-(e?Yt(t).length:0)||t.length;function po(t,e,s){if(!s)return/[/%\\]/.test(e)?"Folder names can’t contain /, % or \\.":null;if(/[/%]/.test(e))return"File names can’t contain / or %.";const o=Yt(t);return o&&!Yt(e)?`Keep the file extension (${o}).`:null}const yi=({renaming:t},e,s)=>(t==null?void 0:t.uuid)===e&&t.place===s;function pl(t){if(!t)return;const e=t;queueMicrotask(()=>{e.focus(),e.setSelectionRange(0,ul(e.value,e.dataset.kind==="file"))})}function $i({renaming:t,actions:e}){if(!t)return h;const s=t.place==="preview";return d`<span class="name-field" @click=${o=>o.stopPropagation()}>
    <input
      type="text"
      autocomplete="off"
      spellcheck="false"
      aria-label=${s?"File name":"Folder name"}
      aria-invalid=${t.error?"true":"false"}
      data-kind=${s?"file":"folder"}
      value=${t.name}
      ?disabled=${t.saving??!1}
      ${hl(pl)}
      @blur=${o=>{const i=o.target;i.isConnected&&document.hasFocus()&&e.commitRename(i.value,!0)}}
      @keydown=${o=>{o.stopPropagation(),!o.isComposing&&(o.key==="Enter"&&e.commitRename(o.target.value),o.key==="Escape"&&e.cancelRename())}}
    />
    ${t.error?d`<span class="name-error" role="alert">${t.error}</span>`:h}
  </span>`}const fo=14;function It(t){return d`<div
    class="nav-item"
    role="button"
    tabindex="0"
    aria-current=${t.current?"true":"false"}
    @click=${t.onClick}
    @keydown=${K(t.onClick)}
  >
    ${t.content}
  </div>`}function ki(t,e,s){const{state:o,store:i}=t,r=e.path,n=o.expandedFolders.has(r),l=o.scope.type==="folder"&&o.scope.value===r,a=o.treeChildren[r];return d`<div role="group">
    <div
      class="tree-row"
      role="treeitem"
      aria-expanded=${n?"true":"false"}
      aria-current=${l?"true":"false"}
      style="padding-left:${s*fo}px"
    >
      <button
        class="tree-toggle"
        aria-label=${n?"Collapse":"Expand"}
        @click=${c=>{c.stopPropagation(),i.toggleFolder(r)}}
      >
        <span class="chev ${n?"open":""}"
          ><sfx-icon name="chevron-right" .size=${16}></sfx-icon
        ></span>
      </button>
      ${yi(t,e.uuid,"tree")?d`<div class="tree-label">
            <sfx-icon name="folder" .size=${16}></sfx-icon>${$i(t)}
          </div>`:d`<div
              class="tree-label"
              role="button"
              tabindex="0"
              data-renamed=${`tree:${e.uuid}`}
              @click=${()=>i.openFolder(r)}
              @keydown=${K(()=>i.openFolder(r))}
            >
              <sfx-icon name="folder" .size=${16}></sfx-icon
              ><span class="truncate">${e.name}</span>
            </div>
            ${nl(t,e)}`}
    </div>
    ${n?a!=null&&a.length?W(a,c=>c.path,c=>ki(t,c,s+1)):a?d`<div class="tree-empty" style="padding-left:${(s+1)*fo}px">
              No subfolders
            </div>`:h:h}
  </div>`}function fl(t){const{state:e,store:s,features:o}=t,{scope:i}=e,{root:r}=s,n=e.treeChildren[r]??[],l=r==="/"?e.favourites.size:0,a=i.type==="folder"&&(i.value??r)===r;return d`<aside class="sidebar">
    <h4>Library</h4>
    ${It({current:i.type==="all",onClick:()=>s.setScope({type:"all"}),content:d`<sfx-icon name="grid" .size=${16}></sfx-icon
        ><span class="truncate">All assets</span>`})}
    ${o.favourites?It({current:i.type==="favourites",onClick:()=>s.openFavourites(),content:d`<sfx-icon name="star" .size=${16}></sfx-icon
            ><span class="truncate">Favourites</span>

            <span class="count">${l||""}</span>`}):h}

    <h4>Folders</h4>
    <div role="tree">
      <div
        class="tree-row"
        role="treeitem"
        aria-current=${a?"true":"false"}
        style="padding-left:0"
      >
        <span class="tree-spacer"></span>
        <div
          class="tree-label"
          role="button"
          tabindex="0"
          @click=${()=>s.openFolder(r)}
          @keydown=${K(()=>s.openFolder(r))}
        >
          <sfx-icon name="folder" .size=${16}></sfx-icon
          ><span class="truncate">${_t(r)}</span>
        </div>
      </div>
      ${W(n,c=>c.path,c=>ki(t,c,1))}
    </div>

    ${e.labels.length?d`<h4>Labels</h4>
          ${e.labels.map(c=>It({current:i.type==="label"&&i.value===c.uuid,onClick:()=>s.openLabel(c.uuid),content:d`<span
                  class="swatch"
                  style=${`background:${c.color||"var(--sfx-ld-muted)"}`}
                ></span>
                <span class="truncate">${c.name}</span>
                <span class="count">${c.assets_count??""}</span>`}))}`:h}
  </aside>`}function ms({name:t,type:e}){var o;return(((o=/[^.]\.([a-z0-9]{1,5})$/i.exec(t))==null?void 0:o[1])??e).toUpperCase()}function gl(t){if(!t)return"";const e=o=>String(Math.floor(o)).padStart(2,"0"),s=Math.floor(t/3600);return`${s?`${s}:`:""}${e(t%3600/60)}:${e(t%60)}`}function ml(t,{fileSize:e=!0}={}){return[ms(t),t.width&&t.height?ai(t.width,t.height):"",t.size==null||!e?"":bt(t.size)].filter(Boolean).join(" · ")}function B(t,e){return tn(sn(t),{isPublic:e==null?void 0:e.isPublic})}const _i=t=>e=>{const s=e.target,o=_e();s.src!==t&&s.src!==o?(s.src=t,s.classList.add("icon-fallback")):s.src!==o&&(s.src=o)};function vs(t,e,s=""){const o=vt(ls(t),{},{thumbnailWidth:e}),i=B(o.thumbnailUrl,t),r=o.iconUrl;return d`<img
    class="thumb ${s} ${i?"":"icon-fallback"}"
    src=${i||r}
    alt=${t.name}
    loading="lazy"
    @error=${_i(r)}
  />`}function Ci(t,{badge:e=!0,length:s=!0}={}){if(t.type!=="video")return h;const o=s?gl(t.duration):"";return d`${e?d`<span class="play-badge" aria-hidden="true"
        ><svg viewBox="0 0 24 24">
          <path
            d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
          /></svg
      ></span>`:h}${o?d`<span class="duration">${o}</span>`:h}`}function go(t,e){const{file_uri_cdn:s,file_type:o,poster_url:i}=t,r=_e("",o),n=o!=null&&o.startsWith("video")?i:vt({name:"",mime:o,cdnUrl:s},{},{thumbnailWidth:e}).thumbnailUrl;return d`<img
    class="cover ${n?"":"icon-fallback"}"
    src=${n?B(n):r}
    alt=""
    loading="lazy"
    @error=${_i(r)}
  />`}const I="Not available for private files",D=t=>t.isPublic===!1;function Si(t){return D(t)?d`<span class="private-mark" role="img" aria-label="Private" data-tip="Private"
    ><sfx-icon name="lock" .size=${16}></sfx-icon
  ></span>`:h}const Ct={s:160,m:216,l:288};function vl(t){const{state:e,store:s,features:o,actions:i}=t,r=Ct[e.gridSize],n=e.selection.size>0,l=e.gridSize!=="s";return d`<div class="grid ${e.gridSize==="s"?"small":""}" style="--card:${r}px">
    ${W(e.assets,a=>a.uuid,a=>{const c=e.selection.has(a.uuid),u=e.favourites.has(a.uuid),p=f=>{f.shiftKey?s.selectRange(a.uuid):f.metaKey||f.ctrlKey?s.toggleSelect(a.uuid,!0):i.openPreview(a)};return d`<div
          class="card ${c?"selected":""} ${n?"selecting":""}"
          data-uuid=${a.uuid}
          role="button"
          tabindex="0"
          aria-label=${a.name}
          aria-selected=${c?"true":"false"}
          @click=${p}
          @keydown=${K(()=>i.openPreview(a))}
        >
          <span class="select-box" @click=${f=>f.stopPropagation()}>
            <sfx-checkbox
              ?checked=${c}
              aria-label=${c?"Deselect":"Select"}
              @sfx-toggle=${()=>s.toggleSelect(a.uuid,!0)}
            ></sfx-checkbox>
          </span>
          <div class="media">
            ${vs(a,r*2)} ${Ci(a,{length:e.gridSize!=="s"})}
          </div>
          <div class="card-actions">
            ${a.cdnUrl?d`<sfx-tooltip text=${D(a)?I:"Download"} floating
                  ><button
                    class="card-btn primary"
                    aria-label="Download"
                    aria-disabled=${D(a)?"true":h}
                    aria-description=${D(a)?I:h}
                    @click=${f=>{f.stopPropagation(),D(a)||i.download(a)}}
                  >
                    <sfx-icon name="download" .size=${16}></sfx-icon></button
                ></sfx-tooltip>`:h}
            ${o.favourites?d`<sfx-tooltip
                  text=${u?"Remove from favourites":"Add to favourites"}
                  floating
                  ><button
                    class="card-btn star ${u?"on":""}"
                    aria-pressed=${u?"true":"false"}
                    aria-label=${u?"Remove from favourites":"Add to favourites"}
                    @click=${f=>{f.stopPropagation(),i.toggleFavourite(a)}}
                  >
                    ${u?d`<sfx-icon name="star-filled" .size=${16}></sfx-icon>`:d`<sfx-icon name="star" .size=${16}></sfx-icon>`}
                  </button></sfx-tooltip
                >`:h}
          </div>
          <div class="meta">
            <div class="name" data-tip-cut>${a.name}</div>
            <div class="sub-line">
              <div class="sub">${ml(a,{fileSize:l})}</div>
              ${Si(a)}
            </div>
          </div>
        </div>`})}
  </div>`}const bl=Ct.s*2+16,Gt=t=>t.replace(/^\/+|\/+$/g,"");function St({state:t,store:e}){if(t.scope.type!=="folder"||t.searchQuery||e.activeFilterCount)return[];const s=Gt(e.currentFolderPath);return t.folders.filter(o=>Gt(o.parentPath??"/")===s)}const Ei=(t,e)=>`${t.toLocaleString()} ${e}${t===1?"":"s"}`;function Ai(t){return t.fileCount==null?[]:[`${t.fileCount.toLocaleString()} direct`,Ei(t.totalFileCount??t.fileCount,"total asset")]}const Xt=t=>t.totalFileCount??t.fileCount,Mi=t=>[t.name,...Ai(t)].join(", "),Pi=d`<svg
  class="folder-tab"
  viewBox="0 0 143 36"
  preserveAspectRatio="none"
  aria-hidden="true"
>
  <path d="M0 36V12Q0 0 12 0H117Q121 0 123 3.4L138 26.6Q140 30 143 30V36Z" />
</svg>`,xl=d`<svg class="folder-empty" viewBox="0 0 80 80" aria-hidden="true">
  <path
    d="M26.6666 36.6667C27.7811 36.6667 28.8218 37.2237 29.44 38.151L35.1171 46.6667H44.8827L50.5598 38.151L50.6803 37.9818C51.3081 37.1563 52.2883 36.6667 53.3333 36.6667H73.3333C75.1742 36.6667 76.6666 38.1591 76.6666 40C76.6666 41.8409 75.1742 43.3333 73.3333 43.3333H55.1171L49.44 51.849C48.8218 52.7763 47.7811 53.3333 46.6666 53.3333H33.3333C32.2187 53.3333 31.178 52.7763 30.5598 51.849L24.8827 43.3333H6.66659C4.82564 43.3333 3.33325 41.8409 3.33325 40C3.33325 38.1591 4.82564 36.6667 6.66659 36.6667H26.6666Z"
  />
  <path
    d="M69.9999 40.7861L58.8525 18.5254L58.8476 18.5173C58.5716 17.9619 58.1473 17.4932 57.6204 17.1663C57.1593 16.8804 56.6358 16.7127 56.0969 16.6748L55.8642 16.6667H24.1357L23.9029 16.6748C23.364 16.7127 22.8406 16.8804 22.3795 17.1663C21.8525 17.4932 21.4282 17.9619 21.1523 18.5173L21.1474 18.5254L9.99992 40.7861V60C9.99992 60.8841 10.3514 61.7316 10.9765 62.3568C11.6016 62.9819 12.4492 63.3333 13.3333 63.3333H66.6666C67.5506 63.3333 68.3982 62.9819 69.0234 62.3568C69.6485 61.7316 69.9999 60.8841 69.9999 60V40.7861ZM76.6666 60C76.6666 62.6522 75.6123 65.1949 73.7369 67.0703C71.8615 68.9457 69.3188 70 66.6666 70H13.3333C10.6811 70 8.1383 68.9457 6.26294 67.0703C4.38758 65.1949 3.33325 62.6522 3.33325 60V40C3.33325 39.4819 3.45446 38.9708 3.68644 38.5075L15.1855 15.5404C16.0135 13.8784 17.289 12.4793 18.8671 11.5007C20.4479 10.5206 22.2708 10.0011 24.1308 10H55.8691L56.564 10.0244C58.1807 10.138 59.7495 10.643 61.1327 11.5007C62.7107 12.4792 63.9847 13.8787 64.8127 15.5404L76.3134 38.5075C76.5454 38.9708 76.6666 39.4819 76.6666 40V60Z"
  />
</svg>`;function Ti(t,e,s){const o=t.state.folderPreviews[e.uuid];if(!o)return d`<span class="covers"></span>`;if(!o.length)return d`<span class="covers">${xl}</span>`;const[i,...r]=o.slice(0,3);return d`<span class="covers">
    ${go(i,s)}
    ${r.length?d`<span class="covers-side">${r.map(n=>go(n,s))}</span>`:h}
  </span>`}const mo=(t,e,s,o)=>d`<div class="folder-item">
    <button class=${s} aria-label=${Mi(e)} @click=${()=>t.store.openFolder(e.path)}>
      ${o}
    </button>
  </div>`;function wl(t,e){if(!e.length)return h;const{gridSize:s}=t.state;if(s==="s")return d`<section class="grid folders rows" aria-label="Folders" style="--card:${bl}px">
      ${W(e,i=>i.uuid,i=>{var r;return mo(t,i,"folder-chip",d`<sfx-icon name="folder" .size=${20}></sfx-icon>
              <span class="name" data-tip-cut>${i.name}</span>
              <span class="count">${((r=Xt(i))==null?void 0:r.toLocaleString())??h}</span>`)})}
    </section>`;const o=Ct[s];return d`<section class="grid folders" aria-label="Folders" style="--card:${o}px">
    ${W(e,i=>i.uuid,i=>mo(t,i,"folder-card",d`${Pi}
            <span class="folder-body">
              ${Ti(t,i,o*2)}
              <span class="folder-info">
                <span class="name" data-tip-cut>${i.name}</span>
                <span class="counts">${Ai(i).map(r=>d`<span>${r}</span>`)}</span>
              </span>
            </span>`))}
  </section>`}function yl(t,e){return W(e,s=>s.uuid,s=>{const o=()=>t.store.openFolder(s.path);return d`<tr
        class="folder-row"
        tabindex="0"
        aria-label=${Mi(s)}
        @click=${o}
        @keydown=${K(o)}
      >
        <td></td>
        <td>
          <span class="folder-thumb"
            >${Pi}<span class="folder-body">${Ti(t,s,240)}</span></span
          >
        </td>
        <td class="name-cell" data-tip-cut>${s.name}</td>
        <td class="muted">Folder</td>
        <td class="muted">${Xt(s)==null?h:Ei(Xt(s),"asset")}</td>
        <td class="muted">${s.modifiedAt?nt(s.modifiedAt):h}</td>
        <td></td>
      </tr>`})}const ut=60,$l=["-","+","e","E"];function kl(t){$l.includes(t.key)&&t.preventDefault()}function _l(t){const e=t.trim();if(e==="")return!1;const s=Number(e);return!Number.isFinite(s)||s<0}function Qe(t,e){const s=t.trim();if(s==="")return null;const o=Number(s);return!Number.isFinite(o)||o<0?null:Math.round(e==="minutes"?o*ut:o)}function pt(t,e){return t==null||!Number.isFinite(t)||t<0?"":e!=="minutes"?String(t):(t/ut).toFixed(2).replace(/\.?0+$/,"")}function zi(t){if(!t)return"seconds";const e=[t.min,t.max].filter(o=>o!=null&&o>0);return e.length===0?"seconds":e.every(o=>o>=ut&&o%ut===0)?"minutes":"seconds"}function Cl(t,e){const s=t===0?null:t;return s==null&&e==null?null:{min:s,max:e}}function Sl(t,e){return t!=null&&e!=null&&t>e}function Ut(t,e="seconds"){return`${pt(t,e)} ${e==="minutes"?"min":"sec"}`}function El(t){const{min:e,max:s}=t,o=zi(t);return e!=null&&s!=null?`${pt(e,o)} - ${Ut(s,o)}`:e!=null?`> ${Ut(e,o)}`:s!=null?`< ${Ut(s,o)}`:""}var Al=Object.defineProperty,Ml=Object.getOwnPropertyDescriptor,Ge=(t,e,s,o)=>{for(var i=o>1?void 0:o?Ml(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&Al(e,s,i),i};const Pl=[{value:"seconds",label:"Seconds"},{value:"minutes",label:"Minutes"}],Tl=850,vo=(t,e)=>(t==null?void 0:t.min)===(e==null?void 0:e.min)&&(t==null?void 0:t.max)===(e==null?void 0:e.max);let he=class extends ${constructor(){super(...arguments),this.range=null,this.from="",this.to="",this.unit="seconds",this.lastEmitted=null,this.debouncedApply=li(()=>this.apply(),Tl)}disconnectedCallback(){super.disconnectedCallback(),this.debouncedApply.cancel()}willUpdate(t){var s,o;if(!t.has("range")||vo(this.range,this.lastEmitted))return;this.debouncedApply.cancel(),this.lastEmitted=this.range;const e=zi(this.range);this.from=pt(((s=this.range)==null?void 0:s.min)??null,e),this.to=pt(((o=this.range)==null?void 0:o.max)??null,e),this.unit=e}get isRangeInvalid(){return Sl(Qe(this.from,this.unit),Qe(this.to,this.unit))}emit(t){vo(t,this.lastEmitted)||(this.lastEmitted=t,this.dispatchEvent(new CustomEvent("duration-change",{detail:{range:t},bubbles:!0,composed:!0})))}apply(){this.isRangeInvalid||this.emit(Cl(Qe(this.from,this.unit),Qe(this.to,this.unit)))}onInput(t,e){const s=t.target;if(_l(s.value)){s.value=this[e];return}if(this[e]=s.value,this.isRangeInvalid){this.debouncedApply.cancel(),this.emit(null);return}this.debouncedApply()}onUnitChange(t){this.unit=t,this.debouncedApply.cancel(),this.apply()}renderBound(t,e,s){const o=this.unit==="minutes"?"any":"1";return d`<label>
      <span class="field-label">${e}</span>
      <input
        type="number"
        min="0"
        step=${o}
        placeholder=${s}
        .value=${this[t]}
        aria-invalid=${this.isRangeInvalid?"true":"false"}
        @keydown=${kl}
        @input=${i=>this.onInput(i,t)}
      />
    </label>`}render(){return d`
      <div class="grid">
        ${this.renderBound("from","From","0")} ${this.renderBound("to","To","Any")}
        <div>
          <span class="field-label">Unit</span>
          <sfx-dropdown
            .options=${Pl}
            .value=${this.unit}
            @sfx-change=${t=>this.onUnitChange(t.detail.value)}
          ></sfx-dropdown>
        </div>
      </div>
      ${this.isRangeInvalid?d`<p class="error" role="alert">"From" must be less than or equal to "To"</p>`:h}
    `}};he.styles=[_`
      :host {
        display: block;
        padding: 4px 8px 8px;
        /* widens the whole panel past its 200px floor — three controls need the room */
        min-width: min(296px, var(--sfx-ld-width, 100vw) - 57px);
      }
      .grid {
        display: grid;
        /* minmax(0,…) so the bounds shrink to the track; a bare 1fr floors at an
           <input type=number>'s intrinsic width and blows the panel out to ~450px */
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
        gap: 8px;
        align-items: end;
      }
      /* fixed, so the row doesn't reflow when the label swaps Seconds ↔ Minutes */
      sfx-dropdown {
        width: 104px;
      }
      .field-label {
        display: block;
        margin-bottom: 4px;
        font-size: 12px;
        color: var(--sfx-ld-muted);
      }
      input {
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        /* matches <sfx-dropdown>'s 36px trigger so the row's three controls line up */
        height: 36px;
        padding: 0 10px;
        border: 1px solid var(--sfx-input, oklch(0.871 0.016 241.798));
        border-radius: 6px;
        background: var(--sfx-ld-bg);
        color: var(--sfx-ld-fg);
        font: inherit;
        font-size: 14px;
      }
      input::placeholder {
        color: var(--sfx-ld-icon);
      }
      input:focus-visible {
        outline: none;
        border-color: var(--sfx-ld-accent);
      }
      input[aria-invalid='true'] {
        border-color: var(--sfx-ld-danger);
      }
      .error {
        margin: 6px 0 0;
        font-size: 12px;
        color: var(--sfx-ld-danger);
      }
    `];Ge([b({attribute:!1})],he.prototype,"range",2);Ge([x()],he.prototype,"from",2);Ge([x()],he.prototype,"to",2);Ge([x()],he.prototype,"unit",2);he=Ge([A("ld-duration-filter")],he);const Li=[{value:"image",label:"Images",icon:"image"},{value:"video",label:"Videos",icon:"video"},{value:"audio",label:"Audio",icon:"audio"},{value:"document",label:"Documents",icon:"document"},{value:"other",label:"Other",icon:"file"}],Di=[{value:"small",label:"Small (< 1 MB)",chip:"< 1 MB"},{value:"medium",label:"Medium (1–10 MB)",chip:"1–10 MB"},{value:"large",label:"Large (10–100 MB)",chip:"10–100 MB"},{value:"huge",label:"Huge (> 100 MB)",chip:"> 100 MB"}],Zt=[{value:"today",label:"Today"},{value:"week",label:"Last 7 days"},{value:"month",label:"Last 30 days"},{value:"year",label:"Last year"}],zl=t=>Li.find(e=>e.value===t),Ll=t=>{var e;return((e=Di.find(s=>s.value===t))==null?void 0:e.chip)??t},bo=t=>{var e;return((e=Zt.find(s=>s.value===t))==null?void 0:e.label)??t};function Le(t,e,s,o,i){return d`<button
    class="filter-item"
    role=${s?"menuitemradio":"checkbox"}
    aria-checked=${e?"true":"false"}
    @click=${o}
  >
    ${i?d`<sfx-icon class="row-ic" name=${i} .size=${16}></sfx-icon>`:h}
    <span>${t}</span>
    ${e?d`<sfx-icon class="tick" name="check" .size=${16}></sfx-icon>`:h}
  </button>`}function Dl(t){const{state:e,store:s}=t,{filters:o}=e,i=s.activeFilterCount,r=(n,l,a)=>()=>s.setFilters({[a]:l===n?null:n});return d`<sfx-popover align="end" class="filter-menu">
    <button
      slot="trigger"
      class="btn filter-trigger ${t.layout.tight?"":"quiet"} ${i?"active":""}"
      aria-label=${i?`Filter (${i} active)`:"Filter"}
      data-tip=${t.layout.tight?"Filter":h}
    >
      <sfx-icon name="filter" .size=${16}></sfx-icon>${t.layout.tight?h:" Filter"}${i?d`<span class="badge">${i}</span>`:h}
    </button>
    <div class="filter-head">
      <span>Filters</span>
      <button class="filter-clear" ?disabled=${!i} @click=${()=>s.clearFilters()}>
        Clear all
      </button>
    </div>
    <div class="filter-list" role="group" aria-label="Filters">
      <div class="filter-group-label">Type</div>
      ${Li.map(n=>Le(n.label,o.types.includes(n.value),!1,()=>s.toggleType(n.value),n.icon))}

      <div class="filter-group-label">Size</div>
      ${Di.map(n=>Le(n.label,o.size===n.value,!0,r(n.value,o.size,"size")))}

      <div class="filter-group-label">Video duration</div>
      <ld-duration-filter
        role="group"
        aria-label="Video duration"
        .range=${o.duration}
        @duration-change=${n=>s.setFilters({duration:n.detail.range})}
      ></ld-duration-filter>

      <div class="filter-group-label">Uploaded</div>
      ${Zt.map(n=>Le(n.label,o.created===n.value,!0,r(n.value,o.created,"created")))}

      <div class="filter-group-label">Updated</div>
      ${Zt.map(n=>Le(n.label,o.updated===n.value,!0,r(n.value,o.updated,"updated")))}
    </div>
  </sfx-popover>`}function Te(t,e){return d`<button class="chip" data-tip="Remove filter" @click=${e}>
    ${t}<span class="chip-x"><sfx-icon name="close" .size=${13}></sfx-icon></span>
  </button>`}function Ol(t){const{state:e,store:s}=t,{filters:o}=e;return s.activeFilterCount?d`<div class="filterbar" role="group" aria-label="Active filters">
    <span class="filterbar-label">Filters</span>
    ${o.types.map(i=>{const r=zl(i);return Te(d`${r!=null&&r.icon?d`<sfx-icon name=${r.icon} .size=${14}></sfx-icon>`:h}<span>${(r==null?void 0:r.label)??i}</span>`,()=>s.toggleType(i))})}
    ${o.size?Te(d`<span>${Ll(o.size)}</span>`,()=>s.setFilters({size:null})):h}
    ${o.duration?Te(d`<span>${El(o.duration)}</span>`,()=>s.setFilters({duration:null})):h}
    ${o.created?Te(d`<span>Uploaded: ${bo(o.created)}</span>`,()=>s.setFilters({created:null})):h}
    ${o.updated?Te(d`<span>Updated: ${bo(o.updated)}</span>`,()=>s.setFilters({updated:null})):h}
    <button class="chip-clear" @click=${()=>s.clearFilters()}>Clear all</button>
  </div>`:h}function bs(t){const{total:e,assets:s,hasMore:o,loading:i}=t.state;return i&&!s.length?null:e>s.length?e:o?null:s.length}function Fl(t){const e=bs(t);if(e==null)return null;const o=t.store.activeFilterCount>0||!!t.state.searchQuery?"result":"asset";return`${e.toLocaleString()} ${o}${e===1?"":"s"}`}const ft=[{id:"new",label:"Newest",by:"created_at",dir:"desc"},{id:"old",label:"Oldest",by:"created_at",dir:"asc"},{id:"modnew",label:"Recently modified",by:"modified_at",dir:"desc"},{id:"modold",label:"Least recently modified",by:"modified_at",dir:"asc"},{id:"az",label:"Name A–Z",by:"name",dir:"asc"},{id:"za",label:"Name Z–A",by:"name",dir:"desc"},{id:"big",label:"Largest",by:"size",dir:"desc"},{id:"small",label:"Smallest",by:"size",dir:"asc"},{id:"typeaz",label:"Type A–Z",by:"type",dir:"asc"},{id:"typeza",label:"Type Z–A",by:"type",dir:"desc"}];function Rl(t){const{state:e,store:s}=t,{scope:o}=e;if(o.type==="label"){const a=e.labels.find(c=>c.uuid===o.value);return d`<div class="breadcrumb">
      <span class="crumb">Labels</span><sfx-icon name="chevron-right" .size=${16}></sfx-icon
      ><span class="crumb current">${(a==null?void 0:a.name)??"Label"}</span>
    </div>`}if(o.type==="favourites")return d`<div class="breadcrumb"><span class="crumb current">★ Favourites</span></div>`;if(o.type==="all")return d`<div class="breadcrumb"><span class="crumb current">All assets</span></div>`;const{root:i}=s,r=_t(i),n=gs(i,o.value??i);if(n.length===0)return d`<div class="breadcrumb"><span class="crumb current">${r}</span></div>`;if(t.layout.shortPath){const a=n[n.length-2]??r;return d`<div class="breadcrumb">
      <button
        class="ghost icon"
        data-tip="Back to ${a}"
        aria-label="Back to ${a}"
        @click=${()=>s.openFolder(Kt(i,n.slice(0,-1)))}
      >
        <sfx-icon name="chevron-left" .size=${16}></sfx-icon></button
      ><span class="crumb current" data-tip=${n.join(" / ")}>${n[n.length-1]}</span>
    </div>`}const l=n.map((a,c)=>({uuid:Kt(i,n.slice(0,c+1)),name:a}));return d`<sfx-breadcrumb
    .items=${l}
    rootLabel=${r}
    @breadcrumb-navigate=${a=>s.openFolder(a.detail.uuid||i)}
  ></sfx-breadcrumb>`}const Il=ft.map(t=>({value:t.id,label:t.label}));function Ul(t){const{state:e,store:s}=t,o=ft.find(i=>i.by===e.sortBy&&i.dir===e.sortDirection);return d`<sfx-dropdown
    variant="borderless"
    .icon=${e.sortDirection==="asc"?"sort-asc":"sort-desc"}
    .value=${(o==null?void 0:o.id)??"new"}
    .options=${Il}
    @sfx-change=${i=>{const r=ft.find(n=>n.id===i.detail.value);r&&s.setSort(r.by,r.dir)}}
  ></sfx-dropdown>`}const Nl=[{size:"s",label:"Small"},{size:"m",label:"Medium"},{size:"l",label:"Large"}],Je=(t,e,s,o)=>Le(t,e,!0,i=>{s();const r=i.currentTarget.closest("sfx-popover");r&&(r.open=!1)},o);function Hl(t){const{state:e,store:s,layout:o}=t,i=e.viewMode==="grid",r=o.tight,n=r?"View and sort":"View";return d`<sfx-popover align="end" class="view-menu">
    <button
      slot="trigger"
      class="btn ${o.tight?"":"quiet"}"
      data-tip=${n}
      aria-label=${n}
    >
      <sfx-icon name=${i?"layout-grid":"list"} .size=${18}></sfx-icon>
    </button>
    <div class="filter-list" role="group" aria-label=${n}>
      <div class="filter-group-label">View</div>
      ${Je("Grid",i,()=>s.setViewMode("grid"),"layout-grid")}
      ${Je("List",!i,()=>s.setViewMode("list"),"list")}
      ${i?d`<div class="filter-group-label">Card size</div>
            ${Nl.map(({size:l,label:a})=>Je(a,e.gridSize===l,()=>s.setGridSize(l)))}`:h}
      ${r?d`<div class="filter-group-label">Sort by</div>
            ${ft.map(l=>Je(l.label,l.by===e.sortBy&&l.dir===e.sortDirection,()=>s.setSort(l.by,l.dir)))}`:h}
    </div>
  </sfx-popover>`}function Bl(t){const{state:e,store:s,features:o,actions:i,layout:r}=t,n=ye(e,s.currentFolderPath,"DIR_CREATE"),l=ye(e,s.currentFolderPath,"FILE_UPLOAD");return d`${o.createFolder&&e.scope.type==="folder"?d`<sfx-tooltip
        text=${n?L:"New folder"}
        placement="bottom"
        floating
        ><button
          class="btn"
          aria-label="New folder"
          aria-disabled=${n?"true":h}
          aria-description=${n?L:h}
          @click=${()=>!n&&i.newFolder()}
        >
          ${r.tight?d`<sfx-icon name="folder-plus" .size=${16}></sfx-icon>`:d`<sfx-icon name="plus" .size=${16}></sfx-icon> New folder`}
        </button></sfx-tooltip
      >`:h}
  ${o.upload?d`<sfx-tooltip text=${l?L:"Upload"} placement="bottom" floating
        ><button
          class="btn primary"
          aria-label="Upload"
          aria-disabled=${l?"true":h}
          aria-description=${l?L:h}
          @click=${()=>!l&&i.openUpload()}
        >
          <sfx-icon name="upload" .size=${16}></sfx-icon> Upload
        </button></sfx-tooltip
      >`:h}`}function jl(t){const{state:e,actions:s,layout:o}=t;return d`<div class="toolbar">
    <div class="toolbar-row">
      ${o.narrow?d`<button
            class="ghost icon"
            aria-label="Toggle navigation"
            aria-expanded=${t.mobileNavOpen?"true":"false"}
            @click=${()=>s.toggleMobileNav()}
          >
            <sfx-icon name="text-align-justify" .size=${18}></sfx-icon>
          </button>`:h}
      <div class="search">
        <sfx-icon name="search" .size=${16}></sfx-icon>
        <input
          type="search"
          placeholder="Search"
          .value=${e.searchQuery}
          @input=${i=>s.searchInput(i.target.value)}
        />
        <button
          type="button"
          class="search-clear"
          aria-label="Clear search"
          @click=${()=>s.clearSearch()}
        >
          <sfx-icon name="close" .size=${16}></sfx-icon>
        </button>
      </div>
      <span class="spacer"></span>
      ${Bl(t)}
    </div>
  </div>`}function ql(t){const{layout:e}=t,s=St(t).length?null:Fl(t);return d`<div class="toolbar path-bar">
    <div class="toolbar-row">
      ${Rl(t)}
      ${s&&!e.shortPath?d`<span class="result-count">${s}</span>`:h}
      <span class="spacer"></span>
      ${Dl(t)} ${e.tight?h:Ul(t)} ${Hl(t)}
    </div>
  </div>`}function Vl(t){const{state:e,store:s,features:o,actions:i}=t,r=[...e.selection];if(!r.length)return h;const n=uo(e,"FILE_MOVE"),l=uo(e,"FILE_DELETE"),a=t.closedSections.has("assets")&&St(t).length>0,c=d`<button
    class="text select-all"
    ?disabled=${a}
    @click=${()=>s.setSelection(e.assets.map(u=>u.uuid))}
  >
    Select all
  </button>`;return d`<div class="bulkbar" role="group" aria-label="Selection actions">
    <span class="count" aria-label="${r.length} selected"
      >${r.length}<span class="word"> selected</span></span
    >
    ${e.hasMore?d`<sfx-tooltip class="select-all" text="Selects the files loaded so far" floating
          >${c}</sfx-tooltip
        >`:c}
    <button class="text clear" @click=${()=>s.clearSelection()}>Clear</button>
    <div class="actions">
      ${o.move?d`<sfx-tooltip text=${n?L:"Move to another folder"} floating
            ><button
              class="outlined"
              aria-label="Move"
              aria-disabled=${n?"true":h}
              aria-description=${n?L:h}
              @click=${()=>!n&&i.moveAssets(r)}
            >
              <sfx-icon name="move" .size=${16}></sfx-icon><span class="label">Move</span>
            </button></sfx-tooltip
          >`:h}
      ${o.delete?d`${o.move?d`<span class="divider"></span>`:h}
            <sfx-tooltip text=${l?L:"Delete"} floating
              ><button
                class="icon"
                aria-label="Delete"
                aria-disabled=${l?"true":h}
                aria-description=${l?L:h}
                @click=${()=>!l&&i.deleteAssets(r)}
              >
                <sfx-icon name="trash" .size=${18}></sfx-icon></button
            ></sfx-tooltip>`:h}
      ${o.move||o.delete?d`<span class="divider"></span>`:h}
      <sfx-tooltip text="Close" floating
        ><button class="icon" aria-label="Close" @click=${()=>s.clearSelection()}>
          <sfx-icon name="close" .size=${18}></sfx-icon></button
      ></sfx-tooltip>
    </div>
  </div>`}function Qt(t,e,s,o){const i=!t.closedSections.has(e);return d`<h3 class="section-title">
    <button aria-expanded=${String(i)} @click=${()=>t.actions.toggleSection(e)}>
      ${s}${o==null?"":` (${o.toLocaleString()})`}
      <sfx-icon name="chevron-down" .size=${20}></sfx-icon>
    </button>
  </h3>`}const xo=(...t)=>d`<tr class="section-row">
    <td colspan="7">${Qt(...t)}</td>
  </tr>`,Wl=12,et=["70%","55%","80%","45%","65%","50%"],wo=t=>Array.from({length:Wl},(e,s)=>t(s)),Nt=(t,e)=>d`<span class="bone ${t}" style="width:${e}"></span>`;function Oi({state:t}){const e=t.viewMode==="grid"?d`<div class="grid" style="--card:${Ct[t.gridSize]}px">
          ${wo(s=>d`<div class="card">
                <span class="bone thumb"></span>
                <div class="meta">
                  ${Nt("line",et[s%et.length])} ${Nt("line small","40%")}
                </div>
              </div>`)}
        </div>`:d`<div>
          ${wo(s=>d`<div class="skeleton-row">
                <span class="bone list-thumb"></span>
                ${Nt("line",et[s%et.length])}
              </div>`)}
        </div>`;return d`<div class="skeleton" role="status" aria-label="Loading files">
    <div aria-hidden="true">${e}</div>
  </div>`}const yo=[{key:"name",label:"Name",defaultDir:"asc"},{key:"type",label:"Type",defaultDir:"asc"},{key:"size",label:"Size",defaultDir:"desc"},{key:"modified_at",label:"Modified",defaultDir:"desc"}];function $o(t,e=!1){const{state:s,store:o,features:i,actions:r}=t,{assets:n,selection:l}=s,a=n.length>0&&n.every(m=>l.has(m.uuid)),c=St(t),u=!c.length||!t.closedSections.has("assets"),p=l.size>0&&!a,f=()=>{a?o.clearSelection():o.setSelection(n.map(m=>m.uuid))},v=m=>{const w=s.sortBy===m.key,k=w&&s.sortDirection==="asc"?"▲":w?"▼":"",O=()=>o.setSort(m.key,w?s.sortDirection==="asc"?"desc":"asc":m.defaultDir);return d`<th
      role="button"
      tabindex="0"
      aria-sort=${w?s.sortDirection==="asc"?"ascending":"descending":"none"}
      @click=${O}
      @keydown=${K(O)}
    >
      ${m.label}<span class="sort-ind">${k}</span>
    </th>`};return d`<div class="list">
    <table>
      <thead>
        <tr>
          <th class="nosort" style="min-width:18px">
            <sfx-checkbox
              ?checked=${a}
              ?indeterminate=${p}
              aria-label="Select all"
              ?disabled=${!u}
              @sfx-toggle=${f}
            ></sfx-checkbox>
          </th>
          <th class="nosort thumb-col"></th>
          ${yo.map(v)}
          <th class="nosort" style="min-width:68px"></th>
        </tr>
      </thead>
      <tbody>
        ${e?d`<tr class="pending">
              <td colspan=${yo.length+3}>${Oi(t)}</td>
            </tr>`:h}
        ${c.length?xo(t,"folders","Folders",c.length):h}
        ${t.closedSections.has("folders")?h:yl(t,c)}
        ${c.length&&n.length?xo(t,"assets","Assets",bs(t)):h}
        ${W(u?n:[],m=>m.uuid,m=>{const w=l.has(m.uuid),k=s.favourites.has(m.uuid),O=F=>{F.shiftKey?o.selectRange(m.uuid):F.metaKey||F.ctrlKey?o.toggleSelect(m.uuid,!0):r.openPreview(m)};return d`<tr
              tabindex="0"
              data-uuid=${m.uuid}
              aria-selected=${w?"true":"false"}
              @click=${O}
              @keydown=${K(()=>r.openPreview(m))}
            >
              <td @click=${F=>F.stopPropagation()}>
                <sfx-checkbox
                  ?checked=${w}
                  aria-label="Select"
                  @sfx-toggle=${()=>o.toggleSelect(m.uuid,!0)}
                ></sfx-checkbox>
              </td>
              <td class="thumb-cell">
                <div class="media">
                  ${vs(m,240,"list-thumb")} ${Ci(m,{badge:!1})}
                </div>
              </td>
              <td class="name-cell">
                <div class="name-line">
                  <span class="name" data-tip-cut>${m.name}</span>${Si(m)}
                </div>
              </td>
              <td class="muted">${ms(m)}</td>
              <td class="muted">${bt(m.size)}</td>
              <td class="muted">${nt(m.modifiedAt)}</td>
              <td class="row-actions" @click=${F=>F.stopPropagation()}>
                ${m.cdnUrl?d`<sfx-tooltip text=${D(m)?I:"Download"} floating
                      ><button
                        class="ghost icon"
                        aria-label="Download"
                        aria-disabled=${D(m)?"true":h}
                        aria-description=${D(m)?I:h}
                        @click=${()=>!D(m)&&r.download(m)}
                      >
                        <sfx-icon name="download" .size=${16}></sfx-icon></button
                    ></sfx-tooltip>`:h}
                ${i.favourites?d`<sfx-tooltip
                      text=${k?"Remove from favourites":"Add to favourites"}
                      floating
                      ><button
                        class="ghost icon"
                        aria-pressed=${k?"true":"false"}
                        aria-label=${k?"Remove from favourites":"Add to favourites"}
                        @click=${()=>r.toggleFavourite(m)}
                      >
                        ${k?d`<sfx-icon name="star-filled" .size=${16}></sfx-icon>`:d`<sfx-icon name="star" .size=${16}></sfx-icon>`}
                      </button></sfx-tooltip
                    >`:h}
              </td>
            </tr>`})}
      </tbody>
    </table>
  </div>`}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Kl=xt(class extends wt{constructor(){super(...arguments),this.key=h}render(t,e){return this.key=t,e}update(t,[e,s]){return e!==this.key&&(gi(t),this.key=e),s}}),Fi="https://cdn.scaleflex.com",ko=`${Fi}/3d-view/1.2.2/3d-view.standalone.min.js`,Yl="https://www.gstatic.com",_o="blob",Gl=100,Xl=new Set(["glb","gltf","obj","fbx","stl","3ds"]),Zl=t=>Xl.has((t.split(".").pop()??"").toLowerCase());class Ql{constructor(e){var o;this.blocked="",this.onViolation=i=>{if(i.disposition!=="enforce")return;const r=this.origins.find(n=>i.blockedURI.startsWith(n));r&&(this.blocked=`${r===_o?"blob:":r} in ${i.effectiveDirective}`)};const s=(o=/^https?:\/\/[^/]+/.exec(e))==null?void 0:o[0];this.origins=[Fi,Yl,_o,...s?[s]:[]],document.addEventListener("securitypolicyviolation",this.onViolation)}stop(){document.removeEventListener("securitypolicyviolation",this.onViolation)}async reason(){return await new Promise(e=>setTimeout(e,Gl)),this.blocked}}let Ht=null;function Jl(){var e;const t=(e=window.CI3DView)==null?void 0:e.CI3DView;return t?Promise.resolve(t):(Ht??(Ht=new Promise((s,o)=>{const i=document.createElement("script"),r=()=>{i.remove(),o(new Error(`Failed to load ${ko}`))};i.src=ko,i.async=!0,i.onload=()=>{var l;const n=(l=window.CI3DView)==null?void 0:l.CI3DView;n?s(n):r()},i.onerror=r,document.head.append(i)}).finally(()=>{Ht=null})),Ht)}var ed=Object.defineProperty,td=Object.getOwnPropertyDescriptor,Ce=(t,e,s,o)=>{for(var i=o>1?void 0:o?td(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&ed(e,s,i),i};const sd="ci-3d-styles",od={blocked:"This website’s security settings block the 3D viewer. Please contact the site’s administrator.",offline:"Couldn’t load the 3D viewer. Check your connection and try again.",file:"Couldn’t open this 3D file. You can still download it.",webgl:"Your browser can’t show 3D files. You can still download it.",format:"No preview for this file type. You can still download it."},Co=(t,...e)=>console.error(`[light-dam] 3D preview: the page's CSP must allow ${t}`,...e);let Y=class extends ${constructor(){super(...arguments),this.src="",this.name="",this.status="loading",this.incomplete=!1,this.viewer=null,this.watcher=null,this.run=0,this.styled=!1,this.retry=()=>{this.container.focus(),this.start()},this.onKeydown=t=>{this.status==="shown"&&t.key.startsWith("Arrow")&&t.stopPropagation()}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}updated(t){t.has("src")&&this.start()}stop(){var t;this.run++,(t=this.watcher)==null||t.stop(),this.watcher=null,this.clearViewer()}clearViewer(){var t,e;this.incomplete=!1,(t=this.viewer)==null||t.destroy(),this.viewer=null,(e=this.container)==null||e.replaceChildren()}async start(){this.stop();const{run:t}=this;if(!Zl(this.name)){this.status="format";return}this.status="loading",this.watcher=new Ql(this.src);try{const e=await Jl();t===this.run&&this.show(e,t,this.src)}catch(e){await this.fail(t,"offline",e)}}show(t,e,s){this.status="shown";try{this.viewer=new t(this.container,{src:s,alt:this.name,fullscreenButton:!1,onLoad:()=>void this.onModelLoad(e),onError:o=>void this.onModelError(t,e,s,o)}),this.adoptViewerStyles()}catch(o){this.fail(e,"webgl",o)}}async onModelLoad(t){var s,o;const e=await((s=this.watcher)==null?void 0:s.reason());t===this.run&&((o=this.watcher)==null||o.stop(),e&&(this.incomplete=!0,Co(e)))}async onModelError(t,e,s,o){var r;const i=j(this.src,{func:"proxy"});if(s===i||await((r=this.watcher)==null?void 0:r.reason())){await this.fail(e,"file",o);return}e===this.run&&(this.clearViewer(),this.show(t,e,i))}async fail(t,e,s){var i;const o=await((i=this.watcher)==null?void 0:i.reason());t===this.run&&(this.stop(),this.status=o?"blocked":e,o?Co(o,s):console.error("[light-dam] 3D preview:",s))}adoptViewerStyles(){var e;const t=(e=document.getElementById(sd))==null?void 0:e.textContent;this.styled||!t||(this.styled=!0,Ho(this.renderRoot,[No(t),Y.styles]))}renderCover(){return this.status==="shown"?this.incomplete?d`<p class="note" role="status">
            Parts of this model are missing: this website’s security settings block them.
          </p>`:h:this.status==="loading"?d`<div class="cover" role="status" aria-label="Loading 3D viewer">
        <sfx-spinner .size=${24}></sfx-spinner>
      </div>`:d`<div class="cover" role="alert">
      <p>${od[this.status]}</p>
      ${this.status==="offline"?d`<button type="button" class="retry" @click=${this.retry}>Try again</button>`:h}
    </div>`}render(){return d`<div class="viewer" tabindex="-1" @keydown=${this.onKeydown}></div>
      ${this.renderCover()}`}};Y.styles=_`
    :host {
      position: relative;
      display: block;
    }
    .viewer {
      width: 100%;
      height: 100%;
    }
    /* The viewer takes the lightbox's fullscreen for its own and grows to the whole screen. */
    .viewer.viewer:not(:fullscreen) {
      width: 100% !important;
      height: 100% !important;
    }
    .viewer:focus:not(:focus-visible) {
      outline: none;
    }
    /* The viewer's buttons look and sit like the zoom of photos (.lb-zoom). They reach into
       the stage's padding, below the viewer's own box. */
    .viewer.viewer {
      overflow: visible;
    }
    .ci-3d-toolbar {
      bottom: var(--ld-viewer-bar-bottom, 12px);
      gap: 4px;
      padding: 2px;
      border-radius: var(--sfx-radius-sm);
      background: var(--ld-viewer-bar-bg, var(--sfx-background));
      color: var(--ld-viewer-bar-fg, var(--sfx-foreground));
      box-shadow: var(--ld-viewer-bar-shadow, 0 1px 3px rgba(0, 0, 0, 0.2));
    }
    .ci-3d-toolbar .ci-3d-toolbar-btn {
      width: 28px;
      height: 28px;
      border-radius: 4px;
      color: inherit;
    }
    .ci-3d-toolbar .ci-3d-toolbar-btn svg {
      width: 16px;
      height: 16px;
    }
    .ci-3d-toolbar .ci-3d-toolbar-btn:hover,
    .ci-3d-toolbar .ci-3d-toolbar-btn.ci-3d-toolbar-active {
      background: var(--ld-viewer-bar-hover, var(--sfx-muted));
    }
    .ci-3d-toolbar .ci-3d-toolbar-btn:focus-visible {
      outline: 2px solid var(--ld-viewer-bar-focus, var(--sfx-ld-accent));
      outline-offset: -2px;
    }
    .cover {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 16px;
      text-align: center;
    }
    p {
      max-width: 420px;
      margin: 0;
    }
    .note {
      position: absolute;
      top: 12px;
      left: 12px;
      max-width: calc(100% - 24px);
      padding: 8px 12px;
      border-radius: var(--sfx-radius-sm);
      background: var(--sfx-background);
      box-sizing: border-box;
    }
    button.retry {
      height: 40px;
      padding: 0 16px;
      border: 1px solid var(--sfx-input);
      border-radius: var(--sfx-radius-sm);
      background: var(--sfx-background);
      color: inherit;
      font: inherit;
      font-weight: 500;
      cursor: pointer;
    }
    button.retry:focus-visible {
      outline: 2px solid var(--sfx-ld-accent);
      outline-offset: 2px;
    }
  `;Ce([b()],Y.prototype,"src",2);Ce([b()],Y.prototype,"name",2);Ce([x()],Y.prototype,"status",2);Ce([x()],Y.prototype,"incomplete",2);Ce([mt(".viewer")],Y.prototype,"container",2);Y=Ce([A("ld-model-viewer")],Y);function Ri(t){return(t.fileType??"").toLowerCase().includes("pdf")||/\.pdf$/i.test(t.name)}function Ii(t){const e=t.target,s=_e();e.src!==s&&(e.src=s)}function Ui(t){return d`<div class="hero hero-icon">
    <img src=${_e(t.name)} alt=${t.name} @error=${Ii} />
  </div>`}function So(t){const{imageUrl:e,iconUrl:s}=vt(ls(t),{});return e?d`${Kl(t.uuid,d`<img
      class="hero"
      src=${B(e,t)}
      alt=${t.name}
      draggable="false"
      @error=${o=>{const i=o.target;i.classList.contains("icon-fallback")||(i.classList.add("icon-fallback"),i.src=s)}}
    />`)}`:Ui(t)}function Ni(t){const e=t.cdnUrl??"";return t.type!=="image"?e:vt(ls(t),{}).imageUrl||e}const id=t=>["image","video","audio","model"].includes(t.type)||Ri(t);function Hi(t,e){if(!t.cdnUrl||!id(t))return null;const s=Ni(t),o=s===t.thumbnailUrl;return D(t)&&!o&&!/[?&]secret_key=/.test(B(s,t))?"private":e.stage.failed?"failed":null}const Eo={private:{title:"Private file",description:"It can’t be previewed or downloaded here."},failed:{title:"Couldn’t load the preview",description:"Check your connection, or try downloading the file."}};function rd(t,e){return d`<div class="hero hero-icon hero-problem" role="status">
    ${e==="private"?d`<sfx-icon name="lock" .size=${60}></sfx-icon>`:d`<img src=${_e(t.name)} alt="" @error=${Ii} />`}
    <div>
      <p class="title">${Eo[e].title}</p>
      <p>${Eo[e].description}</p>
    </div>
  </div>`}function nd(t,e){const s=t.cdnUrl;if(!s)return Ui(t);const o=Hi(t,e);if(o)return rd(t,o);switch(t.type){case"image":return d`<img
        class="hero"
        src=${B(j(Ni(t),{w:e.stage.hiRes?3200:1600,q:"auto"}),t)}
        alt=${t.name}
        draggable="false"
        @load=${e.stage.loaded}
        @error=${()=>e.stage.fail(t.uuid)}
        @click=${e.stage.onImageClick}
        @pointerdown=${e.stage.onPointerDown}
        @pointermove=${e.stage.onPointerMove}
        @pointerup=${e.stage.onPointerEnd}
        @pointercancel=${e.stage.onPointerEnd}
      />`;case"video":return d`<video
        class="hero"
        src=${B(s,t)}
        controls
        playsinline
        preload="metadata"
        @loadedmetadata=${e.stage.loaded}
        @error=${()=>e.stage.fail(t.uuid)}
      ></video>`;case"audio":return d`<div class="hero hero-audio">
        <audio
          src=${B(s,t)}
          controls
          preload="metadata"
          @error=${()=>e.stage.fail(t.uuid)}
        ></audio>
      </div>`;case"model":return d`<ld-model-viewer
        class="hero"
        .src=${B(s,t)}
        .name=${t.name}
      ></ld-model-viewer>`;case"document":return Ri(t)?d`<iframe class="hero" src=${B(s,t)} title=${t.name}></iframe>`:So(t);default:return So(t)}}var ad=Object.defineProperty,ld=Object.getOwnPropertyDescriptor,Et=(t,e,s,o)=>{for(var i=o>1?void 0:o?ld(e,s):e,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=(o?n(e,s,i):n(i))||i);return o&&i&&ad(e,s,i),i};const dd=1500,Ao={idle:"Copy file name",copied:"Copied",failed:"Could not copy the file name"};let $e=class extends ${constructor(){super(...arguments),this.name="",this.result="idle",this.announced="",this.onClick=async t=>{var o;t.stopPropagation();const{name:e}=this;let s="copied";try{await navigator.clipboard.writeText(e)}catch{s="failed"}this.name!==e||!this.isConnected||(clearTimeout(this.timer),this.result=s,this.announced=Ao[s],this.timer=setTimeout(()=>{var i;this.reset(),this.matches(":hover")||(i=this.tip)==null||i.hide()},dd),await this.updateComplete,(o=this.tip)==null||o.show())},this.onKeydown=t=>{(t.key==="Enter"||t.key===" ")&&t.stopPropagation()}}disconnectedCallback(){super.disconnectedCallback(),this.reset()}willUpdate(t){t.has("name")&&this.reset()}reset(){clearTimeout(this.timer),this.result="idle",this.announced=""}get tip(){return this.renderRoot.querySelector("sfx-tooltip")}render(){const t=this.result==="copied";return d`<sfx-tooltip text=${Ao[this.result]} floating
        ><button
          type="button"
          class=${this.result}
          aria-label="Copy file name"
          @click=${this.onClick}
          @dblclick=${e=>e.stopPropagation()}
          @keydown=${this.onKeydown}
        >
          <sfx-icon name=${t?"check":"copy"} .size=${16}></sfx-icon></button></sfx-tooltip
      ><span class="status" role="status">${this.announced}</span>`}};$e.styles=_`
    :host {
      display: inline-flex;
      flex-shrink: 0;
    }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      padding: 0;
      border: none;
      border-radius: 6px;
      background: none;
      color: var(--sfx-ld-icon);
      cursor: pointer;
    }
    button:hover {
      color: var(--sfx-ld-fg);
    }
    button:focus-visible {
      outline: 2px solid var(--sfx-ld-accent);
      outline-offset: -2px;
    }
    .copied,
    .copied:hover {
      color: oklch(0.637 0.17 151.295);
    }
    .status {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `;Et([b()],$e.prototype,"name",2);Et([x()],$e.prototype,"result",2);Et([x()],$e.prototype,"announced",2);$e=Et([A("ld-copy-name")],$e);const Mo=(t,e,s)=>d`<sfx-tooltip text=${t} placement="bottom" floating
    ><button class="ghost icon" aria-label=${t} @click=${s}>
      <sfx-icon name=${e} .size=${16}></sfx-icon></button
  ></sfx-tooltip>`;function cd(t,e){const{features:s,actions:o,state:i,stage:r}=t,n=i.favourites.has(e.uuid),l=n?"Remove from favourites":"Add to favourites",a=u=>ol(i,e.uuid,u)?L:void 0,c=[];return s.rename&&c.push({icon:"pencil",label:"Rename",deniedReason:a("FILE_RENAME"),run:()=>o.renameAsset(e)}),s.move&&c.push({icon:"move",label:"Move",deniedReason:a("FILE_MOVE"),run:()=>o.moveAssets([e.uuid])}),s.delete&&c.push({icon:"trash",label:"Delete",danger:!0,deniedReason:a("FILE_DELETE"),run:()=>o.deleteAssets([e.uuid])}),d`<header class="lb-bar">
    <div class="lb-name">
      ${yi(t,e.uuid,"preview")?$i(t):d`<span class="title" data-tip-cut>${e.name}</span>
            <ld-copy-name .name=${e.name}></ld-copy-name>`}
    </div>
    <div class="lb-actions" role="group" aria-label="File actions">
      ${s.favourites?d`<sfx-tooltip text=${l} placement="bottom" floating
            ><button
              class="btn lb-fav"
              aria-label=${l}
              aria-pressed=${String(n)}
              @click=${()=>o.toggleFavourite(e)}
            >
              <sfx-icon name=${n?"star-filled":"star"} .size=${16}></sfx-icon>
              <span>Favourite</span>
            </button></sfx-tooltip
          >`:h}
      ${c.length?xi(c,"More actions"):h}
    </div>
    <div class="lb-window">
      ${r.canFullscreen?Mo("Fullscreen","fullscreen",()=>r.enterFullscreen()):h}
      ${Mo("Close","close",()=>o.closePreview())}
    </div>
  </header>`}function hd({actions:t,copiedUrlOf:e},s){if(!s.cdnUrl)return h;const o=D(s),i=e===s.uuid;return d`<div class="lb-footer">
    <button
      class="btn"
      aria-disabled=${o?"true":h}
      aria-description=${o?I:h}
      data-tip=${o?I:h}
      @click=${()=>!o&&t.copyUrl(s)}
    >
      <sfx-icon name=${i?"check":"link"} .size=${16}></sfx-icon>
      ${i?"Copied":"Copy link"}
    </button>
    <div class="split-btn">
      <button
        class="btn primary"
        aria-disabled=${o?"true":h}
        aria-description=${o?I:h}
        data-tip=${o?I:h}
        @click=${()=>!o&&t.download(s)}
      >
        <sfx-icon name="download" .size=${16}></sfx-icon> Download
      </button>
      ${s.type==="image"?d`<sfx-tooltip text=${o?I:"Download options"} floating
            ><button
              class="btn primary split-more"
              aria-label="Download options"
              aria-disabled=${o?"true":h}
              aria-description=${o?I:h}
              @click=${()=>!o&&t.openDownloadOptions(s)}
            >
              <sfx-icon name="chevron-down" .size=${16}></sfx-icon></button
          ></sfx-tooltip>`:h}
    </div>
  </div>`}function ud(t){return d`<div class="lb-zoom" role="group" aria-label="Zoom">
    <button
      aria-label="Zoom out"
      aria-disabled=${String(!t.canZoomOut)}
      @click=${()=>t.zoomOut()}
    >
      −
    </button>
    <span class="pct" aria-live="polite">${Math.round(t.zoom*100)}%</span>
    <button
      aria-label="Zoom in"
      aria-disabled=${String(!t.canZoomIn)}
      @click=${()=>t.zoomIn()}
    >
      +
    </button>
  </div>`}function pd(t){const e=t.previewAsset;if(!e)return h;const{actions:s,state:o,stage:i,previewResize:r}=t,n=o.assets,l=n.findIndex(f=>f.uuid===e.uuid),a=l>0?n[l-1]:null,c=l>=0&&l<n.length-1?n[l+1]:null,u=Hi(e,t),p=[{label:"File name",value:e.name},{label:"Type",value:ms(e)},{label:"Size",value:bt(e.size)},{label:"Dimensions",value:ai(e.width,e.height)},{label:"Folder",value:mi(t.store.root,e.folder||"/")},{label:"Created",value:nt(e.createdAt)},{label:"Modified",value:nt(e.modifiedAt)}];return d`<div
    class="lightbox"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    aria-label=${e.name}
    @click=${f=>f.target===f.currentTarget&&s.closePreview()}
  >
    ${cd(t,e)}
    <div
      class="lb-stage ${e.type==="image"&&!u?"zoomable":""} ${i.canZoomOut?"zoomed":""}"
      tabindex="-1"
      @click=${f=>f.target===f.currentTarget&&!i.fullscreen&&s.closePreview()}
    >
      ${a||i.fullscreen?d`<sfx-tooltip class="lb-nav prev" text="Previous (←)" floating
            ><button
              aria-label="Previous"
              aria-disabled=${String(!a)}
              @click=${()=>a&&s.openPreview(a)}
            >
              <sfx-icon name="chevron-left" .size=${16}></sfx-icon></button
          ></sfx-tooltip>`:h}
      ${nd(e,t)}
      ${c||i.fullscreen?d`<sfx-tooltip class="lb-nav next" text="Next (→)" floating
            ><button
              aria-label="Next"
              aria-disabled=${String(!c)}
              @click=${()=>c&&s.openPreview(c)}
            >
              <sfx-icon name="chevron-right" .size=${16}></sfx-icon></button
          ></sfx-tooltip>`:h}
      ${i.loading&&!u?d`<div class="lb-loading" role="status" aria-label="Loading preview">
            <sfx-spinner .size=${24}></sfx-spinner>
          </div>`:h}
      ${e.type==="image"&&e.cdnUrl&&!u?ud(i):h}
      ${i.fullscreen?d`<button
            class="lb-fs-close"
            aria-label="Exit fullscreen"
            @click=${()=>i.exitFullscreen()}
          >
            <sfx-icon name="close" .size=${16}></sfx-icon>
          </button>`:h}
    </div>

    <div
      class="preview-divider ${r.active?"active":""}"
      role="separator"
      tabindex="0"
      aria-label="Resize details panel"
      aria-orientation="vertical"
      aria-valuemin=${r.min}
      aria-valuemax=${r.max}
      aria-valuenow=${r.width}
      @pointerdown=${r.start}
      @keydown=${r.onKeydown}
      @dblclick=${r.toggle}
    ></div>
    <aside class="lb-side">
      <div class="lb-side-body">
        <sfx-asset-info collapsible .heading=${"File info"} .rows=${p}></sfx-asset-info>
      </div>
      ${hd(t,e)}
    </aside>
  </div>`}const fd=6e3,gd={error:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",success:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"};function md(t,{onClose:e,onHold:s,onRelease:o}){return t?d`<div
    class="toast ${t.kind}"
    role=${t.kind==="error"?"alert":"status"}
    @pointerenter=${s}
    @pointerleave=${o}
  >
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fill-rule="evenodd" clip-rule="evenodd" d=${gd[t.kind]} />
    </svg>
    <span>${t.text}</span>
    <button aria-label="Close message" @click=${e}>
      <sfx-icon name="close" .size=${12}></sfx-icon>
    </button>
  </div>`:h}function vd(){return d`<span slot="icon" class="dialog-icon danger" aria-hidden="true">
    <svg width="24" height="29" viewBox="0 0 41 50" fill="currentColor">
      <path
        d="M36.53 6.1H28.05V4.63C28.05 2.07 25.98 0 23.42 0H16.82C14.27 0 12.2 2.07 12.2 4.63V6.1H3.91C1.75 6.1 0 7.85 0 10V13.09C0 13.94.69 14.63 1.54 14.63H38.7C39.55 14.63 40.24 13.94 40.24 13.09V10C40.45 7.86 38.68 6 36.53 6.1ZM15.85 7.32V5C15.93 4.17 16.7 3.56 17.53 3.67H23.7C24.52 3.45 25.24 4.17 25.61 5V7.32H15.85Z"
      />
      <path
        d="M38 17.58L36.78 45.58C36.67 48.04 34.64 49.98 32.18 49.98H8.85C6.39 49.98 4.36 48.04 4.25 45.58L3 17.58C2.99 17.3 3.22 17.07 3.51 17.07H37.48C37.77 17.05 38.01 17.29 38 17.58Z"
      />
    </svg>
  </span>`}function bd(t,e){var a;const s=new Map(e.map(c=>[c.uuid,c])),o=t.map(c=>s.get(c)),i=o.map(c=>c==null?void 0:c.size),r=i.every(c=>c!=null)?i.reduce((c,u)=>c+u,0):null,n=t.length===1,l=n?((a=o[0])==null?void 0:a.name)??"this asset":"these assets";return{title:n?"Delete asset":`Delete ${t.length} assets`,size:r==null?"":`${n?"Asset":"Total"} size — ${bt(r)}`,question:`Are you sure you want to delete ${l}?`}}const xd=/^API error: (\d{3})/,wd="ERR_UNAUTHORIZED";function yd(t,e){var r;const s=e instanceof Error?e.message:String(e),o=Number((r=xd.exec(s))==null?void 0:r[1]);if(e instanceof Yo&&e.code===wd||o===403)return"You don’t have permission to do this.";if(o===401)return"Your session has ended. Reload the page.";if(/^(create|rename) /.test(t)){if(o===409||/already (exists|in use|taken)/i.test(s))return"This name is already taken.";if(o===400)return"Try another name."}return o===404?"It may have been moved or deleted.":e instanceof TypeError||/timed out|failed to fetch|network/i.test(s)?"Check your connection and try again.":"Try again."}const ze=(t,e)=>`Couldn’t ${t}. ${yd(t,e)}`,Po=t=>t===1?"file":"files",Jt="checking",$d=72,Re=(t,e)=>`${t} ${e}${t===1?"":"s"}`;function Bt({titles:t,hiddenCount:e}){return t.length?e?`${t.join(", ")} and ${Re(e,"other portal")}`:t.join(", "):Re(e,"portal")}const To=(t,e,s)=>d`<li class="usage-row">
    ${t}
    <span class="usage-text">
      <strong data-tip-cut>${e}</strong>
      <span class="usage-portals" data-tip-cut>${s}</span>
    </span>
  </li>`;function kd(t,e,s=0){if(!t)return h;if(t.status===Jt)return d`<p class="usage-note usage-note--muted" role="status">Checking portals…</p>`;if(t.status===R.FAILED)return d`<p class="usage-note usage-note--muted" role="status">
      Couldn’t check whether portals use this. Deleting may break them.
    </p>`;if(t.status!==R.IN_USE||!t.impact)return h;const{files:o,folders:i,portalCount:r}=t.impact,n=o.length+i.reduce((u,p)=>u+p.fileCount,0),l=s===1&&o.length===1,a=`Deleting will break ${r===1?"this portal":"these portals"}.`,c=l?`This asset is used in ${Bt(o[0].portals)}.`:`${s?`${n} of ${Re(s,"asset")}`:Re(n,"asset")} ${n===1?"is":"are"} used in ${r===1?"a portal":"portals"}.`;return d`<div class="usage-note usage-note--warning" role="alert">
    <svg
      class="usage-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
    <p><strong>${c}</strong> ${a}</p>
    ${l?h:d`<ul class="usage-list" aria-label="Assets used in portals">
          ${o.map(u=>{const p=e(u.uuid);return To(p?vs(p,$d,"usage-thumb"):h,(p==null?void 0:p.name)??u.uuid,Bt(u.portals))})}
          ${i.map(u=>To(d`<sfx-icon class="usage-folder" name="folder" .size=${24}></sfx-icon>`,`${Re(u.fileCount,"asset")} in ${u.path}`,Bt(u.portals)))}
        </ul>`}
  </div>`}function _d(){return d`<span slot="icon" class="dialog-icon" aria-hidden="true">
    <svg width="29" height="29" viewBox="0 0 50 40" fill="currentColor">
      <path
        d="M20.8075 6.12799L20.9251 6.46185H21.2791H48.952C49.0277 6.46185 49.1633 6.51196 49.2975 6.66424C49.4277 6.81215 49.5002 6.99595 49.5002 7.15199V38.8099C49.5002 39.2755 49.1731 39.5 48.952 39.5H1.04846C0.827416 39.5 0.500244 39.2755 0.500244 38.8099V1.20126C0.500244 1.04522 0.572761 0.861418 0.70303 0.713512C0.83715 0.561232 0.972795 0.511119 1.04846 0.511119H16.6669C16.7358 0.511119 16.8058 0.508717 16.8771 0.506267C17.2044 0.495027 17.5618 0.482754 17.9896 0.696438C18.4932 0.948047 19.1593 1.56592 19.7611 3.15792L20.8075 6.12799ZM35.2576 23.6933L35.2698 23.6813L35.2811 23.6684C35.6031 23.3028 35.7204 22.8055 35.7204 22.2668C35.7204 21.9235 35.5814 21.4442 35.2811 21.1033L35.2698 21.0904L35.2576 21.0784L27.1224 13.0259C26.9535 12.7712 26.7033 12.5859 26.4025 12.5128C26.0788 12.434 25.7394 12.495 25.4347 12.6679C24.8615 12.9933 24.5527 13.515 24.5527 14.1738V18.3154H15.8283C14.8361 18.3154 14.2801 19.2305 14.2801 20.0056V24.6471C14.2801 25.6096 15.0012 26.3373 15.8283 26.3373H24.5527V30.4788C24.5527 30.8225 24.6643 31.1494 24.8223 31.4086C24.9627 31.6388 25.1714 31.866 25.4349 31.9882C25.6673 32.1471 25.9489 32.2361 26.2461 32.212C26.5663 32.186 26.8608 32.0322 27.0925 31.7754L35.2576 23.6933Z"
      />
    </svg>
  </span>`}const zo=14;function Bi(t,e,s,o){const{state:i,store:r}=t,n=e.path,l=i.expandedFolders.has(n),a=i.treeChildren[n],c=!!o.sourcePath&&(n===o.sourcePath||n.startsWith(o.sourcePath+"/"));return d`<div role="group">
    <div
      class="tree-row"
      role="treeitem"
      aria-expanded=${l?"true":"false"}
      aria-current=${o.selected===n?"true":"false"}
      aria-disabled=${c?"true":"false"}
      style="padding-left:${s*zo}px${c?";opacity:0.45":""}"
    >
      <button
        class="tree-toggle"
        aria-label=${l?"Collapse":"Expand"}
        ?disabled=${c}
        @click=${u=>{u.stopPropagation(),c||r.toggleFolder(n)}}
      >
        <span class="chev ${l?"open":""}"
          ><sfx-icon name="chevron-right" .size=${16}></sfx-icon
        ></span>
      </button>
      <div
        class="tree-label"
        role="button"
        tabindex=${c?"-1":"0"}
        data-tip=${c?"Can't move a folder into itself":h}
        @click=${()=>!c&&o.onSelect(n)}
        @keydown=${K(()=>!c&&o.onSelect(n))}
      >
        <sfx-icon name="folder" .size=${16}></sfx-icon><span class="truncate">${e.name}</span>
      </div>
    </div>
    ${l?a!=null&&a.length?W(a,u=>u.path,u=>Bi(t,u,s+1,o)):a?d`<div class="tree-empty" style="padding-left:${(s+1)*zo}px">
              No subfolders
            </div>`:h:h}
  </div>`}function Cd(t,e){const{root:s}=t.store,o=t.state.treeChildren[s]??[];return d`<sfx-dialog
    closable
    centered
    kind="confirm"
    heading=${e.title}
    confirmLabel="Move here"
    cancelLabel="Cancel"
    ?confirmDisabled=${(e.alreadyThere||e.denied)??!1}
    style="--sfx-dialog-max-width: 460px"
    @sfx-dialog-confirm=${e.onConfirm}
    @sfx-dialog-cancel=${e.onCancel}
  >
    ${_d()}
    <div class="picker-body">
      <div role="tree">
        <div
          class="tree-row"
          role="treeitem"
          aria-current=${e.selected===s?"true":"false"}
          style="padding-left:0"
        >
          <span class="tree-spacer"></span>
          <div
            class="tree-label"
            role="button"
            tabindex="0"
            @click=${()=>e.onSelect(s)}
            @keydown=${K(()=>e.onSelect(s))}
          >
            <sfx-icon name="folder" .size=${16}></sfx-icon
            ><span class="truncate">${_t(s)}</span>
          </div>
        </div>
        ${W(o,i=>i.path,i=>Bi(t,i,1,e))}
      </div>
    </div>
    <div class="dest">
      Destination:
      <strong data-tip-cut>${sl(s,e.selected)}</strong>
    </div>
    <p class="dest-denied" role="status">
      ${e.denied?"You don’t have permission to move anything into this folder":h}
    </p>
  </sfx-dialog>`}var Sd=Object.defineProperty,S=(t,e,s,o)=>{for(var i=void 0,r=t.length-1,n;r>=0;r--)(n=t[r])&&(i=n(e,s,i)||i);return i&&Sd(e,s,i),i};const Ed=10*6e4;var le;const C=(le=class extends ${constructor(){super(...arguments),this.store=new He(void 0),this.controller=new Ia(this,this.store),this.marquee=new fs(this,{queryCards:e=>Array.from(e.querySelectorAll("[data-uuid]")).filter(s=>s.dataset.uuid).map(s=>({uuid:s.dataset.uuid,el:s})),getSelection:e=>e.shiftKey||e.metaKey||e.ctrlKey?this.store.getState().selection:[],setSelection:e=>this.store.setSelection(e)}),this.stage=new Ya(this),this.layout=new qa(this,()=>this.sidebarResize.width),this.sidebarResize=new oo(this,{cssVar:"--sfx-ld-sidebar-w",storageKey:"sfx-ld-sidebar-w",min:180,max:480,initial:240,handle:"right",onChange:()=>this.layout.measure()}),this.previewResize=new oo(this,{cssVar:"--sfx-ld-preview-w",min:360,max:()=>Math.min(768,window.innerWidth-400),initial:460,handle:"left"}),this.tips=new Wa(this),this.initToken=0,this.previewAsset=null,this.mobileNavOpen=!1,this.closedSections=new Set,this.uploadOpen=!1,this.uploadFolder="/",this.uploadDone=!1,this.uploadRunning=!1,this.failedUploads=new Set,this.uploaderError=null,this.toast=null,this.initError=null,this.firstLoadDone=!1,this.listedPlace="",this.dialog=null,this.deleteUsage=null,this.deletingCount=0,this.usageChecker=null,this.usageCheckAbort=null,this.movePicker=null,this.pickerPath="/",this.renaming=null,this.downloadAsset=null,this.dl={format:"jpeg",quality:"excellent",width:0,height:0,lock:!0,sizePreset:"original"},this.downloadCopied=!1,this.copiedUrlOf=null,this.prevFocus=null,this.previewOpener=null,this.debouncedSearch=li(e=>this.store.setSearch(e),250),this.infiniteScroll=new Ga(this,()=>void this.store.loadMore()),this.onKeydown=e=>{if(this.previewAsset&&!this.dialog&&!this.movePicker&&!this.downloadAsset&&!this.uploadOpen&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){this.navigatePreview(e.key==="ArrowRight"?1:-1);return}e.key==="Escape"&&(this.closeRowMenus()||(this.dialog?this.closeDialog(null):this.movePicker?this.closeMove():this.downloadAsset?this.closeDownload():this.uploadOpen&&this.uploaderError?this.closeUpload():this.previewAsset?this.closePreview():this.layout.current.narrow&&this.mobileNavOpen&&(this.mobileNavOpen=!1)))},this.onClick=e=>{this.closeRowMenus(e.composedPath())},this.onScrollClose=()=>{this.renderRoot.querySelectorAll("details.row-menu[open]").forEach(e=>e.open=!1)},this.displaySigning=on(),this.containerCdn=null}navigatePreview(e){const s=this.store.getState().assets,o=s.findIndex(r=>{var n;return r.uuid===((n=this.previewAsset)==null?void 0:n.uuid)}),i=o>=0?s[o+e]:void 0;i&&(this.closeRowMenus(),this.openPreview(i))}closeRowMenus(e=[]){let s=!1;return this.renderRoot.querySelectorAll("details.row-menu[open]").forEach(o=>{var i;if(!e.includes(o)){const r=o.contains(this.renderRoot.activeElement);o.open=!1,r&&((i=o.querySelector("summary"))==null||i.focus({preventScroll:!0})),s=!0}}),s}keyboardFocus(){const e=this.renderRoot.activeElement;return e!=null&&e.matches(":focus-visible")?e:null}captureFocus(){this.prevFocus=this.renderRoot.activeElement}restoreFocus(){var s,o;const e=this.prevFocus;this.prevFocus=null,(s=e==null?void 0:e.focus)==null||s.call(e),this.previewAsset&&!this.renderRoot.activeElement&&((o=this.renderRoot.querySelector(".lightbox"))==null||o.focus({preventScroll:!0}))}closeMove(){this.movePicker=null,this.restoreFocus()}get features(){var o,i;const e={...Za,...((o=this.config)==null?void 0:o.features)??{}},s=!!((i=this.config)!=null&&i.uploader)||!!customElements.get("sfx-uploader");return{...e,upload:e.upload&&s}}connectedCallback(){super.connectedCallback(),this.displaySigning.connect(),this.addEventListener("keydown",this.onKeydown),this.addEventListener("click",this.onClick),this.renderRoot.addEventListener("scroll",this.onScrollClose,!0),window.addEventListener("scroll",this.onScrollClose,!0),customElements.whenDefined("sfx-uploader").then(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.displaySigning.disconnect(),this.removeEventListener("keydown",this.onKeydown),this.removeEventListener("click",this.onClick),this.renderRoot.removeEventListener("scroll",this.onScrollClose,!0),window.removeEventListener("scroll",this.onScrollClose,!0),this.infiniteScroll.disconnect(),this.debouncedSearch.cancel(),this.store.dispose(),clearTimeout(this.toastTimer),clearTimeout(this.copiedTimer),this.toast=null,this.copiedUrlOf=null}willUpdate(e){this.firstLoadDone&&this.loadPermissions(),this.controller.state.loading||(this.listedPlace=this.place()),e.has("previewAsset")&&(this.stage.show(this.previewAsset),e.get("previewAsset")||this.previewResize.reset())}loadPermissions(){const{upload:e,createFolder:s,rename:o,move:i,delete:r}=this.features;if(!(e||s||o||i||r))return;const n=[this.store.currentFolderPath,...bi(this.store.getState())];this.movePicker&&n.push(this.pickerPath);for(const l of n)this.store.loadFolderPermissions(l);this.previewAsset&&this.store.loadFilePermissions(this.previewAsset.uuid)}updated(e){e.has("previewAsset")&&this.syncPreviewFocus(!e.get("previewAsset")),e.has("config")&&this.config&&this.init(),this.updateScrollObserver();const s=this.renderRoot.querySelector(".content");s&&this.marquee.attach(s)}updateScrollObserver(){if(typeof IntersectionObserver>"u")return;const e=this.renderRoot.querySelector(".content"),s=this.renderRoot.querySelector(".scroll-sentinel");if(!e||!s){this.infiniteScroll.disconnect();return}this.infiniteScroll.observe(s,e,"600px")}async init(){var o,i,r;if(!this.config)return;const e=++this.initToken,s=this.displaySigning.start();this.containerCdn=null,this.initError=null,this.firstLoadDone=!1;try{const n=await is.create(this.config.auth,this.config.apiDomain);if(e!==this.initToken)return;const l=jt(this.config.auth),a={containerToken:l.container};this.displaySigning.set(s,a),this.usageChecker=Jn({client:n,container:l.container,baseUrl:(o=this.config.portals)==null?void 0:o.baseUrl});const c=await n.get("/public/settings").catch(()=>null);if(e!==this.initToken)return;const u=Gr((r=(i=c==null?void 0:c.settings)==null?void 0:i.hostnames)==null?void 0:r.cdn);u&&(this.displaySigning.set(s,{...a,containerCdn:u}),Yr(u)||(this.containerCdn=u)),this.store.dispose(),this.store=new He(n,{rootFolder:this.config.rootFolder,favourites:this.config.favourites??new kn,onScopeChange:p=>{this.mobileNavOpen=!1,this.toast=null,p.type==="folder"&&this.emit("folder-open",{path:p.value??this.store.root})}}),this.controller.setStore(this.store),await this.store.init(),e===this.initToken&&(this.firstLoadDone=!0)}catch(n){if(e!==this.initToken)return;console.error("[light-dam]",n),this.initError=ze("open the library",n),this.requestUpdate()}}emit(e,s){this.dispatchEvent(new CustomEvent(e,{detail:s,bubbles:!0,composed:!0}))}async run(e,s){this.toast=null;try{await s}catch(o){console.error("[light-dam]",o),this.showToast(ze(e,o))}}showToast(e,s="error",o=!1){this.toast={text:e,kind:s,stays:o},this.startToastTimer()}startToastTimer(){var e;clearTimeout(this.toastTimer),(e=this.toast)!=null&&e.stays||(this.toastTimer=setTimeout(()=>this.toast=null,fd))}promptDialog(e,s="",o={}){return this.captureFocus(),new Promise(i=>{this.dialogResolve=i,this.dialog={kind:"prompt",title:e,value:s,placeholder:o.placeholder,confirmLabel:o.confirmLabel??"OK"}})}confirmDialog(e,s,o={}){return this.captureFocus(),new Promise(i=>{this.dialogResolve=r=>i(r!==null),this.dialog={kind:"confirm",title:e,message:s,confirmLabel:o.confirmLabel??"Confirm",danger:o.danger,question:o.question}})}startUsageCheck(e){this.deletingCount=e.files.length;const s=this.usageChecker;if(!s)return;const o=new AbortController;this.usageCheckAbort=o,this.deleteUsage={status:Jt},s.check(e,o.signal).then(i=>{this.usageCheckAbort===o&&(this.deleteUsage=i)})}stopUsageCheck(){var e;(e=this.usageCheckAbort)==null||e.abort(),this.usageCheckAbort=null,this.deleteUsage=null}closeDialog(e){this.dialog=null,this.stopUsageCheck();const s=this.dialogResolve;this.dialogResolve=void 0,this.restoreFocus(),s==null||s(e)}syncPreviewFocus(e){const s=this.renderRoot,o=s.querySelector(".lightbox");if(!o){const i=this.previewOpener;this.previewOpener=null,i!=null&&i.isConnected&&!s.activeElement&&i.focus({preventScroll:!0});return}e&&(this.previewOpener=this.keyboardFocus()),!(this.dialog||this.movePicker||this.downloadAsset)&&(o.contains(s.activeElement)||o.focus({preventScroll:!0}))}openPreview(e){this.previewAsset=e,this.emit("asset-select",{asset:e})}closePreview(){this.previewAsset=null}validFolderName(e){if(!e)return!1;const s=po("",e,!1);return s&&this.showToast(s),!s}toggleSection(e){const s=new Set(this.closedSections);s.delete(e)||s.add(e),this.closedSections=s}async newFolder(){const e=await this.promptDialog("New folder","",{placeholder:"Folder name",confirmLabel:"Create"});this.validFolderName(e)&&(this.closedSections.has("folders")&&this.toggleSection("folders"),this.run("create the folder",this.store.createFolder(e)))}renameAsset(e){this.renaming={uuid:e.uuid,place:"preview",name:e.name}}renameFolder(e,s,o){const i=this.keyboardFocus()!==null;this.renaming={uuid:e,place:o,name:s,byKeyboard:i}}cancelRename(){const e=this.renaming;this.renaming=null,e&&this.focusRenamed(e)}async commitRename(e,s=!1){const o=this.renaming;if(!o||o.saving)return;const i=e.trim();if(!i||i===o.name)return this.cancelRename();const r=o.place==="preview",n=po(o.name,i,r);if(n){s?(this.renaming=null,this.showToast(n)):this.renaming={...o,error:n};return}const l={...o,error:void 0,saving:!0};this.renaming=l,r?await this.saveAssetName(o.uuid,i):await this.run("rename the folder",this.store.renameFolderById(o.uuid,i)),this.renaming===l&&(this.renaming=null,await this.focusRenamed(o))}async focusRenamed({uuid:e,place:s,byKeyboard:o}){var n;if(s!=="preview"&&!o)return;await this.updateComplete;const i=this.renderRoot;if(i.activeElement)return;const r=s==="preview"?".lightbox":`[data-renamed="${s}:${e}"]`;(n=i.querySelector(r))==null||n.focus({preventScroll:!0})}async saveAssetName(e,s){var o;if(await this.run("rename the file",this.store.renameAsset(e,s)),((o=this.previewAsset)==null?void 0:o.uuid)===e){const i=this.store.getState().assets.find(r=>r.uuid===e);i?this.previewAsset=i:this.closePreview()}}async deleteAssets(e){const s=e.length;if(!s)return;this.startUsageCheck({files:e.map(l=>({uuid:l})),folders:[]});const{title:o,size:i,question:r}=bd(e,this.store.getState().assets);await this.confirmDialog(o,i,{confirmLabel:"Delete",danger:!0,question:r})&&(this.closePreview(),this.run(`delete the ${Po(s)}`,this.store.deleteAssets(e)))}moveAssets(e){e.length&&(this.captureFocus(),this.pickerPath=this.store.currentFolderPath,this.movePicker={kind:"assets",uuids:e},this.revealInPicker(this.pickerPath))}async revealInPicker(e){const{root:s}=this.store,o=gs(s,e);for(let l=1;l<o.length;l++){const a=Kt(s,o.slice(0,l));this.store.getState().expandedFolders.has(a)||await this.store.toggleFolder(a)}if(await this.updateComplete,this.pickerPath!==e)return;const i=this.renderRoot.querySelector(".picker-body"),r=i==null?void 0:i.querySelector('[aria-current="true"]');if(!i||!r)return;const n=r.getBoundingClientRect().top-i.getBoundingClientRect().top;i.scrollTop+=n-(i.clientHeight-r.offsetHeight)/2}moveFolder(e,s){this.captureFocus(),this.pickerPath=this.store.root,this.movePicker={kind:"folder",uuid:e,name:s}}confirmMove(){const e=this.movePicker,s=this.pickerPath;if(e){if(e.kind==="folder"){const o=this.store.findFolderPath(e.uuid);if(o&&(s===o||s.startsWith(o+"/"))){this.showToast("Can’t move a folder into itself.");return}}this.closeMove(),e.kind==="assets"?(this.closePreview(),this.run(`move the ${Po(e.uuids.length)}`,this.store.moveAssets(e.uuids,s))):this.run("move the folder",this.store.moveFolderById(e.uuid,s))}}async deleteFolder(e,s){const o=this.store.findFolderPath(e);o?this.startUsageCheck({files:[],folders:[{uuid:e,path:o}]}):this.usageChecker&&(this.deleteUsage={status:R.FAILED}),await this.confirmDialog(`Delete folder "${s}"?`,"Its contents will be removed.",{confirmLabel:"Delete",danger:!0})&&this.run("delete the folder",this.store.deleteFolderById(e))}download(e){e.cdnUrl&&this.triggerDownload(j(e.cdnUrl,{download:1}))}triggerDownload(e){const s=document.createElement("iframe");s.style.display="none",s.src=e,s.addEventListener("load",()=>{s.contentDocument||(s.remove(),this.showToast("Couldn’t download the file. Try again."))}),document.body.append(s),window.setTimeout(()=>s.remove(),Ed)}async copyUrl(e){!e.cdnUrl||!await this.copyText(e.cdnUrl,"Link copied")||(this.copiedUrlOf=e.uuid,clearTimeout(this.copiedTimer),this.copiedTimer=setTimeout(()=>this.copiedUrlOf=null,2e3))}async copyText(e,s){try{if(!navigator.clipboard)throw new Error("clipboard unavailable");return await navigator.clipboard.writeText(e),this.showToast(s,"success"),!0}catch{return this.showToast(`Copy unavailable — link: ${e}`,"error",!0),!1}}static canTransform(e){return e.type==="image"&&(e.fileType??"").toLowerCase().indexOf("svg")===-1}openDownloadOptions(e){if(!e.cdnUrl||!le.canTransform(e)){this.download(e);return}this.captureFocus();const s=(e.name.split(".").pop()??"").toLowerCase(),o=s==="png"||s==="webp"||s==="gif"?s:"jpeg";this.dl={format:o,quality:"excellent",width:e.width??0,height:e.height??0,lock:!0,sizePreset:"original"},this.downloadCopied=!1,this.downloadAsset=e}closeDownload(){this.downloadAsset=null,this.restoreFocus()}setDl(e){this.dl={...this.dl,...e},this.downloadCopied=!1}setDlDimension(e,s){if(!Number.isFinite(s)||s<0)return;if(!s&&this.dl.lock)return this.applyResizePreset("original");const o=this.downloadAsset,i=(o==null?void 0:o.width)??0,r=(o==null?void 0:o.height)??0;if(this.dl.lock&&i&&r){const n=i/r,l=Math.round(e==="width"?s/n:s*n);this.setDl({[e]:s,[e==="width"?"height":"width"]:l,sizePreset:null})}else this.setDl({[e]:s,sizePreset:null})}applyResizePreset(e){const s=this.downloadAsset,o=(s==null?void 0:s.width)??0,i=(s==null?void 0:s.height)??0;if(e==="original"||!o||!i){this.setDl({width:o,height:i,sizePreset:e});return}const r=Cn[e],n=Math.min(1,r/Math.max(o,i));this.setDl({width:Math.round(o*n),height:Math.round(i*n),sizePreset:e})}transformOpts(){const e=this.downloadAsset,{format:s,quality:o,width:i,height:r}=this.dl,n=i!==(e.width??0)||r!==(e.height??0);return{format:s,quality:_n[o],width:n&&i||void 0,height:n&&r||void 0}}outputUrl(e,s){const o={containerToken:this.config?jt(this.config.auth).container:null,containerCdn:this.containerCdn};return Zr(j(ns(e,o),En(s)),o)}downloadTransformed(){const e=this.downloadAsset;e!=null&&e.cdnUrl&&this.triggerDownload(this.outputUrl(e.cdnUrl,{...this.transformOpts(),downloadAs:e.name}))}async copyEmbedLink(){const e=this.downloadAsset;if(!(e!=null&&e.cdnUrl))return;await this.copyText(this.outputUrl(e.cdnUrl,this.transformOpts()),"Link copied")&&(this.downloadCopied=!0)}toggleFavourite(e){this.store.toggleFavourite(e.uuid)}searchInput(e){this.debouncedSearch(e.trim())}clearSearch(){var s;this.debouncedSearch.cancel();const e=(s=this.shadowRoot)==null?void 0:s.querySelector(".search input");e&&(e.value="",e.focus()),this.store.getState().searchQuery&&this.store.setSearch("")}toggleMobileNav(){this.mobileNavOpen=!this.mobileNavOpen}openUpload(){this.openUploadFlow()}closeUpload(){const e=this.renderRoot.querySelector("sfx-uploader");e?e.close():this.onUploadClosed(!0)}onUploadClosed(e=this.focusIsInUploader()){this.uploadOpen=!1,this.uploadRunning=!1,this.failedUploads.clear(),this.uploaderError=null,e?this.restoreFocus():this.prevFocus=null}focusIsInUploader(){var s;const e=this.renderRoot.activeElement;return e?e.localName==="sfx-uploader":!!((s=document.activeElement)!=null&&s.closest("[data-sfx-upload-float]"))}async openUploadFlow(){var s,o;if(this.captureFocus(),this.uploaderError=null,(!this.uploadOpen||this.uploadDone)&&(this.uploadFolder=this.store.currentFolderPath),this.uploadDone=!1,!customElements.get("sfx-uploader"))try{if(await((o=(s=this.config)==null?void 0:s.uploader)==null?void 0:o.call(s)),!customElements.get("sfx-uploader"))throw new Error("<sfx-uploader> is not registered")}catch(i){console.error("[light-dam]",i),this.uploaderError=ze("open the upload window",i),this.uploadOpen=!0;return}this.uploadOpen=!0,await this.updateComplete;const e=this.renderRoot.querySelector("sfx-uploader");e==null||e.open()}uploaderConfig(){const e=this.config,s=this.uploadFolder,o=this.uploaderConfigCache;if((o==null?void 0:o.source)===e&&o.folder===s)return o.value;const i={auth:e.auth,apiDomain:e.apiDomain,targetFolder:s,showTargetFolder:!0,mode:"modal",minimizeOnUpload:!0};return this.uploaderConfigCache={source:e,folder:s,value:i},i}onUploadStarted(){this.uploadRunning=!0,this.uploadDone=!1}onUploadAllComplete(e){var s,o;this.uploadRunning=!1,this.failedUploads=new Set((o=(s=e.detail)==null?void 0:s.failed)==null?void 0:o.map(i=>i.id)),this.releaseUploadFolder(),this.refreshAfterUpload()}onFileUploaded(e){this.failedUploads.delete(e.detail.file.id)&&(this.releaseUploadFolder(),this.refreshAfterUpload())}onUploadFileRemoved(e){this.failedUploads.delete(e.detail.file.id)&&this.releaseUploadFolder()}onUploadCancel(){this.uploadRunning&&(this.uploadRunning=!1,this.failedUploads.clear(),this.releaseUploadFolder(),this.refreshAfterUpload())}releaseUploadFolder(){this.uploadDone=!this.uploadRunning&&!this.failedUploads.size}refreshAfterUpload(){this.store.load(),this.store.refreshCountsSoon()}place(){const{type:e,value:s}=this.controller.state.scope;return`${e}:${Gt(s??"")}`}listCtx(e){return!e.state.loading||this.listedPlace===this.place()?e:{...e,state:{...e.state,assets:[],folders:[],truncated:!1}}}ctx(){return{state:this.controller.state,store:this.store,features:this.features,mobileNavOpen:this.mobileNavOpen,layout:this.layout.current,previewAsset:this.previewAsset,renaming:this.renaming,stage:this.stage,previewResize:this.previewResize,copiedUrlOf:this.copiedUrlOf,closedSections:this.closedSections,actions:this}}render(){var o,i;if(!this.config)return d`<div class="state">Set the <code>config</code> property to start.</div>`;const e=this.ctx(),s=this.listCtx(e);return d`
      <div
        class="layout ${e.layout.narrow?"narrow":""} ${e.layout.compact?"compact":""} ${e.layout.tight?"tight":""} ${this.mobileNavOpen?"nav-open":""}"
      >
        ${fl(e)}
        <div
          class="sidebar-resizer ${this.sidebarResize.active?"active":""}"
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize sidebar"
          @pointerdown=${this.sidebarResize.start}
        ></div>
        <div
          class="nav-backdrop"
          aria-hidden="true"
          @click=${()=>this.mobileNavOpen=!1}
        ></div>
        <div class="main">
          ${jl(s)} ${ql(s)} ${Ol(s)}
          <div class="content">${this.renderContent(s)}${this.renderMarquee()}</div>
          ${Vl(e)} ${pd(e)}
        </div>
      </div>
      ${this.renderUpload()} ${this.renderDownload()}
      ${this.dialog?d`<sfx-dialog
            closable
            kind=${this.dialog.kind}
            heading=${this.dialog.title}
            message=${this.dialog.message??""}
            value=${this.dialog.value??""}
            placeholder=${this.dialog.placeholder??""}
            confirmLabel=${((o=this.deleteUsage)==null?void 0:o.status)===R.IN_USE?"Delete anyway":this.dialog.confirmLabel}
            ?danger=${this.dialog.danger??!1}
            ?centered=${this.dialog.danger??!1}
            ?confirmDisabled=${((i=this.deleteUsage)==null?void 0:i.status)===Jt}
            @sfx-dialog-confirm=${r=>{var n;return this.closeDialog(((n=this.dialog)==null?void 0:n.kind)==="prompt"?r.detail.value||null:"ok")}}
            @sfx-dialog-cancel=${()=>this.closeDialog(null)}
            >${this.dialog.danger?vd():h}
            ${this.dialog.question?d`<p class="delete-question">${this.dialog.question}</p>`:h}
            ${kd(this.deleteUsage,r=>this.store.getState().assets.find(n=>n.uuid===r),this.deletingCount)}</sfx-dialog
          >`:h}
      ${this.renderMove(e)}
      ${md(this.toast,{onClose:()=>this.toast=null,onHold:()=>clearTimeout(this.toastTimer),onRelease:()=>this.startToastTimer()})}
      <sfx-tooltip class="tip" floating multiline aria-hidden="true"></sfx-tooltip>
    `}renderDownload(){const e=this.downloadAsset;if(!e)return h;const s=["webp","jpeg","png","gif"],o=[{v:"excellent",label:"Excellent"},{v:"good",label:"Good"},{v:"fair",label:"Fair"}],i=[{v:"original",label:"Original",short:"Original"},{v:"fullhd",label:"Full HD",short:"Full HD"},{v:"large",label:"Large",short:"LG"},{v:"medium",label:"Medium",short:"MD"},{v:"small",label:"Small",short:"SM"}],r=(n,l)=>{const a=this.dl.sizePreset==="original"?"":String(this.dl[n]||"");return d`<div class="dl-field">
        <label for="dl-${n}">${l}</label>
        <div class="suffix-input">
          <input
            id="dl-${n}"
            type="number"
            min="1"
            placeholder=${e[n]||"Original"}
            .value=${a}
            @input=${c=>this.setDlDimension(n,Number(c.target.value))}
          />
          <span>px</span>
        </div>
      </div>`};return d`<sfx-dialog
      closable
      divided
      class="dl-dialog"
      kind="confirm"
      heading="Download options"
      @sfx-dialog-cancel=${()=>this.closeDownload()}
    >
      <div class="dl-body">
        <div class="dl-field">
          <span class="dl-label">Format</span>
          <sfx-radio-group
            aria-label="Format"
            direction="horizontal"
            .value=${this.dl.format}
            .options=${s.map(n=>({value:n,label:n.toUpperCase()}))}
            @sfx-change=${n=>this.setDl({format:n.detail.value})}
          ></sfx-radio-group>
        </div>
        <div class="dl-field">
          <span class="dl-label">Quality</span>
          <sfx-dropdown
            class="dl-quality"
            .value=${this.dl.quality}
            .options=${o.map(n=>({value:n.v,label:n.label}))}
            @sfx-change=${n=>this.setDl({quality:n.detail.value})}
          ></sfx-dropdown>
        </div>
        <div class="dl-dims">
          ${r("width","Width")}
          <button
            class="lock"
            aria-label="Lock proportions"
            aria-pressed=${this.dl.lock?"true":"false"}
            data-tip=${this.dl.lock?"Aspect ratio locked":"Aspect ratio unlocked"}
            @click=${()=>this.setDl({lock:!this.dl.lock})}
          >
            <sfx-icon
              name=${this.dl.lock?"lock-keyhole":"lock-keyhole-open"}
              .size=${20}
            ></sfx-icon>
          </button>
          ${r("height","Height")}
        </div>
        <div class="dl-presets">
          ${i.map(n=>d`<button
                class="link"
                aria-pressed=${this.dl.sizePreset===n.v?"true":"false"}
                aria-label=${n.label}
                @click=${()=>this.applyResizePreset(n.v)}
              >
                <span class="long">${n.label}</span><span class="short">${n.short}</span>
              </button>`)}
          <sfx-tooltip
            floating
            multiline
            text="Resize to standardized measures or quickly revert to original."
            ><span class="dl-info" role="img" tabindex="0" aria-label="About sizes"
              ><sfx-icon name="info" .size=${16}></sfx-icon></span
          ></sfx-tooltip>
        </div>
      </div>
      <div slot="footer" class="dl-footer">
        <button @click=${()=>void this.copyEmbedLink()}>
          <sfx-icon name="link" .size=${16}></sfx-icon> ${this.downloadCopied?"Copied":"Copy link"}
        </button>
        <button class="primary" @click=${()=>this.downloadTransformed()}>
          <sfx-icon name="download" .size=${16}></sfx-icon> Download
        </button>
      </div>
    </sfx-dialog>`}isAlreadyIn(e,s){const o=r=>r.replace(/^\/+|\/+$/g,"");if(e.kind==="folder"){const r=this.store.findFolderPath(e.uuid);return r!=null&&o(r.replace(/[^/]+\/*$/,""))===o(s)}const i=new Map(this.store.getState().assets.map(r=>[r.uuid,r.folder]));return e.uuids.every(r=>{const n=i.get(r);return n!=null&&o(n)===o(s)})}renderMove(e){const s=this.movePicker;if(!s)return h;const o=s.kind==="assets"?`Move ${s.uuids.length} asset${s.uuids.length>1?"s":""}`:`Move “${s.name}”`;return Cd(e,{title:o,selected:this.pickerPath,sourcePath:s.kind==="folder"?this.store.findFolderPath(s.uuid):void 0,alreadyThere:this.isAlreadyIn(s,this.pickerPath),denied:ye(e.state,this.pickerPath,s.kind==="assets"?"FILE_UPLOAD":"DIR_CREATE"),onSelect:i=>this.pickerPath=i,onConfirm:()=>this.confirmMove(),onCancel:()=>this.closeMove()})}renderMarquee(){if(!this.marquee.isActive)return h;const{x:e,y:s,width:o,height:i}=this.marquee.rect;return d`<div
      class="marquee-box"
      aria-hidden="true"
      style="left:${e}px;top:${s}px;width:${o}px;height:${i}px"
    ></div>`}retryLoad(){this.initError?this.init():this.store.load()}renderContent(e){const{assets:s,loading:o,error:i}=e.state,r=this.initError??(i&&ze("load the files",i));if(r&&!s.length)return d`<div class="state error-state">
        <sfx-icon name="x-circle" .size=${28}></sfx-icon>
        <p>${r}</p>
        <button class="btn" @click=${()=>this.retryLoad()}>Retry</button>
      </div>`;const n=St(e);if(!s.length&&!n.length)return!o&&this.firstLoadDone?this.renderEmptyState(e):e.state.viewMode==="list"?$o(e,!0):Oi(e);const l=n.length>0,a=!l||!this.closedSections.has("assets"),c=()=>d`
      ${l?Qt(e,"folders","Folders",n.length):h}
      ${this.closedSections.has("folders")?h:wl(e,n)}
      ${l&&s.length?Qt(e,"assets","Assets",bs(e)):h}
      ${s.length&&a?vl(e):h}
    `;return d`${this.renderTruncation(e)}${e.state.viewMode==="grid"?c():$o(e)}${a?this.renderLoadMore(e):h}`}renderEmptyState(e){const{scope:s,searchQuery:o}=e.state,i=e.store.activeFilterCount>0,r=(l,a,c,u=h)=>d`<div class="state empty-state">
        <sfx-icon name=${l} .size=${48}></sfx-icon>
        <p class="empty-title">${a}</p>
        <p>${c}</p>
        ${u}
      </div>`;if(o||i)return r("search","No assets found","Try adjusting your search or filters",i?d`<button class="btn" @click=${()=>e.store.clearFilters()}>
              Clear filters
            </button>`:h);if(s.type==="favourites")return r("star","No favourites yet","Star assets to see them here");if(s.type==="label")return r("tag","No assets in this label","Assets added to this label will appear here");if(!e.features.upload)return r("folder-open","This folder is empty","No folders or files found here");const n=ye(e.state,e.store.currentFolderPath,"FILE_UPLOAD");return r("folder-open","This folder is empty","Upload files to see them here",d`<button
        class="btn primary"
        aria-disabled=${n?"true":h}
        aria-description=${n?L:h}
        data-tip=${n?L:h}
        @click=${()=>!n&&this.openUpload()}
      >
        <sfx-icon name="upload" .size=${16}></sfx-icon> Upload files
      </button>`)}renderTruncation(e){return e.state.truncated?d`<div class="trunc-note">
      Showing the first ${e.state.assets.length} favourites — too many to load them all.
    </div>`:h}renderLoadMore(e){const{hasMore:s,loadingMore:o,total:i,assets:r,error:n}=e.state;return n&&r.length?d`<div class="load-more error">
        ${ze("load more files",n)}
        <button class="ghost" @click=${()=>void this.store.loadMore()}>Retry</button>
      </div>`:s?d`<div class="scroll-sentinel" aria-hidden="true"></div>
        ${o?d`<div class="load-more">Loading more…</div>`:h}`:i>r.length||r.length>=Vt?d`<div class="load-more done">All ${r.length} loaded</div>`:h}renderUpload(){return this.uploadOpen?this.uploaderError?d`<div
        class="overlay"
        @click=${e=>e.target===e.currentTarget&&this.closeUpload()}
      >
        <div class="dialog prompt" role="dialog" aria-modal="true" aria-label="Upload assets">
          <header>
            Upload
            <span class="spacer"></span>
            <button
              class="ghost icon"
              aria-label="Close"
              data-tip="Close"
              @click=${()=>this.closeUpload()}
            >
              <sfx-icon name="close" .size=${16}></sfx-icon>
            </button>
          </header>
          <div class="pad"><div class="state">${this.uploaderError}</div></div>
        </div>
      </div>`:d`<sfx-uploader
      .config=${this.uploaderConfig()}
      @sfx-upload-started=${this.onUploadStarted}
      @sfx-cancel=${this.onUploadCancel}
      @sfx-file-removed=${this.onUploadFileRemoved}
      @sfx-upload-complete=${this.onFileUploaded}
      @sfx-all-complete=${this.onUploadAllComplete}
      @sfx-close=${()=>this.onUploadClosed()}
    ></sfx-uploader>`:h}},le.styles=Xa,le);S([b({attribute:!1})],C.prototype,"config");S([x()],C.prototype,"previewAsset");S([x()],C.prototype,"mobileNavOpen");S([x()],C.prototype,"closedSections");S([x()],C.prototype,"uploadOpen");S([x()],C.prototype,"uploadFolder");S([x()],C.prototype,"uploaderError");S([x()],C.prototype,"toast");S([x()],C.prototype,"initError");S([x()],C.prototype,"firstLoadDone");S([x()],C.prototype,"dialog");S([x()],C.prototype,"deleteUsage");S([x()],C.prototype,"movePicker");S([x()],C.prototype,"pickerPath");S([x()],C.prototype,"renaming");S([x()],C.prototype,"downloadAsset");S([x()],C.prototype,"dl");S([x()],C.prototype,"downloadCopied");S([x()],C.prototype,"copiedUrlOf");let Ad=C;customElements.get("sfx-light-dam")||customElements.define("sfx-light-dam",Ad);const Md="modulepreload",Pd=function(t){return"/light-dam/"+t},Lo={},X=function(e,s,o){let i=Promise.resolve();if(s&&s.length>0){let n=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),a=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=n(s.map(c=>{if(c=Pd(c),c in Lo)return;Lo[c]=!0;const u=c.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":Md,u||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),u)return new Promise((v,m)=>{f.addEventListener("load",v),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(n){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=n,window.dispatchEvent(l),!l.defaultPrevented)throw n}return i.then(n=>{for(const l of n||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})},Td=[{pattern:"/",load:()=>X(()=>import("./landing-B8-BK3cc.js"),[]).then(t=>t.default)},{pattern:"/demo",load:()=>X(()=>import("./demo-Do_YkEXJ.js"),[]).then(t=>t.default)},{pattern:"/docs/getting-started",load:()=>X(()=>import("./getting-started-C_mtYmQK.js"),__vite__mapDeps([0,1])).then(t=>t.default)},{pattern:"/docs/configuration",load:()=>X(()=>import("./configuration-DuwsWNtf.js"),__vite__mapDeps([2,1])).then(t=>t.default)},{pattern:"/docs/events",load:()=>X(()=>import("./events-CwV0mp9R.js"),__vite__mapDeps([3,1])).then(t=>t.default)},{pattern:"/docs/theming",load:()=>X(()=>import("./theming-DUhOZ7aw.js"),__vite__mapDeps([4,1])).then(t=>t.default)},{pattern:"/docs/frameworks",load:()=>X(()=>import("./frameworks-BIe3HjrL.js"),__vite__mapDeps([5,1])).then(t=>t.default)}];let ge=null,Do=0;function zd(t){const e=document.getElementById("content"),s=document.getElementById("sidebar"),o=document.getElementById("sidebar-docs"),i=document.querySelectorAll(".topbar-nav-link");async function r(){var O,F;const n=location.hash.slice(1)||"/",l=!n.startsWith("/");if(l&&ge){(O=document.getElementById(n))==null||O.scrollIntoView({behavior:"smooth"});return}const a=l?"/":n,c=++Do;ge!=null&&ge.destroy&&ge.destroy();const u=Td.find(se=>se.pattern===a);if(!u){location.hash="#/";return}const p=a.startsWith("/docs/"),f=a==="/demo",v=p,m=a==="/";s.classList.toggle("hidden",!v),document.body.classList.toggle("has-sidebar",v),document.body.classList.toggle("is-home",m),document.body.classList.toggle("is-demo",f),o.classList.toggle("hidden",!p),s.querySelectorAll(".sidebar-link").forEach(se=>{se.classList.toggle("active",se.getAttribute("data-route")===a)});const w=p?"docs":f?"demo":"home";i.forEach(se=>{se.classList.toggle("active",se.getAttribute("data-section")===w)}),s.classList.remove("mobile-open"),l||window.scrollTo(0,0);const k=await u.load();c===Do&&(ge=k,e.innerHTML=k.render(),k.init&&k.init(t),l&&((F=document.getElementById(n))==null||F.scrollIntoView({behavior:"smooth"})))}window.addEventListener("hashchange",r),r()}const ji="sfx-light-dam-demo-auth",Oo={mode:"sass-key",container:"",sassKey:"",securityTemplateId:"",apiDomain:""};function xs(){try{const t=localStorage.getItem(ji);if(t)return{...Oo,...JSON.parse(t)}}catch{}return{...Oo}}function Ld(t){localStorage.setItem(ji,JSON.stringify(t))}function Dd(){const t=xs();return t.container.trim()?t.mode==="sass-key"?!!t.sassKey.trim():!!t.securityTemplateId.trim():!1}const Od={upload:!0,createFolder:!0,rename:!0,delete:!0,move:!0,favourites:!0,folderActions:!1};function Fd(t={}){const e=xs(),o={auth:e.mode==="security-template"?{mode:"security-template",container:e.container.trim(),securityTemplateId:e.securityTemplateId.trim()}:{mode:"sass-key",container:e.container.trim(),sassKey:e.sassKey.trim()},rootFolder:"/",features:{...Od},uploader:()=>X(()=>import("./define-jUAP_F-A.js").then(r=>r.bd),[]),...t},i=e.apiDomain.trim();return i&&(o.apiDomain=i),o}function Fo(t,e={}){t.config=Fd(e)}function qd(t,e={}){Fo(t,e);const s=()=>Fo(t,e);return window.addEventListener("sfx-auth-changed",s),()=>window.removeEventListener("sfx-auth-changed",s)}function Vd(){return Dd()?"":'<div class="auth-hint">No data yet — click <strong>Auth</strong> (top-right) to paste a container + SASS key, then Save. Without credentials the component shows its auth-error state, which is expected.</div>'}function Rd(t){const e=document.getElementById("auth-btn"),s=document.getElementById("auth-popover"),o=document.getElementById("auth-mode"),i=document.getElementById("auth-container"),r=document.getElementById("auth-sass-key"),n=document.getElementById("auth-sec-template"),l=document.getElementById("auth-api-domain"),a=document.getElementById("auth-row-sass"),c=document.getElementById("auth-row-sec"),u=document.getElementById("auth-save"),p=xs();o.value=p.mode,i.value=p.container,r.value=p.sassKey,n.value=p.securityTemplateId,l.value=p.apiDomain;function f(){const v=o.value==="security-template";a.classList.toggle("hidden",v),c.classList.toggle("hidden",!v)}f(),o.addEventListener("change",f),e.addEventListener("click",v=>{v.stopPropagation(),s.classList.toggle("hidden")}),u.addEventListener("click",()=>{Ld({mode:o.value,container:i.value.trim(),sassKey:r.value.trim(),securityTemplateId:n.value.trim(),apiDomain:l.value.trim()}),s.classList.add("hidden"),t==null||t()}),document.addEventListener("click",v=>{!s.contains(v.target)&&!e.contains(v.target)&&s.classList.add("hidden")})}Rd(()=>window.dispatchEvent(new CustomEvent("sfx-auth-changed")));const Id=document.getElementById("dam");zd(Id);var Io;(Io=document.getElementById("sidebar-toggle"))==null||Io.addEventListener("click",()=>{var t;(t=document.getElementById("sidebar"))==null||t.classList.toggle("mobile-open")});export{h as A,is as D,U as E,te as S,X as _,Vd as a,qd as b,d as c,_ as d,ci as e,pa as f,xt as g,cl as h,$ as i,ds as j,W as k,_e as l,wt as m,b as n,yt as o,mt as p,bt as q,x as r,nr as s,pi as t,Bd as u,Xe as w};
