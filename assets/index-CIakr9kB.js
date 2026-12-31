const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/getting-started-D-sQyvPi.js","assets/doc-utils-XkOyWBCy.js","assets/configuration-DuwsWNtf.js","assets/events-CwV0mp9R.js","assets/theming-DUhOZ7aw.js","assets/frameworks-BIe3HjrL.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Je=globalThis,Qt=Je.ShadowRoot&&(Je.ShadyCSS===void 0||Je.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Jt=Symbol(),ws=new WeakMap;let Fo=class{constructor(e,t,o){if(this._$cssResult$=!0,o!==Jt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(Qt&&e===void 0){const o=t!==void 0&&t.length===1;o&&(e=ws.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&ws.set(t,e))}return e}toString(){return this.cssText}};const Ro=s=>new Fo(typeof s=="string"?s:s+"",void 0,Jt),_=(s,...e)=>{const t=s.length===1?s[0]:e.reduce((o,i,r)=>o+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[r+1],s[0]);return new Fo(t,s,Jt)},Io=(s,e)=>{if(Qt)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const o=document.createElement("style"),i=Je.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=t.cssText,s.appendChild(o)}},ys=Qt?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(const o of e.cssRules)t+=o.cssText;return Ro(t)})(s):s;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Fi,defineProperty:Ri,getOwnPropertyDescriptor:Ii,getOwnPropertyNames:Ui,getOwnPropertySymbols:Ni,getPrototypeOf:Hi}=Object,Z=globalThis,$s=Z.trustedTypes,Bi=$s?$s.emptyScript:"",St=Z.reactiveElementPolyfillSupport,Te=(s,e)=>s,tt={toAttribute(s,e){switch(e){case Boolean:s=s?Bi:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},es=(s,e)=>!Fi(s,e),ks={attribute:!0,type:String,converter:tt,reflect:!1,useDefault:!1,hasChanged:es};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Z.litPropertyMetadata??(Z.litPropertyMetadata=new WeakMap);let fe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ks){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(e,o,t);i!==void 0&&Ri(this.prototype,e,i)}}static getPropertyDescriptor(e,t,o){const{get:i,set:r}=Ii(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){const l=i==null?void 0:i.call(this);r==null||r.call(this,n),this.requestUpdate(e,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ks}static _$Ei(){if(this.hasOwnProperty(Te("elementProperties")))return;const e=Hi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Te("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Te("properties"))){const t=this.properties,o=[...Ui(t),...Ni(t)];for(const i of o)this.createProperty(i,t[i])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[o,i]of t)this.elementProperties.set(o,i)}this._$Eh=new Map;for(const[t,o]of this.elementProperties){const i=this._$Eu(t,o);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const o=new Set(e.flat(1/0).reverse());for(const i of o)t.unshift(ys(i))}else e!==void 0&&t.push(ys(e));return t}static _$Eu(e,t){const o=t.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(t=>t(this))}addController(e){var t;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((t=e.hostConnected)==null||t.call(e))}removeController(e){var t;(t=this._$EO)==null||t.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const o of t.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Io(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(t=>{var o;return(o=t.hostConnected)==null?void 0:o.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(t=>{var o;return(o=t.hostDisconnected)==null?void 0:o.call(t)})}attributeChangedCallback(e,t,o){this._$AK(e,o)}_$ET(e,t){var r;const o=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,o);if(i!==void 0&&o.reflect===!0){const n=(((r=o.converter)==null?void 0:r.toAttribute)!==void 0?o.converter:tt).toAttribute(t,o.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,t){var r,n;const o=this.constructor,i=o._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const l=o.getPropertyOptions(i),a=typeof l.converter=="function"?{fromAttribute:l.converter}:((r=l.converter)==null?void 0:r.fromAttribute)!==void 0?l.converter:tt;this._$Em=i;const c=a.fromAttribute(t,l.type);this[i]=c??((n=this._$Ej)==null?void 0:n.get(i))??c,this._$Em=null}}requestUpdate(e,t,o,i=!1,r){var n;if(e!==void 0){const l=this.constructor;if(i===!1&&(r=this[e]),o??(o=l.getPropertyOptions(e)),!((o.hasChanged??es)(r,t)||o.useDefault&&o.reflect&&r===((n=this._$Ej)==null?void 0:n.get(e))&&!this.hasAttribute(l._$Eu(e,o))))return;this.C(e,t,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:o,reflect:i,wrapped:r},n){o&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,n??t??this[e]),r!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,n]of i){const{wrapped:l}=n,a=this[r];l!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,n,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),(o=this._$EO)==null||o.forEach(i=>{var r;return(r=i.hostUpdate)==null?void 0:r.call(i)}),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){var t;(t=this._$EO)==null||t.forEach(o=>{var i;return(i=o.hostUpdated)==null?void 0:i.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};fe.elementStyles=[],fe.shadowRootOptions={mode:"open"},fe[Te("elementProperties")]=new Map,fe[Te("finalized")]=new Map,St==null||St({ReactiveElement:fe}),(Z.reactiveElementVersions??(Z.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ze=globalThis,_s=s=>s,st=ze.trustedTypes,Cs=st?st.createPolicy("lit-html",{createHTML:s=>s}):void 0,Uo="$lit$",Y=`lit$${Math.random().toFixed(9).slice(2)}$`,No="?"+Y,ji=`<${No}>`,ae=document,Oe=()=>ae.createComment(""),Fe=s=>s===null||typeof s!="object"&&typeof s!="function",ts=Array.isArray,qi=s=>ts(s)||typeof(s==null?void 0:s[Symbol.iterator])=="function",Et=`[ 	
\f\r]`,ke=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ss=/-->/g,Es=/>/g,te=RegExp(`>|${Et}(?:([^\\s"'>=/]+)(${Et}*=${Et}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),As=/'/g,Ms=/"/g,Ho=/^(?:script|style|textarea|title)$/i,Bo=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),d=Bo(1),Ye=Bo(2),R=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ps=new WeakMap,ie=ae.createTreeWalker(ae,129);function jo(s,e){if(!ts(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Cs!==void 0?Cs.createHTML(e):e}const Vi=(s,e)=>{const t=s.length-1,o=[];let i,r=e===2?"<svg>":e===3?"<math>":"",n=ke;for(let l=0;l<t;l++){const a=s[l];let c,u,p=-1,f=0;for(;f<a.length&&(n.lastIndex=f,u=n.exec(a),u!==null);)f=n.lastIndex,n===ke?u[1]==="!--"?n=Ss:u[1]!==void 0?n=Es:u[2]!==void 0?(Ho.test(u[2])&&(i=RegExp("</"+u[2],"g")),n=te):u[3]!==void 0&&(n=te):n===te?u[0]===">"?(n=i??ke,p=-1):u[1]===void 0?p=-2:(p=n.lastIndex-u[2].length,c=u[1],n=u[3]===void 0?te:u[3]==='"'?Ms:As):n===Ms||n===As?n=te:n===Ss||n===Es?n=ke:(n=te,i=void 0);const m=n===te&&s[l+1].startsWith("/>")?" ":"";r+=n===ke?a+ji:p>=0?(o.push(c),a.slice(0,p)+Uo+a.slice(p)+Y+m):a+Y+(p===-2?l:m)}return[jo(s,r+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]};class Re{constructor({strings:e,_$litType$:t},o){let i;this.parts=[];let r=0,n=0;const l=e.length-1,a=this.parts,[c,u]=Vi(e,t);if(this.el=Re.createElement(c,o),ie.currentNode=this.el.content,t===2||t===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=ie.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const p of i.getAttributeNames())if(p.endsWith(Uo)){const f=u[n++],m=i.getAttribute(p).split(Y),b=/([.?@])?(.*)/.exec(f);a.push({type:1,index:r,name:b[2],strings:m,ctor:b[1]==="."?Ki:b[1]==="?"?Yi:b[1]==="@"?Gi:pt}),i.removeAttribute(p)}else p.startsWith(Y)&&(a.push({type:6,index:r}),i.removeAttribute(p));if(Ho.test(i.tagName)){const p=i.textContent.split(Y),f=p.length-1;if(f>0){i.textContent=st?st.emptyScript:"";for(let m=0;m<f;m++)i.append(p[m],Oe()),ie.nextNode(),a.push({type:2,index:++r});i.append(p[f],Oe())}}}else if(i.nodeType===8)if(i.data===No)a.push({type:2,index:r});else{let p=-1;for(;(p=i.data.indexOf(Y,p+1))!==-1;)a.push({type:7,index:r}),p+=Y.length-1}r++}}static createElement(e,t){const o=ae.createElement("template");return o.innerHTML=e,o}}function ge(s,e,t=s,o){var n,l;if(e===R)return e;let i=o!==void 0?(n=t._$Co)==null?void 0:n[o]:t._$Cl;const r=Fe(e)?void 0:e._$litDirective$;return(i==null?void 0:i.constructor)!==r&&((l=i==null?void 0:i._$AO)==null||l.call(i,!1),r===void 0?i=void 0:(i=new r(s),i._$AT(s,t,o)),o!==void 0?(t._$Co??(t._$Co=[]))[o]=i:t._$Cl=i),i!==void 0&&(e=ge(s,i._$AS(s,e.values),i,o)),e}class Wi{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:o}=this._$AD,i=((e==null?void 0:e.creationScope)??ae).importNode(t,!0);ie.currentNode=i;let r=ie.nextNode(),n=0,l=0,a=o[0];for(;a!==void 0;){if(n===a.index){let c;a.type===2?c=new ye(r,r.nextSibling,this,e):a.type===1?c=new a.ctor(r,a.name,a.strings,this,e):a.type===6&&(c=new Xi(r,this,e)),this._$AV.push(c),a=o[++l]}n!==(a==null?void 0:a.index)&&(r=ie.nextNode(),n++)}return ie.currentNode=ae,i}p(e){let t=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,t),t+=o.strings.length-2):o._$AI(e[t])),t++}}class ye{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,t,o,i){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=o,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ge(this,e,t),Fe(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==R&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):qi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&Fe(this._$AH)?this._$AA.nextSibling.data=e:this.T(ae.createTextNode(e)),this._$AH=e}$(e){var r;const{values:t,_$litType$:o}=e,i=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=Re.createElement(jo(o.h,o.h[0]),this.options)),o);if(((r=this._$AH)==null?void 0:r._$AD)===i)this._$AH.p(t);else{const n=new Wi(i,this),l=n.u(this.options);n.p(t),this.T(l),this._$AH=n}}_$AC(e){let t=Ps.get(e.strings);return t===void 0&&Ps.set(e.strings,t=new Re(e)),t}k(e){ts(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let o,i=0;for(const r of e)i===t.length?t.push(o=new ye(this.O(Oe()),this.O(Oe()),this,this.options)):o=t[i],o._$AI(r),i++;i<t.length&&(this._$AR(o&&o._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,t);e!==this._$AB;){const i=_s(e).nextSibling;_s(e).remove(),e=i}}setConnected(e){var t;this._$AM===void 0&&(this._$Cv=e,(t=this._$AP)==null||t.call(this,e))}}class pt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,o,i,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=h}_$AI(e,t=this,o,i){const r=this.strings;let n=!1;if(r===void 0)e=ge(this,e,t,0),n=!Fe(e)||e!==this._$AH&&e!==R,n&&(this._$AH=e);else{const l=e;let a,c;for(e=r[0],a=0;a<r.length-1;a++)c=ge(this,l[o+a],t,a),c===R&&(c=this._$AH[a]),n||(n=!Fe(c)||c!==this._$AH[a]),c===h?e=h:e!==h&&(e+=(c??"")+r[a+1]),this._$AH[a]=c}n&&!i&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Ki extends pt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}}class Yi extends pt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}}class Gi extends pt{constructor(e,t,o,i,r){super(e,t,o,i,r),this.type=5}_$AI(e,t=this){if((e=ge(this,e,t,0)??h)===R)return;const o=this._$AH,i=e===h&&o!==h||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,r=e!==h&&(o===h||i);i&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t;typeof this._$AH=="function"?this._$AH.call(((t=this.options)==null?void 0:t.host)??this.element,e):this._$AH.handleEvent(e)}}class Xi{constructor(e,t,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){ge(this,e)}}const Zi={I:ye},At=ze.litHtmlPolyfillSupport;At==null||At(Re,ye),(ze.litHtmlVersions??(ze.litHtmlVersions=[])).push("3.3.3");const Qi=(s,e,t)=>{const o=(t==null?void 0:t.renderBefore)??e;let i=o._$litPart$;if(i===void 0){const r=(t==null?void 0:t.renderBefore)??null;o._$litPart$=i=new ye(e.insertBefore(Oe(),r),r,void 0,t??{})}return i._$AI(s),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const re=globalThis;let $=class extends fe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Qi(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return R}};var Lo;$._$litElement$=!0,$.finalized=!0,(Lo=re.litElementHydrateSupport)==null||Lo.call(re,{LitElement:$});const Mt=re.litElementPolyfillSupport;Mt==null||Mt({LitElement:$});(re.litElementVersions??(re.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ji={attribute:!0,type:String,converter:tt,reflect:!1,hasChanged:es},er=(s=Ji,e,t)=>{const{kind:o,metadata:i}=t;let r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),o==="setter"&&((s=Object.create(s)).wrapped=!0),r.set(t.name,s),o==="accessor"){const{name:n}=t;return{set(l){const a=e.get.call(this);e.set.call(this,l),this.requestUpdate(n,a,s,!0,l)},init(l){return l!==void 0&&this.C(n,void 0,s,l),l}}}if(o==="setter"){const{name:n}=t;return function(l){const a=this[n];e.call(this,l),this.requestUpdate(n,a,s,!0,l)}}throw Error("Unsupported decorator location: "+o)};function v(s){return(e,t)=>typeof t=="object"?er(s,e,t):((o,i,r)=>{const n=i.hasOwnProperty(r);return i.constructor.createProperty(r,o),n?Object.getOwnPropertyDescriptor(i,r):void 0})(s,e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function x(s){return v({...s,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const tr=(s,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(s,e,t),t);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ft(s,e){return(t,o,i)=>{const r=n=>{var l;return((l=n.renderRoot)==null?void 0:l.querySelector(s))??null};return tr(t,o,{get(){return r(this)}})}}const sr="https://api.filerobot.com",or=3e4,ir=2,rr=400;function nr(s){return s===404||s===408||s===429||s>=500}const ar=s=>new Promise(e=>setTimeout(e,s));function qo(s,e){return`${(e||sr).replace(/\/+$/,"")}/${s}`}async function lr(s,e,t,o={}){const i=`${qo(s,t)}/key/${encodeURIComponent(e)}`,r=o.retries??ir,n=o.retryDelayMs??rr;let l=new Error("SASS key exchange failed");for(let a=0;a<=r;a++){a>0&&await ar(n*a);const c=new AbortController,u=setTimeout(()=>c.abort(),or);try{const p=await fetch(i,{signal:c.signal,cache:"no-store"});if(clearTimeout(u),!p.ok){if(l=new Error(`SASS key exchange failed (HTTP ${p.status})`),nr(p.status)&&a<r)continue;throw l}const f=await p.json();if(f.status==="error")throw new Error(`SASS key exchange failed: ${f.msg||"Unknown error"}`);return f.key}catch(p){if(clearTimeout(u),p instanceof DOMException&&p.name==="AbortError")throw new Error("SASS key exchange timed out");if(p instanceof TypeError&&a<r){l=p;continue}throw p}}throw l}function Ts(s,e){const t={};switch(s.mode){case"security-template":if(!e)throw new Error("[dam-core] Cannot build auth headers for security-template mode: SASS key exchange has not been performed. Call resolveAuth() first, or use sass-key mode.");t["X-Filerobot-Key"]=e;break;case"sass-key":t["X-Filerobot-Key"]=s.sassKey;break}return s.airboxPuid&&(t["X-Filerobot-Airbox-Puid"]=s.airboxPuid),t}function dr(s){return s.mode==="securityTemplate"||s.mode==="sassKey"}function Ht(s){return dr(s)?s.mode==="securityTemplate"?{mode:"security-template",container:s.projectToken,securityTemplateId:s.securityTemplateKey,airboxPuid:s.airboxPuid}:{mode:"sass-key",container:s.projectToken,sassKey:s.sassKey,airboxPuid:s.airboxPuid}:s}async function zs(s,e){const t=Ht(s),o=qo(t.container,e);if(t.mode==="security-template"){const i=await lr(t.container,t.securityTemplateId,e);return{apiBase:o,headers:Ts(t,i),sassKey:i}}return{apiBase:o,headers:Ts(t)}}const cr=3e4;class Vo extends Error{constructor(e,t,o){super(e),this.status=t,this.code=o,this.name="DamApiError"}}class ss{constructor(e,t,o){this.baseUrl=`${e.apiBase}/v5`,this.headers=e.headers,this.auth=t,this.apiDomain=o}static async create(e,t){const o=await zs(e,t);return new ss(o,e,t)}get(e,t){return this.send(this.buildUrl(e,t),{method:"GET"})}post(e,t){return this.sendJson("POST",e,t)}put(e,t){return this.sendJson("PUT",e,t)}delete(e,t){return this.sendJson("DELETE",e,t)}query(e,t,o){return this.send(this.buildUrl(e,t),{method:"QUERY",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})}buildUrl(e,t){const o=new URL(`${this.baseUrl}${e}`);if(t)for(const[i,r]of Object.entries(t))r!=null&&o.searchParams.set(i,Array.isArray(r)?r.join(","):String(r));return o}absoluteUrl(e){return`${this.baseUrl}${e}`}get authKey(){return this.headers["X-Filerobot-Key"]}sendJson(e,t,o){return this.send(new URL(`${this.baseUrl}${t}`),{method:e,headers:{"Content-Type":"application/json"},body:o===void 0?void 0:JSON.stringify(o)})}async send(e,t,o=!1){var n;const i=new AbortController,r=setTimeout(()=>i.abort(),cr);try{const l=await fetch(e.toString(),{...t,headers:{...this.headers,...t.headers},signal:i.signal});if(clearTimeout(r),l.status===401&&!o&&((n=this.auth)==null?void 0:n.mode)==="security-template"){const u=await zs(this.auth,this.apiDomain);return this.headers=u.headers,this.send(e,t,!0)}if(!l.ok){let u=`API error: ${l.status} ${l.statusText}`,p;try{const f=await l.json();f!=null&&f.msg&&(u=`API error: ${l.status} - ${f.msg}`),typeof(f==null?void 0:f.code)=="string"&&(p=f.code)}catch{}throw new Vo(u,l.status,p)}if(l.status===204)return;const a=await l.text();if(!a)return;const c=JSON.parse(a);if((c==null?void 0:c.status)==="error")throw new Error(`API error: ${c.msg||"Unknown error"}`);return c}catch(l){throw clearTimeout(r),l instanceof DOMException&&l.name==="AbortError"?new Error("API request timed out"):l}}}function Wo(s){var o,i;const e=s.path??s.name,t=e.replace(/\/[^/]*$/,"")||"/";return{uuid:s.uuid,name:s.name.split("/").pop()||s.name,path:e,parentPath:t,createdAt:s.created_at,modifiedAt:s.modified_at??s.updated_at,fileCount:(o=s.count)==null?void 0:o.files_direct,totalFileCount:(i=s.count)==null?void 0:i.files_recursive}}async function Ge(s,e={}){const t=e.sortBy??"name",o=e.sortDirection??"asc";return((await s.get("/folders",{folder:e.folderPath??"/",recursive:e.recursive??0,limit:e.limit??1e3,offset:e.offset??0,q:e.q,sort:`${t}:${o}`})).folders??[]).map(Wo)}async function hr(s,e){var o;return(o=(await s.get("/folders",{folder:e,limit:1})).base)==null?void 0:o.uuid}async function ur(s,e,t){const o=t.replace(/\/+$/,""),i=o?`${o}/${e}`:`/${e}`,r=await s.post("/folders",{name:i});if(r.status!=="success"||!r.folder)throw new Error(r.msg||"Failed to create folder");return Wo(r.folder)}async function pr(s,e,t){const o=await s.put(`/folder/${encodeURIComponent(e)}/name`,{name:t});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to rename folder")}async function fr(s,e){const t=await s.delete("/folders",{folders_uuids:e});if((t==null?void 0:t.status)==="error")throw new Error(t.msg||"Failed to delete folders")}async function gr(s,e,t){const o=await s.post("/folders",{folders_uuids:e,new_folder_name:t});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to move folders")}const mr={name:s=>s.name,mimeType:s=>s.type,bytes:s=>{var e;return(e=s.size)==null?void 0:e.bytes},createdAt:s=>s.created_at,modifiedAt:s=>s.modified_at},vr={name:s=>s.name,mimeType:s=>s.fileType,bytes:s=>s.size,createdAt:s=>s.createdAt,modifiedAt:s=>s.modifiedAt};let br;const xr=()=>br??(br=new Intl.Collator("en",{sensitivity:"base",ignorePunctuation:!0})),W=s=>s&&Date.parse(s)||0,Ds={name:s=>(e,t)=>xr().compare(s.name(e)??"",s.name(t)??""),size:s=>(e,t)=>(s.bytes(e)??0)-(s.bytes(t)??0),type:s=>(e,t)=>(s.mimeType(e)??"").localeCompare(s.mimeType(t)??""),modified_at:s=>(e,t)=>W(s.modifiedAt(e))-W(s.modifiedAt(t)),updated_at:s=>(e,t)=>W(s.modifiedAt(e))-W(s.modifiedAt(t)),created_at:s=>(e,t)=>W(s.createdAt(e))-W(s.createdAt(t)),uploaded:s=>(e,t)=>W(s.createdAt(e))-W(s.createdAt(t)),relevance:null,title:null,color:null,files_count_recursive:null,files_size_recursive:null};function Ls(s,e,t){const o=Object.hasOwn(Ds,s)?Ds[s]:null;if(!o)return()=>0;const i=o(t);return e==="asc"?i:(r,n)=>i(n,r)}function wr(s,e,t){return t?Ls(s,e,t):Ls(s,e,mr)}const Q="filerobot.com",yr=`assets.${Q}`,$r=`preview.${Q}`,g="https://scaleflex.cloudimg.io/v7/assets/file-types/v3/",kr=["vh","ci_url_encoded","secret_key","ci_seal","force_download"],Ko=[...kr,"tl_px","br_px","r","flip","force_format","q"],_r=["aspect_ratio","gravity"],Cr=["w","h","width","height","func","org_if_sml"];let Os=!1;const Sr=/(^|\.)(filerobot\.com|filerobot\.io|cloudimg\.io)$/i;function Er(s,e){return s==="r"&&Number(e)%90!==0}function Ar(s){if(!s.p)return null;const e={size:[],serveOriginal:[],framing:[],unverified:[]};for(const[t,o]of Object.entries(s))t==="p"||Ko.includes(t)&&!Er(t,o)||(t==="download"||t==="func"&&o==="proxy"?e.serveOriginal.push(t):Cr.includes(t)?e.size.push(t):_r.includes(t)?e.framing.push(t):e.unverified.push(t));return Object.values(e).some(t=>t.length)?e:null}const Fs={size:"the preset owns the size (the CDN ignores a width and stretches with a height); drop the size",serveOriginal:"the CDN drops the preset and serves the original",framing:"it frames differently there; put it on a layer above the preset",unverified:"not verified with a preset, the result depends on the preset's definition"};function Mr(s){return Object.keys(Fs).filter(e=>s[e].length).map(e=>`${s[e].join(", ")} next to the preset (p=): ${Fs[e]}`).join("; ")}function Pr(s,e){if(Os||!Sr.test(e))return;const t=Ar(Object.fromEntries(s));t&&(Os=!0,console.warn(`[dam-core] setUrlParams(): ${Mr(t)}. Only ${Ko.join(", ")} may sit next to a preset. Repair the URL with fixCdnParamsUrl(url, ctx). (Shown once.)`))}function N(s,e){if(!s)return s??"";let t;try{t=new URL(s)}catch{return s}if(t.protocol!=="https:"&&t.protocol!=="http:")return s;let o=!1;for(const[i,r]of Object.entries(e)){if(r==null||r===!1){t.searchParams.has(i)&&(t.searchParams.delete(i),o=!0);continue}const n=r===!0?"1":String(r),l=t.searchParams.getAll(i);(l.length!==1||l[0]!==n)&&(t.searchParams.set(i,n),o=!0)}return o?(Pr(t.searchParams,t.hostname),Tr(t.toString())):s}function Tr(s){return s.replace(/([?&])%24/g,"$1$")}function Yo(s){return s.startsWith("data:")||s.startsWith("blob:")}const zr=/^(https?):\/\/([^/?#]+)([^?#]*)(\?[^#]*)?(#.*)?$/i,Rs=/^[\w-]+$/,Dr=/^\/v7(?=\/)/i,Lr=new Set(["api","www","assets","preview"]),Or=/^(?!scaleflex\.)[\w-]+\.(?:filerobot\.io|cloudimg\.io)$/i,Fr=/(^|\.)(filerobot\.com|filerobot\.io|cloudimg\.io)$/i,Is=/^\/https?%3A/i,Rr=s=>s.replace(Dr,"");function Ir(s){try{return decodeURIComponent(s)}catch{return s}}function Ur(s,e){return!!e&&s.toLowerCase()===e.toLowerCase()}function os(s,e={}){const t=zr.exec(s.trim());if(!t)return null;const o=t[2].toLowerCase(),i=t[3]??"",r=t[4]??"",n=t[5]??"",l=u=>{const p=i.length>1?Ir(i.slice(1)):"",f=p?os(p,e):null;return{kind:u,host:o,token:(f==null?void 0:f.token)??null,path:i,search:r,hash:n,inner:p,innerMatch:f}};if(o===yr){if(Is.test(i))return l("assets-wrapped");const[,u,p]=/^\/([^/]+)(\/.+)$/.exec(i)??[];return!u||!Rs.test(u)?null:{kind:"assets",host:o,token:u,path:p,search:r,hash:n}}if(o===$r)return l("preview");let a=null,c=null;if(o.endsWith(`.${Q}`)){const u=o.slice(0,-(Q.length+1));if(!Rs.test(u)||Lr.has(u))return null;a="token",c=u}else Ur(o,e.containerCdn)?(a="cname",c=e.containerToken??null):e.containerToken&&Or.test(o)&&o.split(".")[0]===e.containerToken.toLowerCase()&&(a="legacy",c=e.containerToken);return a?Is.test(i)?l(a):{kind:a,host:o,token:c,path:i,search:r,hash:n}:null}function Nr(s){return Fr.test(s)}function Hr(s){var e;return((e=/^(?:https?:\/\/)?([^/?#]+)/i.exec((s==null?void 0:s.trim())??""))==null?void 0:e[1])??null}function Br(s,e){var o;if(!s)return!1;if(Yo(s))return!!(e!=null&&e.allowInline);const t=os(s,e);return t?e!=null&&e.containerToken?((o=t.token)==null?void 0:o.toLowerCase())===e.containerToken.toLowerCase():!0:!1}function is(s,e){if(!s)return"";if(Yo(s))return s;const t=os(s,e);if(!t)return s;const o=`${t.search}${t.hash}`,i=e.containerToken?`https://${e.containerToken}.${Q}`:null;switch(t.kind){case"assets":return`https://${t.token}.${Q}${Rr(t.path)}${o}`;case"assets-wrapped":case"legacy":case"cname":return i?`${i}${t.path}${o}`:s;default:return s}}function Go(s,e,t={}){return!s||!e?s??"":Br(s,t)?N(s,{secret_key:e}):s}function jr(s,e){const{containerToken:t,containerCdn:o}=e;if(!s||!t||!o)return s??"";const i=`https://${t}.${Q}`;return s.startsWith(`${i}/`)?`https://${o}${s.slice(i.length)}`:s}function Xo(s){var t;const e=typeof s=="string"?s:(t=s==null?void 0:s.in_cdn)==null?void 0:t.actual;return typeof e=="string"&&e.startsWith("public")}const G=[];function qr(s){const e={...s};return G.push(e),()=>{const t=G.indexOf(e);t>=0&&G.splice(t,1)}}function Vr(s){return(typeof s=="function"?s():s)||null}function Wr(s){return/^https?:\/\/[^/?#]+\/\.internal\//i.test(s)}function Zo(s){const e=/^https?:\/\/([^/?#]+)/i.exec(s);return e?e[1].toLowerCase():null}function Qo(s,e){for(let o=G.length-1;o>=0;o--){const i=G[o];if(s===`${i.containerToken.toLowerCase()}.${Q}`)return{registration:i,containerCdn:i.containerCdn??null};if(i.containerCdn&&s===i.containerCdn.toLowerCase())return{registration:i,containerCdn:i.containerCdn}}const t=new Set(G.map(o=>o.containerToken));return e&&s===e.toLowerCase()&&t.size===1?{registration:G[G.length-1],containerCdn:e}:null}function Kr(s,e={}){if(!s||e.isPublic||Wr(s))return s??"";const t=Zo(s);if(!t)return s;const o=Qo(t,e.containerCdn);return o?Go(s,Vr(o.registration.secretKey),{containerCdn:o.containerCdn}):s}function Yr(s,e={}){if(!s)return s??"";const t=Zo(s);if(!t)return s;const o=Qo(t,e.containerCdn);return o?is(s,{containerToken:o.registration.containerToken,containerCdn:o.containerCdn}):s}function Gr(){let s=0,e=!0,t=null,o=null;const i=()=>{o==null||o(),o=e&&t?qr(t):null};return{start:()=>(t=null,i(),++s),set(r,n){r===s&&(t=n,i())},connect(){e=!0,i()},disconnect(){e=!1,i()}}}const Us=1048576,Jo={small:[null,1],medium:[1,10],large:[10,100],huge:[100,null]},Xr={today:0,week:7,month:30,year:365};function ot(s,e){const t=new Date(e);return t.setUTCHours(0,0,0,0),t.setUTCDate(t.getUTCDate()-Xr[s]),t}const ei=["cdn_permalink"],Bt={},je=(s,e)=>e.split(" ").forEach(t=>Bt[t]=s);je("image","jpg jpeg png gif webp svg avif bmp tif tiff heic ico");je("video","mp4 webm mov m4v avi mkv ogv");je("audio","mp3 wav ogg oga m4a aac flac");je("document","pdf doc docx xls xlsx ppt pptx txt csv rtf md");je("model","glb gltf obj fbx stl usdz ply 3ds dae");function Zr(s){const e=(s.name.split(".").pop()||"").toLowerCase();if(Bt[e]==="model")return"model";const t=(s.file_type||s.type||"").toLowerCase();return t.startsWith("image")?"image":t.startsWith("video")?"video":t.startsWith("audio")?"audio":t.includes("pdf")||t.includes("document")||t.includes("text")?"document":Bt[e]??"other"}function rs(s){var e,t,o,i,r,n,l,a,c,u,p,f,m,b,w,k;return{uuid:s.uuid,name:s.name,folder:(typeof s.folder=="string"?s.folder:(e=s.folder)==null?void 0:e.name)||"/",folderUuid:typeof s.folder=="string"||(t=s.folder)==null?void 0:t.uuid,type:Zr(s),fileType:s.file_type??s.type,cdnUrl:((o=s.url)==null?void 0:o.cdn_permalink)??((i=s.url)==null?void 0:i.cdn)??s.cdn_permalink??s.cdn_url,thumbnailUrl:((r=s.info)==null?void 0:r.video_thumbnail)??((n=s.info)==null?void 0:n.thumbnail)??((l=s.info)==null?void 0:l.image_thumbnail)??((a=s.data)==null?void 0:a.thumbnail)??((c=s.info)==null?void 0:c.preview),...s.visibility===void 0?{}:{isPublic:Xo(s.visibility)},size:typeof s.size=="object"?(u=s.size)==null?void 0:u.bytes:s.size,duration:((p=s.info)==null?void 0:p.video_duration)??((f=s.info)==null?void 0:f.duration),width:s.width??(((m=s.info)==null?void 0:m.img_w)||((b=s.info)==null?void 0:b.video_w)),height:s.height??(((w=s.info)==null?void 0:w.img_h)||((k=s.info)==null?void 0:k.video_h)),createdAt:s.created_at,modifiedAt:s.modified_at}}function Qr(s){var n;const e=s.fields??ei,t=s.sortBy??"created_at",o=s.sortDirection??"desc",i=[];if(s.search&&i.push(s.search),s.q&&i.push(s.q),(n=s.types)!=null&&n.length&&i.push(`type:${s.types.map(l=>`"${l}"`).join(",")}`),s.sizeBucket){const[l,a]=Jo[s.sizeBucket];i.push(`size:"${l??""}..${a??""}"`)}if(s.durationRange){const{min:l,max:a}=s.durationRange;(l!=null||a!=null)&&i.push(`video_duration:"${l??""}..${a??""}"`)}const r=Date.now();return s.createdWithin&&i.push(`created>"${ot(s.createdWithin,r).toISOString()}"`),s.updatedWithin&&i.push(`updated>"${ot(s.updatedWithin,r).toISOString()}"`),{offset:s.offset??0,limit:s.limit??100,format:"json,regvar:api,select:internal",preview:2301,recursive:s.recursive??1,fields:e.length?e:void 0,sort:`${t}:${o}`,folder:s.folder,q:i.length?i.join(" "):void 0}}async function Pt(s,e={}){const t=Qr(e),o=await s.get("/files",t),i=(o.files??[]).map(rs),r=typeof o.total=="number"?o.total:o.count??i.length;return{assets:i,total:r}}const Jr={image:"image",video:"video",audio:"audio",document:"document",model:"other",archive:"other",font:"other",other:"other"};function en(s,e,t){var o;if((o=e.types)!=null&&o.length&&!e.types.includes(Jr[s.type]))return!1;if(e.sizeBucket){const[i,r]=Jo[e.sizeBucket];if(s.size==null||i!=null&&s.size<i*Us||r!=null&&s.size>=r*Us)return!1}if(e.durationRange){const{min:i,max:r}=e.durationRange;if(s.duration==null||i!=null&&s.duration<i||r!=null&&s.duration>r)return!1}return!(e.createdWithin&&!((s.createdAt?Date.parse(s.createdAt):NaN)>=ot(e.createdWithin,t).getTime())||e.updatedWithin&&!((s.modifiedAt?Date.parse(s.modifiedAt):NaN)>=ot(e.updatedWithin,t).getTime()))}function tn(s,e){const t=i=>i.normalize("NFC").toLowerCase(),o=t(s.name);return t(e).split(/\s+/).every(i=>o.includes(i))}function sn(s,e,t){return[...s].sort(wr(e,t,vr))}async function on(s,e,t={}){const o=t.fields??ei,i=new Array(e.length);let r=0;const n=async()=>{for(;r<e.length;){const a=r++;try{const c=await s.get(`/file/${encodeURIComponent(e[a])}`,{format:"json,regvar:api,select:internal",preview:2301,fields:o.length?o:void 0});c!=null&&c.file&&(i[a]=rs(c.file))}catch{}}},l=Math.min(t.concurrency??8,e.length);return await Promise.all(Array.from({length:l},n)),i.filter(a=>a!==void 0)}const Ns=500;async function ti(s,e){const t=[];for(let i=0;i<e.length;i+=Ns)t.push(e.slice(i,i+Ns));return(await Promise.all(t.map(i=>s.query("/files",void 0,{files_uuids:i})))).flatMap(i=>(i.files??[]).map(rs))}async function rn(s,e,t){const o=await s.put(`/file/${encodeURIComponent(e)}/name`,{name:t});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to rename file")}async function nn(s,e){const t=await s.delete("/files",{files_uuids:e});if((t==null?void 0:t.status)==="error")throw new Error(t.msg||"Failed to delete files")}async function an(s,e,t){const o=await s.post("/files/move",{files_uuids:e,new_folder_name:t});if((o==null?void 0:o.status)==="error")throw new Error(o.msg||"Failed to move files")}async function ln(s){return(await s.get("/labels")).labels??[]}function dn(s){if(s.sid)return`labels:${s.sid.replace(/^#/,"")}`}async function si(s,e){const t=await s.get(e);if(!Array.isArray(t==null?void 0:t.permissions))throw new Error(`No permissions in the answer of ${e}`);return t.permissions}const cn=(s,e)=>si(s,`/folder/${encodeURIComponent(e)}/permissions`),hn=(s,e)=>si(s,`/file/${encodeURIComponent(e)}/permissions`);async function un(s,e){return e.length===0?{}:(await s.post("/folders/previews",{folders:e})).folders||{}}const jt=100,Hs=1e3,Bs={types:[],size:null,duration:null,created:null,updated:null},pn=3500,fn=8;class Ie{constructor(e,t={}){this.client=e,this.listeners=new Set,this.loadSeq=0,this.treeSeq=0,this.permissionsAsked=new Set,this.permissionsSeq=0,this.permissionQueue=[],this.permissionLanes=0,this.fetchedCount=0,this.selectionAnchor=null,this.favAdapter=t.favourites,this.onScopeChange=t.onScopeChange,this.root=`/${(t.rootFolder??"").replace(/^\/+|\/+$/g,"")}`,this.state={scope:{type:"folder",value:this.root},viewMode:t.viewMode??"grid",gridSize:t.gridSize??"m",sortBy:t.sortBy??"created_at",sortDirection:t.sortDirection??"desc",searchQuery:"",filters:{...Bs},folders:[],folderPreviews:{},labels:[],assets:[],total:0,truncated:!1,hasMore:!1,loadingMore:!1,treeChildren:{},expandedFolders:new Set,selection:new Set,favourites:new Set,folderPermissions:{},filePermissions:{},loading:!1,error:null}}async init(){await Promise.all([this.root==="/"?this.loadLabels():void 0,this.loadFavourites(),this.loadFolderChildren(this.root)]),await this.load()}async loadFolderChildren(e){if(!this.state.treeChildren[e])try{const t=await Ge(this.client,{folderPath:e});this.set({treeChildren:{...this.state.treeChildren,[e]:t}})}catch{}}async toggleFolder(e){const t=new Set(this.state.expandedFolders);t.has(e)?(t.delete(e),this.set({expandedFolders:t})):(await this.loadFolderChildren(e),t.add(e),this.set({expandedFolders:t}))}async loadLabels(){try{this.set({labels:await ln(this.client)})}catch{}}async loadFavourites(){if(this.favAdapter)try{this.set({favourites:new Set(await this.favAdapter.list())})}catch{}}async toggleFavourite(e){const t=this.state.favourites.has(e),o=new Set(this.state.favourites);t?o.delete(e):o.add(e),this.set({favourites:o});try{this.favAdapter&&(t?await this.favAdapter.remove(e):await this.favAdapter.add(e))}catch{const i=new Set(this.state.favourites);t?i.add(e):i.delete(e),this.set({favourites:i});return}this.state.scope.type==="favourites"&&this.load()}getState(){return this.state}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}set(e){this.state={...this.state,...e};for(const t of this.listeners)t(this.state)}loadFolderPermissions(e){return this.askPermissions("folderPermissions",e,async()=>{var o,i;const t=((o=this.findFolder(r=>r.path===e))==null?void 0:o.uuid)??((i=this.state.assets.find(r=>r.folder===e))==null?void 0:i.folderUuid)??await hr(this.client,e);return t?cn(this.client,t):void 0})}loadFilePermissions(e){return this.askPermissions("filePermissions",e,()=>hn(this.client,e))}askPermissions(e,t,o){if(this.permissionsAsked.has(t))return Promise.resolve();this.permissionsAsked.add(t);const i=this.permissionsSeq;return new Promise(r=>{this.permissionQueue.push(async()=>{try{if(i!==this.permissionsSeq)return;const n=await o();if(!n||i!==this.permissionsSeq)return;this.set({[e]:{...this.state[e],[t]:n}})}catch{}finally{r()}}),this.runPermissionQueue()})}async runPermissionQueue(){if(!(this.permissionLanes>=fn)){this.permissionLanes++;for(let e=this.permissionQueue.shift();e;e=this.permissionQueue.shift())await e();this.permissionLanes--}}forgetPermissions(){this.permissionsSeq++,this.permissionsAsked.clear(),this.set({folderPermissions:{},filePermissions:{}})}isInRoot(e){return this.root==="/"?!0:`/${e.replace(/^\/+|\/+$/g,"")}/`.startsWith(`${this.root}/`)}setScope(e){var t;e.type==="folder"&&!this.isInRoot(e.value??"/")&&(e={type:"folder",value:this.root}),this.selectionAnchor=null,this.set({scope:e,selection:new Set}),(t=this.onScopeChange)==null||t.call(this,e),this.load()}openFolder(e){this.setScope({type:"folder",value:e})}openLabel(e){this.setScope({type:"label",value:e})}openFavourites(){this.setScope({type:"favourites"})}setViewMode(e){this.set({viewMode:e})}setGridSize(e){this.set({gridSize:e})}setSort(e,t){this.set({sortBy:e,sortDirection:t}),this.load()}setSearch(e){this.set({searchQuery:e}),this.load()}setFilters(e){this.set({filters:{...this.state.filters,...e}}),this.load()}toggleType(e){const t=this.state.filters.types;this.setFilters({types:t.includes(e)?t.filter(o=>o!==e):[...t,e]})}get activeFilterCount(){const{types:e,size:t,duration:o,created:i,updated:r}=this.state.filters;return e.length+(t?1:0)+(o?1:0)+(i?1:0)+(r?1:0)}clearFilters(){this.activeFilterCount&&(this.set({filters:{...Bs}}),this.load())}toggleSelect(e,t=!1){const o=new Set(t?this.state.selection:[]),i=!o.has(e);i?o.add(e):o.delete(e),i&&(this.selectionAnchor=e),this.set({selection:o})}selectRange(e){const t=this.state.assets,o=t.findIndex(a=>a.uuid===e);if(o<0)return;const i=this.selectionAnchor!=null?t.findIndex(a=>a.uuid===this.selectionAnchor):-1;if(i<0){this.toggleSelect(e,!0);return}const[r,n]=i<=o?[i,o]:[o,i],l=new Set(this.state.selection);for(let a=r;a<=n;a++)l.add(t[a].uuid);this.set({selection:l})}setSelection(e){const t=new Set(e);let o=null;for(const i of t)o=i;this.selectionAnchor=o,this.set({selection:t})}clearSelection(){this.selectionAnchor=null,this.set({selection:new Set})}get currentFolderPath(){return this.state.scope.type==="folder"?this.state.scope.value??this.root:this.root}async refreshTree(){const e=++this.treeSeq,t=new Set([this.root,this.currentFolderPath,...this.state.expandedFolders]),o={};await Promise.all([...t].map(async i=>{try{o[i]=await Ge(this.client,{folderPath:i})}catch{}})),e===this.treeSeq&&this.set({treeChildren:{...this.state.treeChildren,...o}})}static parentOf(e){return e.replace(/\/[^/]*$/,"")||"/"}findFolderPath(e){return this.folderPath(e)}folderPath(e){var t;return(t=this.findFolder(o=>o.uuid===e))==null?void 0:t.path}findFolder(e){for(const t of[this.state.folders,...Object.values(this.state.treeChildren)]){const o=t.find(e);if(o)return o}}redirectScope(e,t){const{scope:o}=this.state;if(o.type!=="folder"||!o.value)return!1;const i=o.value;return i!==e&&!i.startsWith(e+"/")?!1:(t===null?this.openFolder(Ie.parentOf(e)):this.openFolder(i===e?t:t+i.slice(e.length)),!0)}async createFolder(e){await ur(this.client,e,this.currentFolderPath),await this.refreshTree(),this.forgetPermissions(),await this.load()}async renameFolderById(e,t){const o=this.folderPath(e);await pr(this.client,e,t),await this.refreshTree(),this.forgetPermissions();const i=o?`${Ie.parentOf(o).replace(/\/$/,"")}/${t}`:null;o&&i&&this.redirectScope(o,i)||await this.load()}async deleteFolderById(e){const t=this.folderPath(e);await fr(this.client,[e]),this.refreshCountsSoon(),await this.refreshTree(),this.forgetPermissions(),t&&this.redirectScope(t,null)||await this.load()}async moveFolderById(e,t){const o=this.folderPath(e);await gr(this.client,[e],t),this.refreshCountsSoon(),await this.refreshTree(),this.forgetPermissions();const i=(o==null?void 0:o.split("/").pop())??"",r=o?`${t.replace(/\/$/,"")}/${i}`:null;o&&r&&this.redirectScope(o,r)||await this.load()}async renameAsset(e,t){await rn(this.client,e,t),await this.load()}async deleteAssets(e){await nn(this.client,e),this.clearSelection(),this.refreshCountsSoon(),await this.load()}async moveAssets(e,t){await an(this.client,e,t),this.forgetPermissions(),this.clearSelection(),this.refreshCountsSoon(),await this.load()}refreshCountsSoon(){clearTimeout(this.countsTimer),this.countsTimer=setTimeout(()=>void this.refreshCounts(),pn)}async refreshCounts(){if(this.state.scope.type==="folder")try{const e=await Ge(this.client,{folderPath:this.currentFolderPath}),t=new Map(e.map(o=>[o.uuid,o]));this.set({folders:this.state.folders.map(o=>{const{fileCount:i,totalFileCount:r}=t.get(o.uuid)??o;return{...o,fileCount:i,totalFileCount:r}})})}catch{}}dispose(){clearTimeout(this.countsTimer)}facetParams(){const{types:e,size:t,duration:o,created:i,updated:r}=this.state.filters;return{types:e.length?e:void 0,sizeBucket:t??void 0,durationRange:o??void 0,createdWithin:i??void 0,updatedWithin:r??void 0}}async fetchAssetsPage(e){const{scope:t,sortBy:o,sortDirection:i}=this.state,r=this.state.searchQuery||void 0,n=this.facetParams();if(t.type==="favourites"){const p=[...this.state.favourites],f=await on(this.client,p.slice(0,Hs)),m=Date.now(),b=f.filter(k=>this.isInRoot(k.folder)&&en(k,n,m)&&tn(k,r??"")),w=sn(b,o,i);return{assets:w,total:w.length,truncated:p.length>Hs,hasMore:!1,fetched:0}}const l={sortBy:o,sortDirection:i,search:r,...n,offset:e,limit:jt},a=this.root==="/"?void 0:this.root;let c;if(t.type==="folder"){const p=this.state.searchQuery.trim()?1:0;c=await Pt(this.client,{...l,folder:t.value??this.root,recursive:p})}else if(t.type==="label"){const p=this.state.labels.find(m=>m.uuid===t.value),f=p?dn(p):void 0;c=await Pt(this.client,{...l,folder:a,recursive:1,q:f})}else c=await Pt(this.client,{...l,folder:a,recursive:1});const u=c.assets.length===jt;return{assets:c.assets,total:c.total,truncated:!1,hasMore:u,fetched:c.assets.length}}async load(){const e=++this.loadSeq;this.set({loading:!0,loadingMore:!1,error:null});try{const t=Ge(this.client,{folderPath:this.currentFolderPath}),o=this.fetchAssetsPage(0),[i,r]=await Promise.all([t,o]);if(e!==this.loadSeq)return;this.fetchedCount=r.fetched,this.set({folders:i,assets:r.assets,total:r.total,truncated:r.truncated,hasMore:r.hasMore,loading:!1,treeChildren:{...this.state.treeChildren,[this.currentFolderPath]:i}}),this.loadFolderPreviews(i,e)}catch(t){if(e!==this.loadSeq)return;this.set({error:t instanceof Error?t.message:String(t),loading:!1,folders:[],assets:[],total:0,truncated:!1,hasMore:!1})}}async addVideoPosters(e){const t=e.filter(o=>{var i;return o.file_uuid&&((i=o.file_type)==null?void 0:i.startsWith("video"))});if(t.length)try{const o=await ti(this.client,[...new Set(t.map(r=>r.file_uuid))]),i=new Map(o.map(r=>[r.uuid,r.thumbnailUrl]));for(const r of t)r.poster_url=i.get(r.file_uuid)}catch{}}async loadFolderPreviews(e,t){if(this.state.scope.type!=="folder"||!e.length||this.state.searchQuery||this.activeFilterCount)return;const o=e.map(r=>r.uuid);let i={};try{i=await un(this.client,o),await this.addVideoPosters(Object.values(i).flat())}catch{}t===this.loadSeq&&this.set({folderPreviews:Object.fromEntries(o.map(r=>[r,i[r]??[]]))})}async loadMore(){if(this.state.loading||this.state.loadingMore||!this.state.hasMore)return;const e=this.loadSeq;this.set({loadingMore:!0});try{const t=await this.fetchAssetsPage(this.fetchedCount);if(e!==this.loadSeq)return;this.fetchedCount+=t.fetched;const o=new Set(this.state.assets.map(r=>r.uuid)),i=t.assets.filter(r=>!o.has(r.uuid));this.set({assets:[...this.state.assets,...i],total:t.total,hasMore:t.hasMore,loadingMore:!1,error:null})}catch(t){if(e!==this.loadSeq)return;this.set({error:t instanceof Error?t.message:String(t),loadingMore:!1})}}}class gn{constructor(e="sfx-light-dam:favourites"){this.key=e}read(){try{const e=localStorage.getItem(this.key);return new Set(e?JSON.parse(e):[])}catch{return new Set}}write(e){try{localStorage.setItem(this.key,JSON.stringify([...e]))}catch{}}list(){return[...this.read()]}has(e){return this.read().has(e)}add(e){const t=this.read();t.add(e),this.write(t)}remove(e){const t=this.read();t.delete(e),this.write(t)}}const mn={excellent:90,good:75,fair:60},vn={fullhd:1920,large:1200,medium:600,small:300},bn={webp:"awebp,webp",gif:"agif,gif"};function xn(s,{preset:e=!1}={}){const t={},o=!e&&!!(s.width||s.height);return o&&s.width&&(t.w=s.width),o&&s.height&&(t.h=s.height),s.quality!=null&&s.format!=="png"&&(t.q=s.quality),s.format&&(t.force_format=bn[s.format]??s.format),s.fit&&o&&(t.func=s.fit),s.noUpscale&&o&&(t.org_if_sml=1),s.downloadAs&&(t.force_download=wn(s.downloadAs,s.format)),Object.keys(t).length&&(t.download=null),t}function wn(s,e){if(!e)return s;const t=e==="jpeg"?"jpg":e;return`${s.replace(/\.[^./\\]+$/,"")||s}.${t}`}const yn='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><path d="M24 4 42 14v20L24 44 6 34V14z" fill="#eef2ff" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/><path d="M24 4 42 14 24 24 6 14z" fill="#c7d2fe" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/><path d="M24 24v20M24 24 6 14M24 24 42 14" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/></svg>',I=`data:image/svg+xml,${encodeURIComponent(yn)}`,et={_default:g+"GENERIC.svg?vh=9a518a",png:g+"PNG.svg?vh=96cd9a",jpg:g+"JPG.svg?vh=06e819",jpg2:g+"JPG2.svg?vh=f0eb7f",jpeg:g+"JPEG.svg?vh=6a65e9",gif:g+"GIF.svg?vh=c3c2c3",bmp:g+"BMP.svg?vh=d2243a",webp:g+"WEBP.svg?vh=fedd74",svg:g+"SVG.svg?vh=a15e46",tiff:g+"TIFF.svg?vh=1f30c3",tif:g+"TIF.svg?vh=b383c9",heic:g+"HEIC.svg?vh=84adfe",avif:g+"AVIF.svg?vh=536b30",ico:g+"ICO.svg?vh=79063d",psd:g+"PSD.svg?vh=be6140",psb:g+"PSB.svg?vh=678646",ai:g+"AI.svg?vh=84b254",dwg:g+"DWG.svg?vh=971fb3",mp4:g+"MP4.svg?vh=42f175",webm:g+"WEBM.svg?vh=26a84a",avi:g+"AVI.svg?vh=d22ba8",mpeg:g+"MPEG.svg?vh=ba93bb",ogv:g+"OGV.svg?vh=74d453","3gp":g+"3GP.svg?vh=f0d388","3g2":g+"3G2.svg?vh=04c652",swf:g+"SWF.svg?vh=3955e2",fla:g+"FLA.svg?vh=daf585",m3u8:g+"M3U8.svg?vh=7d5e62",mp3:g+"MP3.svg?vh=66bbef",wav:g+"WAV.svg?vh=d7a7d5",aac:g+"AAC.svg?vh=07f3f9",oga:g+"OGA.svg?vh=a5c622",opus:g+"OPUS.svg?vh=9548b1",weba:g+"WEBA.svg?vh=4dcf70",mid:g+"MID.svg?vh=3f0e29",midi:g+"MIDI.svg?vh=9fedec",cda:g+"CDA.svg?vh=85b83b",pdf:g+"PDF.svg?vh=18c5f7",doc:g+"DOC.svg?vh=d1b47c",docx:g+"DOCX.svg?vh=1eb6b0",txt:g+"TXT.svg?vh=307979",rtf:g+"RTF.svg?vh=978c5f",xls:g+"XLS.svg?vh=13b5f7",xlsx:g+"XLSX.svg?vh=79d64a",ppt:g+"PPT.svg?vh=4ee29b",pptx:g+"PPTX.svg?vh=8b1568",pps:g+"PPT.svg?vh=4ee29b",csv:g+"CSV.svg?vh=4add78",tsv:g+"TSV.svg?vh=800a87",ssv:g+"SSV.svg?vh=f930c4",psv:g+"PSV.svg?vh=de269f",odt:g+"ODT.svg?vh=940781",ods:g+"ODS.svg?vh=9fbe9a",odp:g+"ODP.svg?vh=bf892d",dbf:g+"DBF.svg?vh=457bd4",vsd:g+"VSD.svg?vh=8a9ccb",abw:g+"ABW.svg?vh=313dc7",epub:g+"EPUB.svg?vh=15263d",azw:g+"AZW.svg?vh=a018b1",ics:g+"ICS.svg?vh=909f63",ogx:g+"OGX.svg?vh=f694d2",zip:g+"ZIP.svg?vh=84f98b",rar:g+"RAR.svg?vh=1d6423","7z":g+"7Z.svg?vh=e007e5",tar:g+"TAR.svg?vh=603aed",gz:g+"GZ.svg?vh=de13f7",bz:g+"BZ.svg?vh=0374ff",bz2:g+"BZ2.svg?vh=e14294",arc:g+"ARC.svg?vh=942fad",jar:g+"JAR.svg?vh=149796",mpkg:g+"MPKG.svg?vh=dea655",ttf:g+"TTF.svg?vh=d2e2c1",otf:g+"OTF.svg?vh=c904fd",woff:g+"WOFF.svg?vh=4b8177",woff2:g+"WOFF2.svg?vh=b532d3",eot:g+"EOT.svg?vh=a54980",js:g+"JS.svg?vh=524691",mjs:g+"MJS.svg?vh=d57921",ts:g+"TS.svg?vh=9af3ae",css:g+"CSS.svg?vh=287863",html:g+"HTML.svg?vh=fa7a87",htm:g+"HTM.svg?vh=21323d",xhtml:g+"XHTML.svg?vh=e6d6a9",xul:g+"XUL.svg?vh=6c9c71",json:g+"JSON.svg?vh=104c9e",jsonld:g+"JSONLD.svg?vh=f30c0f",xml:g+"XML.svg?vh=7f7194",php:g+"PHP.svg?vh=503e36",sh:g+"SH.svg?vh=3b820e",csh:g+"CSH.svg?vh=08c0cc",exe:g+"EXE.svg?vh=ccca53",iso:g+"ISO.svg?vh=064b8f",bin:g+"BIN.svg?vh=1e9618",glb:I,gltf:I,obj:I,fbx:I,stl:I,usdz:I,ply:I,"3ds":I,dae:I};function Dd(){return et._default}const $n={"image/svg+xml":"svg","image/vnd.adobe.photoshop":"psd","video/quicktime":"mp4","video/x-msvideo":"avi","audio/mpeg":"mp3","audio/x-wav":"wav","audio/wave":"wav","audio/ogg":"oga","video/ogg":"ogv","application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx","application/vnd.ms-excel":"xls","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"xlsx","application/vnd.ms-powerpoint":"ppt","application/vnd.openxmlformats-officedocument.presentationml.presentation":"pptx","application/vnd.oasis.opendocument.text":"odt","application/vnd.oasis.opendocument.spreadsheet":"ods","application/vnd.oasis.opendocument.presentation":"odp","application/epub+zip":"epub","application/x-zip-compressed":"zip","application/x-7z-compressed":"7z","application/x-rar-compressed":"rar","application/vnd.rar":"rar","application/gzip":"gz","application/x-tar":"tar","application/ld+json":"jsonld","application/xhtml+xml":"xhtml","text/plain":"txt","text/javascript":"js","application/javascript":"js","text/calendar":"ics","font/sfnt":"ttf"};function kn(s){const e=(s??"").split(";")[0].trim().toLowerCase();return e.includes("/")?$n[e]??e.split("/")[1]:""}function Ue(s,e){const t=((s==null?void 0:s.split(".").pop())||"").toLowerCase();return et[t]||et[kn(e)]||et._default}function _n(s){return s?N(s,{w:600,force_format:"webp,jpeg",doc_page:1,bypass_process_proxy:1,func:null}):""}const Cn=8e8,Sn=new Set("dng cr2 cr3 crw nef nrw arw sr2 srf orf raw rw2 raf pef srw x3f erf mrw 3fr dcr kdc".split(" ")),En=new Set("x-adobe-dng x-canon-cr2 x-canon-cr3 x-canon-crw x-nikon-nef x-nikon-nrw x-sony-arw x-sony-sr2 x-sony-srf x-olympus-orf x-panasonic-raw x-panasonic-rw2 x-fuji-raf x-pentax-pef x-samsung-srw x-sigma-x3f x-epson-erf x-minolta-mrw x-hasselblad-3fr x-kodak-dcr x-kodak-kdc".split(" ").map(s=>`image/${s}`)),An=new Set("jpg jpeg png gif webp svg avif bmp tif tiff heic heif ico psd".split(" ")),Mn=new Set("mp4 webm mov m4v avi mkv ogv".split(" ")),Pn="fdt",Tn="text/xml+sfxtemplate";function oi(s){const e=(s.mime??"").toLowerCase(),t=(s.name.split(".").pop()??"").toLowerCase();return e===Tn||t===Pn}function zn(s){const e=(s.mime??"").toLowerCase(),t=(s.name.split(".").pop()??"").toLowerCase(),o=!e.includes("/");return En.has(e)||Sn.has(t)?"raw":oi(s)?"image":e.includes("pdf")||o&&t==="pdf"?"pdf":o&&An.has(t)?"image":o&&Mn.has(t)?"video":e.startsWith("image")?"image":e.startsWith("video")?"video":"other"}const se=(...s)=>s.find(e=>!!e)??"",Dn=new Set(["w","h","q","dpr","func","gravity","force_format"]);function Ln(s,e){if(!s||!e)return s;const t=e.replace(/^\?/,"").split("&").filter(o=>{if(!o)return!1;const i=o.split("=")[0];let r=i;try{r=decodeURIComponent(i)}catch{}return!Dn.has(r)});return t.length?`${s}${s.includes("?")?"&":"?"}${t.join("&")}`:s}function gt(s,e,t={}){const{thumbnailWidth:o=240,thumbnailFunc:i="bound"}=t,r=s.isPublic?null:t.secretKey,n=se(s.cdnPermalinkUrl,s.cdnUrl),l=n?Go(is(n,e),r,e):"",a=oi(s)?Ln(l,s.templateQuery):l,c=s.thumbnailUrl??"",u=s.previewUrl??"",p=s.videoThumbnailUrl??"";let f,m;switch(zn(s)){case"raw":{const w=a?N(a,{w:o,func:i}):"";f=m=se(u,c,w);break}case"image":{const w=a?N(a,{w:o,func:i}):"";f=se(c,u,w),m=se(a,u,c);break}case"video":f=m=se(p,c,u);break;case"pdf":{const w=a?N(_n(a),{w:o}):"";f=m=se(c,u,w);break}default:f=m=se(c,u)}const b=(s.size??0)>Cn;return{imageUrl:m,thumbnailUrl:f,originalUrl:a,downloadUrl:(b||!a)&&s.publicUrl?s.publicUrl:a,iconUrl:Ue(s.name,s.mime)}}function On(s){const e=s.url;return typeof e=="object"&&e!==null}function ns(s){var t,o,i,r,n,l;if(!On(s))return{name:s.name,mime:s.fileType||s.type,size:s.size,isPublic:s.isPublic,cdnUrl:s.cdnUrl,thumbnailUrl:s.thumbnailUrl};const e=s.info??{};return{name:s.name,mime:s.mime||s.type,size:(t=s.size)==null?void 0:t.bytes,isPublic:s.visibility===void 0?void 0:Xo(s.visibility),cdnUrl:(o=s.url)==null?void 0:o.cdn,cdnPermalinkUrl:(i=s.url)==null?void 0:i.cdn_permalink,publicUrl:(r=s.url)==null?void 0:r.public,thumbnailUrl:e.thumbnail||e.image_thumbnail||((n=s.data)==null?void 0:n.thumbnail),previewUrl:e.preview,videoThumbnailUrl:e.video_thumbnail,templateQuery:(l=e.custom)==null?void 0:l.template_query}}function mt(s){if(s==null||!Number.isFinite(s)||s<0)return"—";const e=["B","KB","MB","GB","TB"];let t=s,o=0;for(;t>=1024&&o<e.length-1;)t/=1024,o++;const i=(l,a)=>{const c=a>0&&Math.round(l*10)/10<10?1:0,u=l.toFixed(c);return{str:u,rounded:Number(u)}},r=i(t,o);let n=r.str;return r.rounded>=1024&&o<e.length-1&&(t/=1024,o++,n=i(t,o).str),`${n} ${e[o]}`}function it(s){if(!s)return"—";const e=new Date(s);return Number.isNaN(e.getTime())?s:e.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}function ii(s,e){return s&&e?`${s} × ${e}`:"—"}function ri(s,e){let t;const o=((...i)=>{clearTimeout(t),t=setTimeout(()=>s(...i),e)});return o.cancel=()=>clearTimeout(t),o}const Fn=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,qt="/";function rt(s){const e=s.trim().toLowerCase();return Fn.test(e)?e.slice(0,-4):e}function Rn(s){const e=new Map;for(const t of Object.keys(s.uuids)){const o=rt(t);e.has(o)||e.set(o,t)}return[...e.values()]}function js(s,e){var i;const t=[];let o=0;for(const r of s){const n=(i=e[r])==null?void 0:i.title;n?t.push(n):o+=1}return{titles:t,hiddenCount:o}}function qs(s){const e=s.replace(/\/+$/,"");return e&&!e.startsWith(qt)?`${qt}${e}`:e}function In(s,e){return s===e||s.startsWith(`${e}${qt}`)}function Un(s){const e=new Map;for(const[t,o]of Object.entries(s.uuids)){const i=rt(t),r=e.get(i)??new Set;o.forEach(n=>r.add(n)),e.set(i,r)}return e}function Nn({selection:s,inUse:e,folderFiles:t=[]}){const o=Un(e),i=new Set,r=new Set,n=[];for(const a of s.files){const c=rt(a.uuid),u=o.get(c);!(u!=null&&u.size)||i.has(c)||(i.add(c),u.forEach(p=>r.add(p)),n.push({uuid:a.uuid,portals:js(u,e.portals)}))}const l=s.folders.map(a=>({folder:a,path:qs(a.path),fileCount:0,portalUuids:new Set}));for(const a of t){const c=rt(a.uuid),u=o.get(c);if(!(u!=null&&u.size)||i.has(c))continue;const p=qs(a.folderPath),f=l.find(({path:m})=>In(p,m));f&&(i.add(c),f.fileCount+=1,u.forEach(m=>{f.portalUuids.add(m),r.add(m)}))}return{files:n,folders:l.filter(({fileCount:a})=>a>0).map(({folder:a,fileCount:c,portalUuids:u})=>({uuid:a.uuid,path:a.path,fileCount:c,portals:js(u,e.portals)})),portalCount:r.size,hasPortalReferences:Object.keys(e.portals).length>0}}const Hn="https://api-portals.scaleflex.com",Bn=1e4,jn=5*6e4,F={SKIPPED:"skipped",NONE:"none",IN_USE:"inUse",FAILED:"failed"},qn=403;class ni extends Error{constructor(e){super(`portals-api answered ${e}`),this.status=e}}const Vs=new Map;async function Ws(s,e,t){const o=new AbortController,i=setTimeout(()=>o.abort(),Bn),r=()=>o.abort();t==null||t.addEventListener("abort",r);try{const n=await fetch(s,{headers:e,signal:o.signal});if(!n.ok)throw new ni(n.status);return await n.json()}finally{clearTimeout(i),t==null||t.removeEventListener("abort",r)}}const Ks=s=>s instanceof ni&&s.status===qn;function Vn({client:s,container:e,baseUrl:t=Hn}){const o=t.replace(/\/+$/,""),i=`${o}|${e}`,r=()=>({"X-Filerobot-Key":s.authKey??"","X-Project-Container":e}),n=async l=>{if((Vs.get(i)??0)>Date.now())return!0;try{const{count:a}=await Ws(`${o}/portals/count`,r(),l);return a>0?!1:(Vs.set(i,Date.now()+jn),!0)}catch(a){if(Ks(a))throw a;return null}};return{async check(l,a){try{if(await n(a))return{status:F.SKIPPED};const c=await Ws(`${o}/assets/in-use`,r(),a);if(Object.keys(c.portals??{}).length===0)return{status:F.SKIPPED};const u=l.folders.length?Rn(c):[],p=u.length?(await ti(s,u)).map(b=>({uuid:b.uuid,folderPath:b.folder})):[],f=Nn({selection:l,inUse:c,folderFiles:p});return{status:f.files.length+f.folders.length>0?F.IN_USE:F.NONE,impact:f}}catch(c){return Ks(c)?{status:F.SKIPPED}:{status:F.FAILED}}}}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const as={ATTRIBUTE:1,CHILD:2,ELEMENT:6},vt=s=>(...e)=>({_$litDirective$:s,values:e});let bt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,o){this._$Ct=e,this._$AM=t,this._$Ci=o}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const Tt=s=>s.includes("-")?s:s.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`);class Wn extends bt{constructor(e){if(super(e),this._appliedProps=new Set,e.type!==as.ELEMENT)throw new Error("cspStyle must be used as an element directive: <el ${cspStyle({...})}>")}render(e){return R}update(e,[t]){if(t===this._lastStyles)return R;this._lastStyles=t;const{style:o}=e.element,i=t??{};for(const r of this._appliedProps)(!(r in i)||i[r]==null||i[r]==="")&&(o.removeProperty(Tt(r)),this._appliedProps.delete(r));for(const[r,n]of Object.entries(i))n!=null&&n!==""?(o.setProperty(Tt(r),n),this._appliedProps.add(r)):this._appliedProps.has(r)&&(o.removeProperty(Tt(r)),this._appliedProps.delete(r));return R}}const xt=vt(Wn);function ai(s,e){customElements.get(s)||customElements.define(s,e)}const A=s=>e=>(ai(s,e),e);var Kn=Object.defineProperty,Yn=Object.getOwnPropertyDescriptor,ls=(s,e,t,o)=>{for(var i=o>1?void 0:o?Yn(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&Kn(e,t,i),i};const Gn={sparkles:[{tag:"path",attrs:{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"}},{tag:"path",attrs:{d:"M5 3v4"}},{tag:"path",attrs:{d:"M19 17v4"}},{tag:"path",attrs:{d:"M3 5h4"}},{tag:"path",attrs:{d:"M17 19h4"}}],search:[{tag:"circle",attrs:{cx:"11",cy:"11",r:"8"}},{tag:"path",attrs:{d:"m21 21-4.3-4.3"}}],check:"M20 6 9 17l-5-5","check-check":[{tag:"path",attrs:{d:"M18 6 7 17l-5-5"}},{tag:"path",attrs:{d:"m22 10-7.5 7.5L13 16"}}],close:[{tag:"path",attrs:{d:"M18 6 6 18"}},{tag:"path",attrs:{d:"m6 6 12 12"}}],"chevron-left":"m15 18-6-6 6-6","chevron-right":"m9 18 6-6-6-6","chevron-down":"m6 9 6 6 6-6",download:[{tag:"path",attrs:{d:"M12 15V3"}},{tag:"path",attrs:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}},{tag:"path",attrs:{d:"m7 10 5 5 5-5"}}],upload:[{tag:"path",attrs:{d:"M12 3v12"}},{tag:"path",attrs:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}},{tag:"path",attrs:{d:"m17 8-5-5-5 5"}}],fullscreen:[{tag:"path",attrs:{d:"M8 3H5a2 2 0 0 0-2 2v3"}},{tag:"path",attrs:{d:"M21 8V5a2 2 0 0 0-2-2h-3"}},{tag:"path",attrs:{d:"M3 16v3a2 2 0 0 0 2 2h3"}},{tag:"path",attrs:{d:"M16 21h3a2 2 0 0 0 2-2v-3"}}],trash:[{tag:"path",attrs:{d:"M10 11v6"}},{tag:"path",attrs:{d:"M14 11v6"}},{tag:"path",attrs:{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}},{tag:"path",attrs:{d:"M3 6h18"}},{tag:"path",attrs:{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}}],more:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"1"}},{tag:"circle",attrs:{cx:"19",cy:"12",r:"1"}},{tag:"circle",attrs:{cx:"5",cy:"12",r:"1"}}],grid:[{tag:"rect",attrs:{x:"3",y:"3",width:"18",height:"18",rx:"2"}},{tag:"path",attrs:{d:"M12 3v18"}},{tag:"path",attrs:{d:"M3 12h18"}}],list:[{tag:"path",attrs:{d:"M3 5h.01"}},{tag:"path",attrs:{d:"M3 12h.01"}},{tag:"path",attrs:{d:"M3 19h.01"}},{tag:"path",attrs:{d:"M8 5h13"}},{tag:"path",attrs:{d:"M8 12h13"}},{tag:"path",attrs:{d:"M8 19h13"}}],preview:[{tag:"path",attrs:{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"3"}}],select:[{tag:"path",attrs:{d:"M5 12h14"}},{tag:"path",attrs:{d:"M12 5v14"}}],"gallery-vertical-end":[{tag:"path",attrs:{d:"M7 2h10"}},{tag:"path",attrs:{d:"M5 6h14"}},{tag:"rect",attrs:{width:"18",height:"12",x:"3",y:"10",rx:"2"}}],filter:[{tag:"path",attrs:{d:"M2 5h20"}},{tag:"path",attrs:{d:"M6 12h12"}},{tag:"path",attrs:{d:"M9 19h6"}}],sort:[{tag:"path",attrs:{d:"m21 16-4 4-4-4"}},{tag:"path",attrs:{d:"M17 20V4"}},{tag:"path",attrs:{d:"m3 8 4-4 4 4"}},{tag:"path",attrs:{d:"M7 4v16"}}],"sort-asc":[{tag:"path",attrs:{d:"m3 8 4-4 4 4"}},{tag:"path",attrs:{d:"M7 4v16"}},{tag:"path",attrs:{d:"M11 12h4"}},{tag:"path",attrs:{d:"M11 16h7"}},{tag:"path",attrs:{d:"M11 20h10"}}],"sort-desc":[{tag:"path",attrs:{d:"m3 16 4 4 4-4"}},{tag:"path",attrs:{d:"M7 20V4"}},{tag:"path",attrs:{d:"M11 4h4"}},{tag:"path",attrs:{d:"M11 8h7"}},{tag:"path",attrs:{d:"M11 12h10"}}],image:[{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}},{tag:"circle",attrs:{cx:"9",cy:"9",r:"2"}},{tag:"path",attrs:{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}}],video:[{tag:"path",attrs:{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}},{tag:"rect",attrs:{x:"2",y:"6",width:"14",height:"12",rx:"2"}}],audio:[{tag:"path",attrs:{d:"M9 18V5l12-2v13"}},{tag:"circle",attrs:{cx:"6",cy:"18",r:"3"}},{tag:"circle",attrs:{cx:"18",cy:"16",r:"3"}}],music:[{tag:"path",attrs:{d:"M9 18V5l12-2v13"}},{tag:"circle",attrs:{cx:"6",cy:"18",r:"3"}},{tag:"circle",attrs:{cx:"18",cy:"16",r:"3"}}],document:[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 9H8"}},{tag:"path",attrs:{d:"M16 13H8"}},{tag:"path",attrs:{d:"M16 17H8"}}],"file-text":[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 9H8"}},{tag:"path",attrs:{d:"M16 13H8"}},{tag:"path",attrs:{d:"M16 17H8"}}],file:[{tag:"path",attrs:{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}}],archive:[{tag:"rect",attrs:{width:"20",height:"5",x:"2",y:"3",rx:"1"}},{tag:"path",attrs:{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}},{tag:"path",attrs:{d:"M10 12h4"}}],font:[{tag:"path",attrs:{d:"M12 4v16"}},{tag:"path",attrs:{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}},{tag:"path",attrs:{d:"M9 20h6"}}],text:[{tag:"path",attrs:{d:"M12 4v16"}},{tag:"path",attrs:{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"}},{tag:"path",attrs:{d:"M9 20h6"}}],clapperboard:[{tag:"path",attrs:{d:"m12.296 3.464 3.02 3.956"}},{tag:"path",attrs:{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}},{tag:"path",attrs:{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}},{tag:"path",attrs:{d:"m6.18 5.276 3.1 3.899"}}],folder:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z","folder-open":"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2","folder-plus":[{tag:"path",attrs:{d:"M12 10v6"}},{tag:"path",attrs:{d:"M9 13h6"}},{tag:"path",attrs:{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}}],inbox:[{tag:"path",attrs:{d:"M22 12L16 12L14 15L10 15L8 12L2 12"}},{tag:"path",attrs:{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}}],tags:[{tag:"path",attrs:{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"}},{tag:"path",attrs:{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"}},{tag:"circle",attrs:{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor"}}],tag:[{tag:"path",attrs:{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}},{tag:"circle",attrs:{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}}],hash:[{tag:"path",attrs:{d:"M4 9h16"}},{tag:"path",attrs:{d:"M4 15h16"}},{tag:"path",attrs:{d:"M10 3 8 21"}},{tag:"path",attrs:{d:"M14 3 16 21"}}],calendar:[{tag:"path",attrs:{d:"M8 2v4"}},{tag:"path",attrs:{d:"M16 2v4"}},{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"4",rx:"2"}},{tag:"path",attrs:{d:"M3 10h18"}}],"file-type":[{tag:"path",attrs:{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}},{tag:"path",attrs:{d:"M14 2v4a2 2 0 0 0 2 2h4"}},{tag:"path",attrs:{d:"M2 13v-1h6v1"}},{tag:"path",attrs:{d:"M5 12v6"}},{tag:"path",attrs:{d:"M4 18h2"}}],scaling:[{tag:"path",attrs:{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}},{tag:"path",attrs:{d:"M14 15H9v-5"}},{tag:"path",attrs:{d:"M20 9V4h-5"}},{tag:"path",attrs:{d:"M20 4l-6 6"}}],history:[{tag:"path",attrs:{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}},{tag:"path",attrs:{d:"M3 3v5h5"}},{tag:"path",attrs:{d:"M12 7v5l4 2"}}],"swatch-book":[{tag:"path",attrs:{d:"M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"}},{tag:"path",attrs:{d:"M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"}},{tag:"path",attrs:{d:"M7 17h.01"}},{tag:"path",attrs:{d:"m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"}}],"badge-check":[{tag:"path",attrs:{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"}},{tag:"path",attrs:{d:"m9 12 2 2 4-4"}}],"file-check-2":[{tag:"path",attrs:{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"}},{tag:"path",attrs:{d:"M14 2v4a2 2 0 0 0 2 2h4"}},{tag:"path",attrs:{d:"m3 15 2 2 4-4"}}],"user-star":[{tag:"path",attrs:{d:"M16.051 12.616a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z"}},{tag:"path",attrs:{d:"M8 15H7a4 4 0 0 0-4 4v2"}},{tag:"circle",attrs:{cx:"10",cy:"7",r:"4"}}],"calendar-check-2":[{tag:"path",attrs:{d:"M8 2v4"}},{tag:"path",attrs:{d:"M16 2v4"}},{tag:"path",attrs:{d:"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"}},{tag:"path",attrs:{d:"M3 10h18"}},{tag:"path",attrs:{d:"m16 20 2 2 4-4"}}],box:[{tag:"path",attrs:{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}},{tag:"path",attrs:{d:"m3.3 7 8.7 5 8.7-5"}},{tag:"path",attrs:{d:"M12 22V12"}}],"layout-grid":[{tag:"rect",attrs:{width:"7",height:"7",x:"3",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"14",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"14",y:"14",rx:"1"}},{tag:"rect",attrs:{width:"7",height:"7",x:"3",y:"14",rx:"1"}}],"layout-template":[{tag:"rect",attrs:{width:"18",height:"7",x:"3",y:"3",rx:"1"}},{tag:"rect",attrs:{width:"9",height:"7",x:"3",y:"14",rx:"1"}},{tag:"rect",attrs:{width:"5",height:"7",x:"16",y:"14",rx:"1"}}],pin:[{tag:"path",attrs:{d:"M12 17v5"}},{tag:"path",attrs:{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 2-2H6a2 2 0 0 0 2 2 1 1 0 0 1 1 1z"}}],"pin-off":[{tag:"path",attrs:{d:"M12 17v5"}},{tag:"path",attrs:{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 2-2H6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v2.34"}},{tag:"path",attrs:{d:"M2 2l20 20"}},{tag:"path",attrs:{d:"M9 12a2 2 0 0 1-1.11 1.79l-1.78.9"}},{tag:"path",attrs:{d:"M17 17H5"}}],lock:[{tag:"rect",attrs:{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}},{tag:"path",attrs:{d:"M7 11V7a5 5 0 0 1 10 0v4"}}],"lock-keyhole":[{tag:"circle",attrs:{cx:"12",cy:"16",r:"1"}},{tag:"rect",attrs:{x:"3",y:"10",width:"18",height:"12",rx:"2"}},{tag:"path",attrs:{d:"M7 10V7a5 5 0 0 1 10 0v3"}}],"lock-keyhole-open":[{tag:"circle",attrs:{cx:"12",cy:"16",r:"1"}},{tag:"rect",attrs:{x:"3",y:"10",width:"18",height:"12",rx:"2"}},{tag:"path",attrs:{d:"M7 10V7a5 5 0 0 1 9.33-2.5"}}],info:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 16v-4"}},{tag:"path",attrs:{d:"M12 8h.01"}}],globe:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}},{tag:"path",attrs:{d:"M2 12h20"}}],"circle-check-big":[{tag:"path",attrs:{d:"M21.801 10A10 10 0 1 1 17 3.335"}},{tag:"path",attrs:{d:"m9 11 3 3L22 4"}}],"x-circle":[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"m15 9-6 6"}},{tag:"path",attrs:{d:"m9 9 6 6"}}],ban:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"m4.9 4.9 14.2 14.2"}}],clock:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"path",attrs:{d:"M12 6v6l4 2"}}],"toggle-left":[{tag:"rect",attrs:{width:"20",height:"14",x:"2",y:"5",rx:"7"}},{tag:"circle",attrs:{cx:"9",cy:"12",r:"3"}}],"file-digit":[{tag:"path",attrs:{d:"M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"}},{tag:"path",attrs:{d:"M14 2v5a1 1 0 0 0 1 1h5"}},{tag:"path",attrs:{d:"M10 16h2v6"}},{tag:"path",attrs:{d:"M10 22h4"}},{tag:"rect",attrs:{width:"4",height:"6",x:"2",y:"16",rx:"2"}}],"decimals-arrow-right":[{tag:"path",attrs:{d:"M10 18h10"}},{tag:"path",attrs:{d:"m17 21 3-3-3-3"}},{tag:"path",attrs:{d:"M3 11h.01"}},{tag:"rect",attrs:{width:"5",height:"8",x:"15",y:"3",rx:"2.5"}},{tag:"rect",attrs:{width:"5",height:"8",x:"6",y:"3",rx:"2.5"}}],"text-initial":[{tag:"path",attrs:{d:"M15 5h6"}},{tag:"path",attrs:{d:"M15 12h6"}},{tag:"path",attrs:{d:"M3 19h18"}},{tag:"path",attrs:{d:"m3 12 3.553-7.724a.5.5 0 0 1 .894 0L11 12"}},{tag:"path",attrs:{d:"M3.92 10h6.16"}}],"text-align-justify":[{tag:"path",attrs:{d:"M3 5h18"}},{tag:"path",attrs:{d:"M3 12h18"}},{tag:"path",attrs:{d:"M3 19h18"}}],paperclip:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551","link-2":[{tag:"path",attrs:{d:"M9 17H7A5 5 0 0 1 7 7h2"}},{tag:"path",attrs:{d:"M15 7h2a5 5 0 1 1 0 10h-2"}},{tag:"path",attrs:{d:"M8 12h8"}}],"circle-dot":[{tag:"circle",attrs:{cx:"12",cy:"12",r:"10"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"1"}}],"square-check":[{tag:"rect",attrs:{width:"18",height:"18",x:"3",y:"3",rx:"2"}},{tag:"path",attrs:{d:"m9 12 2 2 4-4"}}],locate:[{tag:"path",attrs:{d:"M2 12h3"}},{tag:"path",attrs:{d:"M19 12h3"}},{tag:"path",attrs:{d:"M12 2v3"}},{tag:"path",attrs:{d:"M12 19v3"}},{tag:"circle",attrs:{cx:"12",cy:"12",r:"7"}}],"list-ordered":[{tag:"path",attrs:{d:"M11 5h10"}},{tag:"path",attrs:{d:"M11 12h10"}},{tag:"path",attrs:{d:"M11 19h10"}},{tag:"path",attrs:{d:"M4 4h1v5"}},{tag:"path",attrs:{d:"M4 9h2"}},{tag:"path",attrs:{d:"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"}}],plus:[{tag:"path",attrs:{d:"M5 12h14"}},{tag:"path",attrs:{d:"M12 5v14"}}],component:[{tag:"path",attrs:{d:"M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"}},{tag:"path",attrs:{d:"M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"}}],copy:[{tag:"rect",attrs:{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}},{tag:"path",attrs:{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}}],link:[{tag:"path",attrs:{d:"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"}},{tag:"path",attrs:{d:"M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"}}],move:[{tag:"path",attrs:{d:"M5 9 2 12l3 3"}},{tag:"path",attrs:{d:"M9 5l3-3 3 3"}},{tag:"path",attrs:{d:"M15 19l-3 3-3-3"}},{tag:"path",attrs:{d:"M19 9l3 3-3 3"}},{tag:"path",attrs:{d:"M2 12h20"}},{tag:"path",attrs:{d:"M12 2v20"}}],pencil:[{tag:"path",attrs:{d:"M12 20h9"}},{tag:"path",attrs:{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"}}],unlock:[{tag:"rect",attrs:{x:"5",y:"11",width:"14",height:"10",rx:"2"}},{tag:"path",attrs:{d:"M8 11V7a4 4 0 0 1 7.5-2"}}],star:[{tag:"path",attrs:{d:"m12 17.3-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z"}}],"star-filled":[{tag:"path",attrs:{d:"m12 17.3-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.4 4.8 1.6 7z",fill:"currentColor"}}],dot:[{tag:"circle",attrs:{cx:"12",cy:"12",r:"5",fill:"currentColor"}}]};let Ne=class extends ${constructor(){super(...arguments),this.name="",this.size=20}render(){const s=Gn[this.name];if(!s)return h;const e=typeof s=="string"?Ye`<path d=${s}></path>`:s.map(t=>{const{tag:o,attrs:i}=t;return o==="circle"?Ye`<circle cx=${i.cx} cy=${i.cy} r=${i.r} fill=${i.fill??"none"}></circle>`:o==="rect"?Ye`<rect width=${i.width} height=${i.height} x=${i.x} y=${i.y} rx=${i.rx??"0"} ry=${i.ry??"0"}></rect>`:Ye`<path d=${i.d} fill=${i.fill??"none"}></path>`});return d`
      <svg
        ${xt({"--icon-size":`${this.size}px`})}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        ${e}
      </svg>
    `}};Ne.styles=[_`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      svg {
        width: var(--icon-size, 20px);
        height: var(--icon-size, 20px);
      }
    `];ls([v()],Ne.prototype,"name",2);ls([v({type:Number})],Ne.prototype,"size",2);Ne=ls([A("sfx-icon")],Ne);var Xn=Object.defineProperty,Zn=Object.getOwnPropertyDescriptor,li=(s,e,t,o)=>{for(var i=o>1?void 0:o?Zn(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&Xn(e,t,i),i};let nt=class extends ${constructor(){super(...arguments),this.size=24}render(){return d`<div
      class="spinner"
      ${xt({width:`${this.size}px`,height:`${this.size}px`})}
    ></div>`}};nt.styles=[_`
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
    `];li([v({type:Number})],nt.prototype,"size",2);nt=li([A("sfx-spinner")],nt);var Qn=Object.defineProperty,Jn=Object.getOwnPropertyDescriptor,di=(s,e,t,o)=>{for(var i=o>1?void 0:o?Jn(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&Qn(e,t,i),i};let at=class extends ${constructor(){super(...arguments),this.variant="default"}render(){return d`<span class="badge"><slot></slot></span>`}};at.styles=[_`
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
    `];di([v({reflect:!0})],at.prototype,"variant",2);at=di([A("sfx-badge")],at);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ea=s=>s??h;var ta=Object.defineProperty,qe=(s,e,t,o)=>{for(var i=void 0,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=n(e,t,i)||i);return i&&ta(e,t,i),i};const Ys=6,_e=4,sa=()=>typeof HTMLElement<"u"&&Object.prototype.hasOwnProperty.call(HTMLElement.prototype,"popover"),bs=class bs extends ${constructor(){super(...arguments),this.text="",this.placement="top",this.multiline=!1,this.floating=!1,this._open=!1,this._scrollRoots=[],this._hovered=!1,this._focused=!1,this._cancelWait=()=>clearTimeout(this._wait),this._onEnter=()=>{this._hovered=!0,this._cancelWait();const e=this._usePopover?parseFloat(getComputedStyle(this).getPropertyValue("--sfx-tooltip-delay")):0;e>0?this._wait=setTimeout(()=>this.show(),e):this.show()},this._onMouseLeave=()=>{this._hovered=!1,this._cancelWait(),this._focused||this.hide()},this._onFocusOut=e=>{e.relatedTarget instanceof Node&&this.contains(e.relatedTarget)||(this._focused=!1,this._hovered||this.hide())},this._onScroll=()=>this.hide(),this._onFocusIn=e=>{const t=e.target;let o=!0;try{o=!!(t!=null&&t.matches(":focus-visible"))}catch{}o&&(this._focused=!0,this.show())},this._onKeyDown=e=>{e.key!=="Escape"||!this._open||(e.preventDefault(),e.stopPropagation(),this.hide())}}get _usePopover(){return this.floating&&sa()}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this._onEnter),this.addEventListener("mouseleave",this._onMouseLeave),this.addEventListener("focusin",this._onFocusIn),this.addEventListener("focusout",this._onFocusOut),this.addEventListener("keydown",this._onKeyDown),this.addEventListener("pointerdown",this._cancelWait)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this._onEnter),this.removeEventListener("mouseleave",this._onMouseLeave),this.removeEventListener("focusin",this._onFocusIn),this.removeEventListener("focusout",this._onFocusOut),this.removeEventListener("keydown",this._onKeyDown),this.removeEventListener("pointerdown",this._cancelWait),this._cancelWait(),this.hide()}show(){const e=this._tip;!this._usePopover||!e||!this.text||(this._open||(e.showPopover(),this._open=!0,this._listenForScroll(!0)),this._position(e))}hide(){var e;if(this._open){this._open=!1,this._listenForScroll(!1);try{(e=this._tip)==null||e.hidePopover()}catch{}}}get open(){return this._open}updated(e){super.updated(e),!(!e.has("text")||!this._open)&&(this.text?this._tip&&this._position(this._tip):this.hide())}_listenForScroll(e){e&&(this._scrollRoots=this._enclosingRoots());const t={capture:!0,passive:!0},o=[...this._scrollRoots.map(i=>[i,"scroll"]),[window,"scroll"],[window,"wheel"],[window,"touchmove"]];for(const[i,r]of o)e?i.addEventListener(r,this._onScroll,t):i.removeEventListener(r,this._onScroll,t);e||(this._scrollRoots=[])}_enclosingRoots(){const e=[];let t=this.getRootNode();for(;t instanceof ShadowRoot;)e.push(t),t=t.host.getRootNode();return t instanceof Document&&e.push(t),e}_position(e){const t=this.getBoundingClientRect(),o=e.getBoundingClientRect(),i=window.innerWidth||document.documentElement.clientWidth,r=window.innerHeight||document.documentElement.clientHeight,n=t.top-Ys-o.height,l=t.bottom+Ys,a=n>=_e,c=l+o.height<=r-_e,u=this.placement==="bottom"?c||!a?l:n:a||!c?n:l,p=t.left+t.width/2-o.width/2,f=Math.max(_e,Math.min(p,i-o.width-_e));e.style.top=`${Math.max(_e,u)}px`,e.style.left=`${f}px`}render(){const e=this._usePopover,t=["tip",this.placement==="bottom"?"bottom":"",e?"popover":""].filter(Boolean).join(" ");return d`
      <slot></slot>
      <div class=${t} role="tooltip" popover=${ea(e?"manual":void 0)}>
        ${this.text}
      </div>
    `}};bs.styles=[_`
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
    `];let J=bs;qe([v()],J.prototype,"text");qe([v()],J.prototype,"placement");qe([v({type:Boolean,reflect:!0})],J.prototype,"multiline");qe([v({type:Boolean,reflect:!0})],J.prototype,"floating");qe([ft(".tip")],J.prototype,"_tip");var oa=Object.getOwnPropertyDescriptor,ia=(s,e,t,o)=>{for(var i=o>1?void 0:o?oa(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=n(i)||i);return i};let Gs=class extends J{};Gs=ia([A("sfx-tooltip")],Gs);const zt=(s,e)=>s.replace(/\{\{(\w+)\}\}/g,(t,o)=>String(e[o]??"")),ra=(s,e,t)=>{if(typeof e=="string")return zt(e,t??{});if(typeof e=="object"&&e!==null){const o=e,i=o.count;if(i!==void 0){const r=String((i===1?o.defaultValue_one:o.defaultValue_other)??o.defaultValue??s);return zt(r,o)}return zt(String(o.defaultValue??s),o)}return s};var na=Object.defineProperty,ds=(s,e,t,o)=>{for(var i=void 0,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=n(e,t,i)||i);return i&&na(e,t,i),i};const xs=class xs extends ${constructor(){super(...arguments),this.t=ra,this.duration=6e3,this._toasts=[],this._nextId=0}show(e,t="error"){const o=++this._nextId;this._toasts=[...this._toasts,{id:o,message:e,type:t,leaving:!1}],setTimeout(()=>this._dismiss(o),this.duration)}_dismiss(e){const t=this._toasts.findIndex(i=>i.id===e);if(t===-1)return;const o=[...this._toasts];o[t]={...o[t],leaving:!0},this._toasts=o,setTimeout(()=>{this._toasts=this._toasts.filter(i=>i.id!==e)},200)}_iconForType(e){return e==="error"?d`<svg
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
    `}};xs.styles=_`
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
  `;let me=xs;ds([v({attribute:!1})],me.prototype,"t");ds([v({type:Number})],me.prototype,"duration");ds([x()],me.prototype,"_toasts");ai("sfx-toast",me);var aa=Object.defineProperty,la=Object.getOwnPropertyDescriptor,cs=(s,e,t,o)=>{for(var i=o>1?void 0:o?la(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&aa(e,t,i),i};let He=class extends ${constructor(){super(...arguments),this.open=!1,this.align="start",this._handleOutsideClick=s=>{this.open&&!s.composedPath().includes(this)&&(this.open=!1)},this._handleKeyDown=s=>{s.key==="Escape"&&this.open&&(this.open=!1)}}render(){return d`
      <slot name="trigger" @click=${()=>this.open=!this.open}></slot>
      <div class="content ${this.align==="end"?"end":""} ${this.open?"open":""}">
        <slot></slot>
      </div>
    `}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._handleOutsideClick),document.addEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._handleOutsideClick),document.removeEventListener("keydown",this._handleKeyDown)}};He.styles=[_`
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
    `];cs([x()],He.prototype,"open",2);cs([v()],He.prototype,"align",2);He=cs([A("sfx-popover")],He);var da=Object.defineProperty,ca=Object.getOwnPropertyDescriptor,wt=(s,e,t,o)=>{for(var i=o>1?void 0:o?ca(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&da(e,t,i),i};let ve=class extends ${constructor(){super(...arguments),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this._hasLabel=!1,this._handleHostClick=()=>{this.dispatchEvent(new CustomEvent("sfx-toggle",{detail:{checked:!this.checked},bubbles:!0,composed:!0}))}}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this._handleHostClick)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this._handleHostClick)}_onSlotChange(s){const e=s.target;this._hasLabel=e.assignedNodes({flatten:!0}).length>0,this.requestUpdate()}render(){return d`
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
    `}};ve.styles=[_`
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
    `];wt([v({type:Boolean,reflect:!0})],ve.prototype,"checked",2);wt([v({type:Boolean,reflect:!0})],ve.prototype,"indeterminate",2);wt([v({type:Boolean,reflect:!0})],ve.prototype,"disabled",2);ve=wt([A("sfx-checkbox")],ve);const Ve=_`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`,ha=_`
  button:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid var(--sfx-ring, oklch(0.578 0.198 268.129 / 0.7));
    outline-offset: 2px;
  }
`;var ua=Object.defineProperty,pa=Object.getOwnPropertyDescriptor,ce=(s,e,t,o)=>{for(var i=o>1?void 0:o?pa(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&ua(e,t,i),i};let H=class extends ${constructor(){super(...arguments),this.value="",this.options=[],this.disabled=!1,this.clearable=!1,this.direction="vertical",this._onKeydown=s=>{const e=this.options.filter(i=>!this.disabled&&!i.disabled);if(e.length===0)return;const t=e.findIndex(i=>i.value===this.value);let o=null;switch(s.key){case"ArrowDown":case"ArrowRight":s.preventDefault(),o=t<0?0:(t+1)%e.length;break;case"ArrowUp":case"ArrowLeft":s.preventDefault(),o=t<0?e.length-1:(t-1+e.length)%e.length;break;case" ":case"Enter":s.preventDefault(),t>=0?this._select(e[t]):e.length>0&&this._select(e[0]);return;default:return}o!==null&&this._select(e[o])}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","radiogroup"),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0"),this.addEventListener("keydown",this._onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._onKeydown)}render(){return d`
      ${this.options.map(s=>d`
          <div
            class="option"
            role="radio"
            aria-checked=${s.value===this.value}
            aria-disabled=${this.disabled||s.disabled?"true":h}
            @click=${()=>this._select(s)}
          >
            <div class="radio"><div class="dot"></div></div>
            ${s.icon?d`<sfx-icon name=${s.icon} .size=${16}></sfx-icon>`:h}
            <span class="label">${s.label}</span>
          </div>
        `)}
    `}_select(s){if(this.disabled||s.disabled)return;const e=this.clearable&&s.value===this.value?"":s.value;this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:e},bubbles:!0,composed:!0}))}};H.styles=[Ve,_`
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
    `];ce([v()],H.prototype,"value",2);ce([v({type:Array})],H.prototype,"options",2);ce([v({type:Boolean})],H.prototype,"disabled",2);ce([v({type:Boolean})],H.prototype,"clearable",2);ce([v({reflect:!0})],H.prototype,"direction",2);ce([v({reflect:!0})],H.prototype,"columns",2);H=ce([A("sfx-radio-group")],H);var fa=Object.defineProperty,ga=Object.getOwnPropertyDescriptor,P=(s,e,t,o)=>{for(var i=o>1?void 0:o?ga(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&fa(e,t,i),i};let E=class extends ${constructor(){super(...arguments),this.value="",this.label="",this.icon="",this.variant="default",this.clearable=!1,this.options=[],this._open=!1,this._focusedIndex=-1,this._menuPosition="below",this._menuAlign="align-left",this._menuTop=0,this._menuBottom=0,this._menuLeft=0,this._menuRight=0,this._menuWidth=0,this._handleOutsideClick=s=>{s.composedPath().includes(this)||(this._open=!1,document.removeEventListener("click",this._handleOutsideClick))}}close(){this._open=!1}render(){const s=this.options.find(o=>o.value===this.value),e=this.icon||(s==null?void 0:s.icon),t="sfx-dropdown-menu";return d`
      <button
        class="trigger"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded=${this._open}
        aria-controls=${t}
        @click=${this._toggle}
        @keydown=${this._handleTriggerKeydown}
      >
        ${e?d`<sfx-icon name=${e} .size=${16}></sfx-icon>`:h}
        ${this.label?d`<span class="label">${this.label}${s?": ":""}</span>`:h}${s?s.label:""}
        ${this.clearable&&s?d`<span class="clear-trigger" @click=${this._clear}
              ><sfx-icon name="close" .size=${12}></sfx-icon
            ></span>`:d`<sfx-icon name="chevron-down" .size=${14}></sfx-icon>`}
      </button>
      ${this._open?d`
            <div
              id=${t}
              class="menu ${this._menuPosition} ${this._menuAlign}"
              ${xt({[this._menuPosition==="below"?"top":"bottom"]:`${this._menuPosition==="below"?this._menuTop:this._menuBottom}px`,[this._menuAlign==="align-left"?"left":"right"]:`${this._menuAlign==="align-left"?this._menuLeft:this._menuRight}px`,...this._menuWidth?{"min-width":`${this._menuWidth}px`}:{}})}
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
    `}_toggle(){this._open=!this._open,this._open?(this._focusedIndex=this.options.findIndex(s=>s.value===this.value),this._updateMenuPosition(),this.dispatchEvent(new CustomEvent("dropdown-open",{bubbles:!0,composed:!0})),document.addEventListener("click",this._handleOutsideClick),this.updateComplete.then(()=>this._focusCurrentOption())):document.removeEventListener("click",this._handleOutsideClick)}_clear(s){s.stopPropagation(),this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:""},bubbles:!0,composed:!0}))}_select(s){this._open=!1,document.removeEventListener("click",this._handleOutsideClick),this.dispatchEvent(new CustomEvent("sfx-change",{detail:{value:s},bubbles:!0,composed:!0}))}_updateMenuPosition(){const s=this.getBoundingClientRect();this._menuWidth=s.width;const e=window.innerHeight-s.bottom,t=s.top,o=Math.min(this.options.length*36+8,300);this._menuPosition=e<o&&t>e?"above":"below",this._menuPosition==="below"?this._menuTop=s.bottom+4:this._menuBottom=window.innerHeight-s.top+4;const i=window.innerWidth-s.left;this._menuAlign=i<200?"align-right":"align-left",this._menuAlign==="align-left"?this._menuLeft=s.left:this._menuRight=window.innerWidth-s.right}_handleTriggerKeydown(s){s.key==="ArrowDown"||s.key==="ArrowUp"||s.key==="Enter"||s.key===" "?(s.preventDefault(),this._open||(this._open=!0,this._focusedIndex=s.key==="ArrowUp"?this.options.length-1:Math.max(0,this.options.findIndex(e=>e.value===this.value)),this._updateMenuPosition(),this.dispatchEvent(new CustomEvent("dropdown-open",{bubbles:!0,composed:!0})),document.addEventListener("click",this._handleOutsideClick),this.updateComplete.then(()=>this._focusCurrentOption()))):s.key==="Escape"&&this._open&&(s.preventDefault(),s.stopPropagation(),this._open=!1,document.removeEventListener("click",this._handleOutsideClick))}_handleMenuKeydown(s){var e,t,o,i;switch(s.key){case"ArrowDown":s.preventDefault(),this._focusedIndex=(this._focusedIndex+1)%this.options.length,this._focusCurrentOption();break;case"ArrowUp":s.preventDefault(),this._focusedIndex=(this._focusedIndex-1+this.options.length)%this.options.length,this._focusCurrentOption();break;case"Enter":case" ":s.preventDefault(),this._focusedIndex>=0&&this._focusedIndex<this.options.length&&(this._select(this.options[this._focusedIndex].value),(t=(e=this.shadowRoot)==null?void 0:e.querySelector(".trigger"))==null||t.focus());break;case"Escape":s.preventDefault(),s.stopPropagation(),this._open=!1,document.removeEventListener("click",this._handleOutsideClick),(i=(o=this.shadowRoot)==null?void 0:o.querySelector(".trigger"))==null||i.focus();break;case"Tab":this._open=!1,document.removeEventListener("click",this._handleOutsideClick);break;case"Home":s.preventDefault(),this._focusedIndex=0,this._focusCurrentOption();break;case"End":s.preventDefault(),this._focusedIndex=this.options.length-1,this._focusCurrentOption();break}}_focusCurrentOption(){var e;const s=(e=this.shadowRoot)==null?void 0:e.querySelectorAll(".option");s&&this._focusedIndex>=0&&this._focusedIndex<s.length&&s[this._focusedIndex].focus()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._handleOutsideClick)}};E.styles=[Ve,_`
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
    `];P([v()],E.prototype,"value",2);P([v()],E.prototype,"label",2);P([v()],E.prototype,"icon",2);P([v({reflect:!0})],E.prototype,"variant",2);P([v({type:Boolean})],E.prototype,"clearable",2);P([v({type:Array})],E.prototype,"options",2);P([x()],E.prototype,"_open",2);P([x()],E.prototype,"_focusedIndex",2);P([x()],E.prototype,"_menuPosition",2);P([x()],E.prototype,"_menuAlign",2);P([x()],E.prototype,"_menuTop",2);P([x()],E.prototype,"_menuBottom",2);P([x()],E.prototype,"_menuLeft",2);P([x()],E.prototype,"_menuRight",2);P([x()],E.prototype,"_menuWidth",2);E=P([A("sfx-dropdown")],E);var ma=Object.defineProperty,va=Object.getOwnPropertyDescriptor,yt=(s,e,t,o)=>{for(var i=o>1?void 0:o?va(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&ma(e,t,i),i};let be=class extends ${constructor(){super(...arguments),this.names=[],this.cut=!1}connectedCallback(){super.connectedCallback(),!(typeof ResizeObserver>"u")&&(this.observer=new ResizeObserver(()=>this.fit()),this.observer.observe(this))}disconnectedCallback(){var s;super.disconnectedCallback(),(s=this.observer)==null||s.disconnect()}updated(s){s.has("names")&&this.fit()}fit(){const{line:s}=this;if(!s)return;const[e,...t]=Array.from(s.children),o=()=>s.scrollWidth>s.clientWidth;e.hidden=!0;for(const i of t)i.hidden=!1;this.cut=o();for(const i of t.slice(0,-1)){if(!o())break;e.hidden=!1,i.hidden=!0}}render(){const s=this.names.join(" / "),e=this.names.length-1;return d`<sfx-tooltip text=${this.cut?s:""} floating multiline
      ><span class="full">${s}</span
      ><span class="line" aria-hidden="true"
        ><span hidden>… / </span>${this.names.map((t,o)=>d`<span>${t}${o<e?" / ":""}</span>`)}</span
      ></sfx-tooltip
    >`}};be.styles=_`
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
  `;yt([v({attribute:!1})],be.prototype,"names",2);yt([x()],be.prototype,"cut",2);yt([ft(".line")],be.prototype,"line",2);be=yt([A("sfx-path-text")],be);var ba=Object.defineProperty,xa=Object.getOwnPropertyDescriptor,We=(s,e,t,o)=>{for(var i=o>1?void 0:o?xa(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&ba(e,t,i),i};let le=class extends ${constructor(){super(...arguments),this.heading="File info",this.rows=[],this.collapsible=!1,this.open=!0}toggle(){this.collapsible&&(this.open=!this.open)}renderHead(){const s=d`<span>${this.heading}</span><span class="spacer"></span>`;return this.collapsible?d`<button
      class="head"
      type="button"
      aria-expanded=${this.open?"true":"false"}
      @click=${()=>this.toggle()}
    >
      ${s}
      <svg class="chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="m6 9 6 6 6-6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>`:d`<div class="head">${s}</div>`}render(){return d`
      ${this.renderHead()}
      ${this.open?d`<dl>
            ${this.rows.map(s=>d`<dt>${s.label}</dt>
                  <dd title=${s.title??h}>
                    <sfx-path-text .names=${[s.value].flat()}></sfx-path-text>
                  </dd>`)}
          </dl>`:h}
    `}};le.styles=_`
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
  `;We([v()],le.prototype,"heading",2);We([v({attribute:!1})],le.prototype,"rows",2);We([v({type:Boolean})],le.prototype,"collapsible",2);We([v({type:Boolean,reflect:!0})],le.prototype,"open",2);le=We([A("sfx-asset-info")],le);var wa=Object.defineProperty,ya=Object.getOwnPropertyDescriptor,hs=(s,e,t,o)=>{for(var i=o>1?void 0:o?ya(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&wa(e,t,i),i};let Be=class extends ${constructor(){super(...arguments),this.items=[],this.rootLabel="Root"}_navigate(s){this.dispatchEvent(new CustomEvent("breadcrumb-navigate",{detail:{uuid:s},bubbles:!0,composed:!0}))}render(){return this.items.length===0?d``:d`
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <button @click=${()=>this._navigate("")}>${this.rootLabel}</button>
        ${this.items.map((s,e)=>d`
            <sfx-icon name="chevron-right" .size=${14}></sfx-icon>
            ${e<this.items.length-1?d`<button @click=${()=>this._navigate(s.uuid)}>${s.name}</button>`:d`<span class="current">${s.name}</span>`}
          `)}
      </nav>
    `}};Be.styles=_`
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
  `;hs([v({type:Array})],Be.prototype,"items",2);hs([v()],Be.prototype,"rootLabel",2);Be=hs([A("sfx-breadcrumb")],Be);const ci=_`
  @media (hover: none) and (pointer: coarse) {
    input,
    textarea,
    select {
      font-size: 16px !important;
    }
  }
`;var $a=Object.defineProperty,ka=Object.getOwnPropertyDescriptor,T=(s,e,t,o)=>{for(var i=o>1?void 0:o?ka(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&$a(e,t,i),i};let y=class extends ${constructor(){super(...arguments),this.kind="confirm",this.heading="",this.message="",this.value="",this.placeholder="",this.confirmLabel="Confirm",this.cancelLabel="Cancel",this.danger=!1,this.loading=!1,this.confirmDisabled=!1,this.closable=!1,this.centered=!1,this.divided=!1,this.error=null,this._handleDocKeyDown=s=>{s.key==="Escape"&&y._stack[y._stack.length-1]===this&&(s.preventDefault(),this._cancel())}}connectedCallback(){super.connectedCallback(),y._stack.push(this),document.addEventListener("keydown",this._handleDocKeyDown),requestAnimationFrame(()=>{var s,e;(s=this._input)==null||s.focus(),(e=this._input)==null||e.select()})}disconnectedCallback(){document.removeEventListener("keydown",this._handleDocKeyDown),y._stack=y._stack.filter(s=>s!==this),super.disconnectedCallback()}get inputValue(){var s;return(((s=this._input)==null?void 0:s.value)??this.value).trim()}_onInput(s){this.dispatchEvent(new CustomEvent("sfx-dialog-input",{detail:{value:s.target.value},bubbles:!0,composed:!0}))}_confirm(){this.loading||this.confirmDisabled||this.dispatchEvent(new CustomEvent("sfx-dialog-confirm",{detail:{value:this.kind==="prompt"?this.inputValue:""},bubbles:!0,composed:!0}))}_cancel(){this.dispatchEvent(new CustomEvent("sfx-dialog-cancel",{bubbles:!0,composed:!0}))}_onBackdrop(s){s.target===s.currentTarget&&this._cancel()}_onInputKeyDown(s){s.key==="Enter"&&(s.preventDefault(),this._confirm())}render(){return d`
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
    `}};y.styles=[Ve,ci,_`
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
    `];y._stack=[];T([v()],y.prototype,"kind",2);T([v()],y.prototype,"heading",2);T([v()],y.prototype,"message",2);T([v()],y.prototype,"value",2);T([v()],y.prototype,"placeholder",2);T([v()],y.prototype,"confirmLabel",2);T([v()],y.prototype,"cancelLabel",2);T([v({type:Boolean})],y.prototype,"danger",2);T([v({type:Boolean})],y.prototype,"loading",2);T([v({type:Boolean})],y.prototype,"confirmDisabled",2);T([v({type:Boolean,reflect:!0})],y.prototype,"closable",2);T([v({type:Boolean,reflect:!0})],y.prototype,"centered",2);T([v({type:Boolean,reflect:!0})],y.prototype,"divided",2);T([v()],y.prototype,"error",2);T([ft("input")],y.prototype,"_input",2);y=T([A("sfx-dialog")],y);var _a=Object.defineProperty,Ca=Object.getOwnPropertyDescriptor,he=(s,e,t,o)=>{for(var i=o>1?void 0:o?Ca(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&_a(e,t,i),i};function Ce(s){const e=new Date(s);return e.setHours(0,0,0,0),e}function Xs(s,e){return s.getFullYear()===e.getFullYear()&&s.getMonth()===e.getMonth()&&s.getDate()===e.getDate()}let B=class extends ${constructor(){super(...arguments),this.value=null,this.minDate=null,this.maxDate=null,this.locale="",this._viewYear=0,this._viewMonth=0,this._viewInitialized=!1}willUpdate(){if(!this._viewInitialized){this._viewInitialized=!0;const s=this.value??new Date;this._viewYear=s.getFullYear(),this._viewMonth=s.getMonth()}}get _locale(){return this.locale||document.documentElement.lang||"en"}get _monthOptions(){const s=new Intl.DateTimeFormat(this._locale,{month:"long"});return Array.from({length:12},(e,t)=>({value:String(t),label:s.format(new Date(2e3,t,1))}))}get _yearOptions(){var t,o;const s=((t=this.minDate)==null?void 0:t.getFullYear())??this._viewYear-10,e=((o=this.maxDate)==null?void 0:o.getFullYear())??this._viewYear+10;return Array.from({length:e-s+1},(i,r)=>{const n=s+r;return{value:String(n),label:String(n)}})}get _weekdayLabels(){const s=new Intl.DateTimeFormat(this._locale,{weekday:"short"});return Array.from({length:7},(e,t)=>{const o=s.format(new Date(2e3,0,3+t)).slice(0,2);return o.charAt(0).toUpperCase()+o.slice(1)})}get _days(){const e=(new Date(this._viewYear,this._viewMonth,1).getDay()+6)%7,t=new Date(this._viewYear,this._viewMonth,1-e);return Array.from({length:42},(o,i)=>{const r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i);return{date:r,outside:r.getMonth()!==this._viewMonth}})}_isDisabled(s){return!!(this.minDate&&Ce(s)<Ce(this.minDate)||this.maxDate&&Ce(s)>Ce(this.maxDate))}_prevMonth(){this._viewMonth===0?(this._viewMonth=11,this._viewYear-=1):this._viewMonth-=1}_nextMonth(){this._viewMonth===11?(this._viewMonth=0,this._viewYear+=1):this._viewMonth+=1}_selectDay(s){this._isDisabled(s)||this.dispatchEvent(new CustomEvent("sfx-select",{detail:{date:s},bubbles:!0,composed:!0}))}render(){const s=Ce(new Date);return d`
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
        ${this._days.map(({date:e,outside:t})=>{const o=this._isDisabled(e),i=Xs(e,s),r=this.value?Xs(e,this.value):!1,n=["day",t&&"outside",i&&"today",r&&"selected"].filter(Boolean).join(" ");return d`
            <button class=${n} ?disabled=${o} @click=${()=>this._selectDay(e)}>
              ${e.getDate()}
            </button>
          `})}
      </div>
    `}};B.styles=[Ve,ha,_`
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
    `];he([v({attribute:!1})],B.prototype,"value",2);he([v({attribute:!1})],B.prototype,"minDate",2);he([v({attribute:!1})],B.prototype,"maxDate",2);he([v()],B.prototype,"locale",2);he([x()],B.prototype,"_viewYear",2);he([x()],B.prototype,"_viewMonth",2);B=he([A("sfx-calendar")],B);var Sa=Object.defineProperty,Ea=Object.getOwnPropertyDescriptor,z=(s,e,t,o)=>{for(var i=o>1?void 0:o?Ea(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&Sa(e,t,i),i};function Se(s){if(!s)return null;const[e,t,o]=s.split("-").map(Number);return!e||!t||!o?null:new Date(e,t-1,o)}function Zs(s){const e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),o=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${o}`}function Aa(s){return new Intl.DateTimeFormat(s,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(2e3,0,1)).map(e=>e.type).filter(e=>e==="month"||e==="day"||e==="year")}function Qs(s){return new Intl.DateTimeFormat(s,{year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(2e3,0,1)).map(e=>{switch(e.type){case"month":return"MM";case"day":return"DD";case"year":return"YYYY";default:return e.value}}).join("")}function Ma(s,e){const t=s.split(/[^0-9]+/).filter(Boolean);if(t.length!==3)return null;const o=Aa(e),i={};for(const[c,u]of o.entries()){const p=t[c];if(u==="year"?p.length!==4:p.length>2)return null;i[u]=Number(p)}const{month:r,day:n,year:l}=i;if(!r||!n||!l||r<1||r>12||n<1||n>31)return null;const a=new Date(l,r-1,n);return a.getFullYear()!==l||a.getMonth()!==r-1||a.getDate()!==n?null:a}let M=class extends ${constructor(){super(...arguments),this.value="",this.min="",this.max="",this.placeholder="",this.disabled=!1,this.locale="",this._draft="",this._error="",this._open=!1,this._popoverTop=0,this._popoverBottom=0,this._popoverLeft=0,this._popoverPosition="below",this._openCalendar=()=>{this.disabled||this._open||(this._open=!0,this._updatePopoverPosition(),document.addEventListener("click",this._handleOutsideClick),document.addEventListener("keydown",this._handleKeyDown))},this._toggleCalendar=()=>{this.disabled||(this._open?(this._open=!1,this._cleanupListeners()):this._openCalendar())},this._handleOutsideClick=s=>{this._open&&!s.composedPath().includes(this)&&(this._open=!1,this._cleanupListeners())},this._handleKeyDown=s=>{s.key==="Escape"&&this._open&&(s.preventDefault(),s.stopPropagation(),this._open=!1,this._cleanupListeners())}}get _effectiveLocale(){return this.locale||document.documentElement.lang||"en"}get _selectedDate(){return Se(this.value)}get _displayText(){const s=this._selectedDate;return s?new Intl.DateTimeFormat(this._effectiveLocale).format(s):""}willUpdate(s){var e,t;s.has("value")&&((t=(e=this.shadowRoot)==null?void 0:e.activeElement)==null?void 0:t.tagName)!=="INPUT"&&(this._draft=this._displayText,this._error="")}render(){const s=this._selectedDate;return d`
      <div
        class="field ${this._open?"open":""} ${this.disabled?"disabled":""} ${this._error?"error":""}"
      >
        <input
          type="text"
          .value=${this._draft}
          placeholder=${this.placeholder||Qs(this._effectiveLocale)}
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
              ${xt({[this._popoverPosition==="below"?"top":"bottom"]:`${this._popoverPosition==="below"?this._popoverTop:this._popoverBottom}px`,left:`${this._popoverLeft}px`})}
            >
              <sfx-calendar
                .value=${s}
                .minDate=${Se(this.min)}
                .maxDate=${Se(this.max)}
                .locale=${this.locale}
                @sfx-select=${this._handleSelect}
              ></sfx-calendar>
            </div>
          `:h}
    `}_handleInput(s){this._draft=s.target.value,this._validateAndCommit(this._draft)}_validateAndCommit(s){if(!s){this._error="",this._commit("");return}const e=Ma(s,this._effectiveLocale),t=Se(this.min),o=Se(this.max),i=!!e&&(!!t&&e<t||!!o&&e>o);if(!e||i){this._error=`Invalid date. Use ${Qs(this._effectiveLocale)}`;return}this._error="",this._commit(Zs(e))}_commit(s){s!==this.value&&(this.value=s,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}_handleSelect(s){this._open=!1,this._cleanupListeners(),this._error="",this._commit(Zs(s.detail.date))}_updatePopoverPosition(){const s=this.getBoundingClientRect(),e=340,t=window.innerHeight-s.bottom,o=s.top;this._popoverPosition=t<e&&o>t?"above":"below",this._popoverPosition==="below"?this._popoverTop=s.bottom+4:this._popoverBottom=window.innerHeight-s.top+4,this._popoverLeft=Math.min(s.left,window.innerWidth-284)}_cleanupListeners(){document.removeEventListener("click",this._handleOutsideClick),document.removeEventListener("keydown",this._handleKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this._cleanupListeners()}};M.styles=[Ve,ci,_`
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
    `];z([v()],M.prototype,"value",2);z([v()],M.prototype,"min",2);z([v()],M.prototype,"max",2);z([v()],M.prototype,"placeholder",2);z([v({type:Boolean})],M.prototype,"disabled",2);z([v()],M.prototype,"locale",2);z([x()],M.prototype,"_draft",2);z([x()],M.prototype,"_error",2);z([x()],M.prototype,"_open",2);z([x()],M.prototype,"_popoverTop",2);z([x()],M.prototype,"_popoverBottom",2);z([x()],M.prototype,"_popoverLeft",2);z([x()],M.prototype,"_popoverPosition",2);M=z([A("sfx-date-input")],M);class Pa{constructor(e,t){this.host=e,this.store=t,this.connected=!1,e.addController(this)}setStore(e){this.store=e,this.connected&&this.bind(),this.host.requestUpdate()}get state(){return this.store.getState()}bind(){var e;(e=this.unsubscribe)==null||e.call(this),this.unsubscribe=this.store.subscribe(()=>this.host.requestUpdate())}hostConnected(){this.connected=!0,this.bind()}hostDisconnected(){var e;this.connected=!1,(e=this.unsubscribe)==null||e.call(this),this.unsubscribe=void 0}}const Ta=720,za=780,Da=700,La=560,Oa=5;function Js(s,e){if(!s)return{narrow:!1,compact:!1,shortPath:!1,tight:!1};const t=s<Ta,o=t?s:s-e-Oa;return{narrow:t,compact:o<za,shortPath:o<Da,tight:o<La}}class Fa{constructor(e,t){this.host=e,this.sidebarWidth=t,this.current=Js(0,0),this.observer=null,this.content=null,e.addController(this)}hostConnected(){this.measure(),!(typeof ResizeObserver>"u")&&(this.observer=new ResizeObserver(()=>this.measure()),this.observer.observe(this.host))}hostUpdated(){var t;const e=((t=this.host.shadowRoot)==null?void 0:t.querySelector(".content"))??null;e!==this.content&&(this.content=e,this.measureScrollbar())}hostDisconnected(){var e;(e=this.observer)==null||e.disconnect(),this.observer=null}measureScrollbar(){var t;if(!((t=this.content)!=null&&t.offsetWidth))return;const e=this.content.offsetWidth-this.content.clientWidth;this.host.style.setProperty("--sfx-ld-scrollbar",`${e}px`)}measure(){const{clientHeight:e,clientWidth:t}=this.host;e&&this.host.style.setProperty("--sfx-ld-height",`${e}px`),t&&this.host.style.setProperty("--sfx-ld-width",`${t}px`),this.measureScrollbar();const o=Js(t,this.sidebarWidth());Object.keys(o).every(r=>o[r]===this.current[r])||(this.current=o,this.host.requestUpdate())}}const eo=16;class to{constructor(e,t){this.host=e,this.options=t,this.active=!1,this.drag=null,this.start=o=>{if(o.button)return;o.preventDefault();const i=o.currentTarget,r=o.clientX,n=Math.min(this.width,this.max),l=this.width,a=this.options.handle==="right"?1:-1,c=p=>this.set(n+(p.clientX-r)*a),u=()=>{this.drag=null;const p=this.width!==l;i.removeEventListener("pointermove",c),i.removeEventListener("lostpointercapture",u),this.setActive(!1),p&&this.save()};i.setPointerCapture(o.pointerId),i.addEventListener("pointermove",c),i.addEventListener("lostpointercapture",u),this.drag={handle:i,end:u},this.setActive(!0)},this.onKeydown=o=>{if(o.key!=="ArrowLeft"&&o.key!=="ArrowRight")return;o.preventDefault(),o.stopPropagation();const i=o.key==="ArrowRight"==(this.options.handle==="right");this.set(Math.min(this.width,this.max)+(i?eo:-eo)),this.save()},this.toggle=()=>{this.set(this.width<this.max?this.max:this.options.initial),this.save()},this.width=t.initial,e.addController(this)}get min(){return this.options.min}get max(){const{max:e,min:t}=this.options;return Math.max(t,Math.round(typeof e=="function"?e():e))}hostConnected(){let e=0;const{storageKey:t}=this.options;try{t&&(e=Number(localStorage.getItem(t)))}catch{}this.set(e||this.width)}hostUpdated(){this.drag&&!this.drag.handle.isConnected&&this.drag.end()}hostDisconnected(){var e;(e=this.drag)==null||e.end()}reset(){this.set(this.options.initial)}set(e){var t,o;this.width=Math.min(this.max,Math.max(this.options.min,Math.round(e))),this.host.style.setProperty(this.options.cssVar,`${this.width}px`),(o=(t=this.options).onChange)==null||o.call(t),this.host.requestUpdate()}setActive(e){this.active=e,this.host.classList.toggle("resizing",e),this.host.requestUpdate()}save(){const{storageKey:e}=this.options;if(e)try{localStorage.setItem(e,String(this.width))}catch{}}}function hi(s,e,t){s.style.left=`${Math.round(e)}px`,s.style.top=`${Math.round(t)}px`;const o=s.getBoundingClientRect();Math.abs(o.top-t)<=1&&Math.abs(o.left-e)<=1||(s.style.left=`${Math.round(2*e-o.left)}px`,s.style.top=`${Math.round(2*t-o.top)}px`)}const Ra=700;class Ia{constructor(e){this.host=e,this.anchor=null,this.onOver=t=>{if(t.pointerType==="touch")return;const o=t.target.closest("[data-tip], [data-tip-cut]");o!==this.anchor&&(this.hide(),o&&this.open(o))},this.onFocus=t=>{const o=t.target;o.dataset.tip&&o.matches(":focus-visible")&&this.open(o,0)},this.hide=()=>{var t;clearTimeout(this.timer),this.anchor=null,(t=this.tip)==null||t.hide()},e.addController(this)}hostConnected(){const e=this.host.shadowRoot??this.host;e.addEventListener("pointerover",this.onOver),e.addEventListener("focusin",this.onFocus);for(const t of["focusout","pointerdown","keydown"])e.addEventListener(t,this.hide,!0);this.host.addEventListener("pointerleave",this.hide)}hostDisconnected(){const e=this.host.shadowRoot??this.host;e.removeEventListener("pointerover",this.onOver),e.removeEventListener("focusin",this.onFocus);for(const t of["focusout","pointerdown","keydown"])e.removeEventListener(t,this.hide,!0);this.host.removeEventListener("pointerleave",this.hide),this.hide()}hostUpdated(){this.anchor&&!this.anchor.isConnected&&this.hide()}open(e,t=Ra){var i;!e.dataset.tip&&e.scrollWidth<=e.clientWidth||e.matches("details[open] > summary")||(i=e.closest("sfx-popover"))!=null&&i.open||(this.anchor=e,this.timer=setTimeout(()=>{var r;return this.show(e,e.dataset.tip||((r=e.textContent)==null?void 0:r.trim())||"")},t))}show(e,t){const o=this.tip;if(!o||!e.isConnected)return this.hide();const i=e.getBoundingClientRect();o.style.cssText=`width:${i.width}px;height:${i.height}px`,hi(o,i.left,i.top),o.text=t,o.placement=e.closest(".toolbar")?"bottom":"top",o.updateComplete.then(()=>{this.anchor===e&&o.show()})}get tip(){var e;return((e=this.host.shadowRoot)==null?void 0:e.querySelector("sfx-tooltip.tip"))??null}}const so=.25,U=1,oo=5,Dt=2,Ua=3;class Na{constructor(e){this.host=e,this.zoom=U,this.loading=!1,this.fullscreen=!1,this.hiRes=!1,this.x=0,this.y=0,this.uuid=null,this.drag=null,this.dragged=!1,this.loaded=()=>{this.loading=!1,this.host.requestUpdate()},this.onPointerDown=t=>{this.dragged=!1,!(this.zoom===U||t.button!==0)&&(t.currentTarget.setPointerCapture(t.pointerId),this.drag={id:t.pointerId,x:t.clientX-this.x,y:t.clientY-this.y,fromX:t.clientX,fromY:t.clientY})},this.onPointerMove=t=>{var r;if(((r=this.drag)==null?void 0:r.id)!==t.pointerId)return;const{fromX:o,fromY:i}=this.drag;Math.hypot(t.clientX-o,t.clientY-i)>Ua&&(this.dragged=!0),this.x=t.clientX-this.drag.x,this.y=t.clientY-this.drag.y,this.applyTransform()},this.onPointerEnd=t=>{var o;((o=this.drag)==null?void 0:o.id)===t.pointerId&&(this.drag=null)},this.onImageClick=t=>{if(!this.fullscreen||this.dragged)return;if(this.zoom>U){this.setZoom(U);return}const o=t.currentTarget.getBoundingClientRect();this.setZoom(Dt),this.x=(o.left+o.width/2-t.clientX)*(Dt-1),this.y=(o.top+o.height/2-t.clientY)*(Dt-1)},this.onFullscreenChange=()=>{var o;const t=this.stage;this.fullscreen=!!t&&((o=this.host.shadowRoot)==null?void 0:o.fullscreenElement)===t,this.fullscreen&&(this.hiRes=!0),t==null||t.focus({preventScroll:!0}),this.host.requestUpdate()},e.addController(this)}hostConnected(){document.addEventListener("fullscreenchange",this.onFullscreenChange)}hostDisconnected(){document.removeEventListener("fullscreenchange",this.onFullscreenChange)}hostUpdated(){this.applyTransform()}get canZoomIn(){return this.zoom<oo}get canZoomOut(){return this.zoom>U}get canFullscreen(){return!!document.fullscreenEnabled}show(e){((e==null?void 0:e.uuid)??null)!==this.uuid&&(this.uuid=(e==null?void 0:e.uuid)??null,this.zoom=U,this.x=this.y=0,this.drag=null,this.hiRes=this.fullscreen,this.loading=!!(e!=null&&e.cdnUrl)&&(e.type==="image"||e.type==="video"))}zoomIn(){this.setZoom(this.zoom+so)}zoomOut(){this.setZoom(this.zoom-so)}setZoom(e){const t=Math.min(oo,Math.max(U,e));this.x*=t/this.zoom,this.y*=t/this.zoom,this.zoom=t,t>U&&(this.hiRes=!0),this.host.requestUpdate()}get stage(){var e;return((e=this.host.shadowRoot)==null?void 0:e.querySelector(".lb-stage"))??null}applyTransform(){const e=this.stage,t=e==null?void 0:e.querySelector("img.hero");if(!e||!t)return;const o=Math.max(0,(t.offsetWidth*this.zoom-e.clientWidth)/2),i=Math.max(0,(t.offsetHeight*this.zoom-e.clientHeight)/2);this.x=Math.min(o,Math.max(-o,this.x)),this.y=Math.min(i,Math.max(-i,this.y)),t.style.transform=this.zoom===U?"":`translate(${this.x}px, ${this.y}px) scale(${this.zoom})`}enterFullscreen(){var e,t;(t=(e=this.stage)==null?void 0:e.requestFullscreen)==null||t.call(e).catch(()=>{})}exitFullscreen(){var e;(e=document.exitFullscreen)==null||e.call(document).catch(()=>{})}}const io=5,ue=40,ro=15;class us{constructor(e,t){this.host=e,this.options=t,this.isActive=!1,this.rect={x:0,y:0,width:0,height:0},this.startX=0,this.startY=0,this.startClientX=0,this.startClientY=0,this.preMarquee=new Set,this.dragging=!1,this.scrollRAF=null,this.lastMouseEvent=null,this.cardRects=[],this.appliedSelection=null,this.handleMouseDown=o=>this.onMouseDown(o),this.handleMouseMove=o=>this.onMouseMove(o),this.handleMouseUp=()=>this.onMouseUp(),this.preventSelect=o=>o.preventDefault(),e.addController(this)}hostConnected(){}hostDisconnected(){this.detach()}attach(e){this.container!==e&&(this.detach(),this.container=e,e.addEventListener("mousedown",this.handleMouseDown))}detach(){var e,t;(e=this.container)==null||e.removeEventListener("mousedown",this.handleMouseDown),document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("selectstart",this.preventSelect),this.stopAutoScroll(),(t=this.container)==null||t.classList.remove("marqueeing"),this.container=void 0,this.lastMouseEvent=null,this.cardRects=[],this.appliedSelection=null}isInteractiveTarget(e){return this.options.isInteractiveTarget?this.options.isInteractiveTarget(e):e.composedPath().some(t=>t instanceof HTMLElement?t instanceof HTMLButtonElement||t instanceof HTMLInputElement||t instanceof HTMLAnchorElement?!0:t.hasAttribute("data-uuid")||t.tagName==="TR"||t.tagName==="TABLE":!1)}onMouseDown(e){if(e.button!==0||!this.container||this.isInteractiveTarget(e))return;const t=this.container.getBoundingClientRect();this.startX=e.clientX-t.left+this.container.scrollLeft,this.startY=e.clientY-t.top+this.container.scrollTop,this.startClientX=e.clientX,this.startClientY=e.clientY,this.preMarquee=new Set(this.options.getSelection(e)),this.dragging=!1,this.isActive=!1,document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("mouseup",this.handleMouseUp)}onMouseMove(e){var t;if(this.container){if(!this.dragging){const o=Math.abs(e.clientX-this.startClientX),i=Math.abs(e.clientY-this.startClientY);if(o<io&&i<io)return;this.dragging=!0,this.isActive=!0,this.container.classList.add("marqueeing"),document.addEventListener("selectstart",this.preventSelect),(t=window.getSelection())==null||t.removeAllRanges(),this.cacheCards()}this.lastMouseEvent=e,this.updateRect(e),this.maybeAutoScroll(e)}}updateRect(e){if(!this.container)return;const t=this.container.getBoundingClientRect(),o=e.clientX-t.left+this.container.scrollLeft,i=e.clientY-t.top+this.container.scrollTop;let r=Math.min(this.startX,o),n=Math.min(this.startY,i),l=Math.abs(o-this.startX),a=Math.abs(i-this.startY);r<0&&(l+=r,r=0),n<0&&(a+=n,n=0),r+l>this.container.scrollWidth&&(l=this.container.scrollWidth-r),n+a>this.container.scrollHeight&&(a=this.container.scrollHeight-n),this.rect={x:r,y:n,width:l,height:a},this.applyBoxStyle(),this.selectIntersecting()}maybeAutoScroll(e){if(!this.container||this.container.scrollHeight<=this.container.clientHeight){this.stopAutoScroll();return}const t=this.container.getBoundingClientRect(),o=e.clientY-t.top<ue||t.bottom-e.clientY<ue;o&&this.scrollRAF==null?this.scrollRAF=requestAnimationFrame(()=>this.autoScrollTick()):o||this.stopAutoScroll()}autoScrollTick(){if(this.scrollRAF=null,!this.container||!this.dragging||!this.lastMouseEvent||this.container.scrollHeight<=this.container.clientHeight)return;const e=this.container.getBoundingClientRect(),t=this.lastMouseEvent,o=t.clientY-e.top,i=e.bottom-t.clientY;let r=0;o<ue?r=-ro*(1-o/ue):i<ue&&(r=ro*(1-i/ue)),r!==0&&(this.container.scrollTop+=r,this.updateRect(t),this.scrollRAF=requestAnimationFrame(()=>this.autoScrollTick()))}stopAutoScroll(){this.scrollRAF!=null&&(cancelAnimationFrame(this.scrollRAF),this.scrollRAF=null)}onMouseUp(){var e;document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("mouseup",this.handleMouseUp),document.removeEventListener("selectstart",this.preventSelect),this.stopAutoScroll(),this.lastMouseEvent=null,this.dragging&&(this.dragging=!1,this.isActive=!1,this.rect={x:0,y:0,width:0,height:0},this.cardRects=[],this.appliedSelection=null,(e=this.container)==null||e.classList.remove("marqueeing"),this.host.requestUpdate())}cacheCards(){if(!this.container)return;const e=this.container.getBoundingClientRect(),t=this.container.scrollLeft,o=this.container.scrollTop;this.cardRects=[];for(const{uuid:i,el:r}of this.options.queryCards(this.container)){if(!i)continue;const n=r.getBoundingClientRect();this.cardRects.push({uuid:i,x:n.left-e.left+t,y:n.top-e.top+o,w:n.width,h:n.height})}}applyBoxStyle(){var t;const e=(t=this.container)==null?void 0:t.querySelector(".marquee-box");if(!e){this.host.requestUpdate();return}e.style.left=`${this.rect.x}px`,e.style.top=`${this.rect.y}px`,e.style.width=`${this.rect.width}px`,e.style.height=`${this.rect.height}px`}static sameSet(e,t){if(!t||e.size!==t.size)return!1;for(const o of e)if(!t.has(o))return!1;return!0}selectIntersecting(){const e=new Set(this.preMarquee),{x:t,y:o,width:i,height:r}=this.rect;for(const n of this.cardRects)t<n.x+n.w&&t+i>n.x&&o<n.y+n.h&&o+r>n.y&&e.add(n.uuid);us.sameSet(e,this.appliedSelection)||(this.appliedSelection=e,this.options.setSelection(e))}}class Ha{constructor(e,t){this.onLoadMore=t,e.addController(this)}hostConnected(){}hostDisconnected(){this.disconnect()}observe(e,t,o="200px"){this.disconnect(),this.sentinel=e,this.observer=new IntersectionObserver(i=>{var r;(r=i[0])!=null&&r.isIntersecting&&this.onLoadMore()},{root:t??null,rootMargin:o}),this.observer.observe(e)}disconnect(){this.observer&&this.sentinel&&(this.observer.unobserve(this.sentinel),this.observer.disconnect()),this.observer=void 0,this.sentinel=void 0}}const Ba=_`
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
  .card .meta .name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .card .meta .sub {
    color: var(--sfx-ld-muted);
    font-size: 12px;
    margin-top: 2px;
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
`,ja={upload:!0,createFolder:!0,rename:!0,delete:!0,move:!0,folderActions:!1,favourites:!0};/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:qa}=Zi,no=s=>s,Va=s=>s.strings===void 0,ao=()=>document.createComment(""),Ee=(s,e,t)=>{var r;const o=s._$AA.parentNode,i=e===void 0?s._$AB:e._$AA;if(t===void 0){const n=o.insertBefore(ao(),i),l=o.insertBefore(ao(),i);t=new qa(n,l,s,s.options)}else{const n=t._$AB.nextSibling,l=t._$AM,a=l!==s;if(a){let c;(r=t._$AQ)==null||r.call(t,s),t._$AM=s,t._$AP!==void 0&&(c=s._$AU)!==l._$AU&&t._$AP(c)}if(n!==i||a){let c=t._$AA;for(;c!==n;){const u=no(c).nextSibling;no(o).insertBefore(c,i),c=u}}}return t},oe=(s,e,t=s)=>(s._$AI(e,t),s),Wa={},ui=(s,e=Wa)=>s._$AH=e,Ka=s=>s._$AH,Lt=s=>{s._$AR(),s._$AA.remove()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const lo=(s,e,t)=>{const o=new Map;for(let i=e;i<=t;i++)o.set(s[i],i);return o},j=vt(class extends bt{constructor(s){if(super(s),s.type!==as.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,e,t){let o;t===void 0?t=e:e!==void 0&&(o=e);const i=[],r=[];let n=0;for(const l of s)i[n]=o?o(l,n):n,r[n]=t(l,n),n++;return{values:r,keys:i}}render(s,e,t){return this.dt(s,e,t).values}update(s,[e,t,o]){const i=Ka(s),{values:r,keys:n}=this.dt(e,t,o);if(!Array.isArray(i))return this.ut=n,r;const l=this.ut??(this.ut=[]),a=[];let c,u,p=0,f=i.length-1,m=0,b=r.length-1;for(;p<=f&&m<=b;)if(i[p]===null)p++;else if(i[f]===null)f--;else if(l[p]===n[m])a[m]=oe(i[p],r[m]),p++,m++;else if(l[f]===n[b])a[b]=oe(i[f],r[b]),f--,b--;else if(l[p]===n[b])a[b]=oe(i[p],r[b]),Ee(s,a[b+1],i[p]),p++,b--;else if(l[f]===n[m])a[m]=oe(i[f],r[m]),Ee(s,i[p],i[f]),f--,m++;else if(c===void 0&&(c=lo(n,m,b),u=lo(l,p,f)),c.has(l[p]))if(c.has(l[f])){const w=u.get(n[m]),k=w!==void 0?i[w]:null;if(k===null){const L=Ee(s,i[p]);oe(L,r[m]),a[m]=L}else a[m]=oe(k,r[m]),Ee(s,i[p],k),i[w]=null;m++}else Lt(i[f]),f--;else Lt(i[p]),p++;for(;m<=b;){const w=Ee(s,a[b+1]);oe(w,r[m]),a[m++]=w}for(;p<=f;){const w=i[p++];w!==null&&Lt(w)}return this.ut=n,ui(s,a),R}});function q(s){return e=>{e.target===e.currentTarget&&(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),s())}}const lt=s=>s.split("/").filter(Boolean),$t=s=>lt(s).pop()??"Home";function ps(s,e){const t=lt(s),o=lt(e);return t.every((i,r)=>i===o[r])?o.slice(t.length):o}const Vt=(s,e)=>`/${[...lt(s),...e].join("/")}`,Ya=(s,e)=>pi(s,e).join(" / "),pi=(s,e)=>[$t(s),...ps(s,e)],D="You don’t have permission to do this here",fi=(s,e)=>!!s&&!s.includes(e),xe=(s,e,t)=>fi(s.folderPermissions[e],t),Ga=(s,e,t)=>fi(s.filePermissions[e],t),gi=({assets:s,selection:e})=>[...new Set(s.filter(t=>e.has(t.uuid)).map(t=>t.folder))],co=(s,e)=>gi(s).some(t=>xe(s,t,e));function Xa(s,e){var o;const t=s.currentTarget.closest("details.row-menu");t==null||t.removeAttribute("open"),(o=t==null?void 0:t.querySelector("summary"))==null||o.focus({preventScroll:!0}),e()}function Za(s,e){const t=s.currentTarget;if(!t.open)return;const o=t.querySelector("summary"),i=t.querySelector(".row-menu-list");if(!o||!i)return;const r=o.getBoundingClientRect(),n=i.offsetHeight,a=r.bottom+4+n<=window.innerHeight?r.bottom+2:r.top-n-2,c=e==="start"?r.left:r.right-i.offsetWidth;hi(i,c,a)}function mi(s,e,{tip:t=e,align:o="end",onOpen:i}={}){return d`<details
    class="row-menu"
    name="sfx-ld-row-menu"
    @click=${r=>r.stopPropagation()}
    @toggle=${r=>{Za(r,o),r.currentTarget.open&&(i==null||i())}}
  >
    <summary class="ghost icon" aria-label=${e} data-tip=${t}>
      <sfx-icon name="more" .size=${16}></sfx-icon>
    </summary>
    <div class="row-menu-list" role="menu">
      ${s.map(r=>d`<button
            class="row-menu-item ${r.danger?"danger":""}"
            role="menuitem"
            aria-disabled=${r.deniedReason?"true":h}
            aria-description=${r.deniedReason??h}
            data-tip=${r.deniedReason??h}
            @click=${n=>!r.deniedReason&&Xa(n,r.run)}
          >
            <sfx-icon name=${r.icon} .size=${16}></sfx-icon><span>${r.label}</span>
          </button>`)}
    </div>
  </details>`}function Qa(s,{uuid:e,name:t,path:o}){const{state:i,store:r,features:n,actions:l}=s;if(!n.folderActions)return h;const a=u=>xe(i,o,u)?D:void 0,c=[];return n.rename&&c.push({icon:"pencil",label:"Rename",deniedReason:a("DIR_RENAME"),run:()=>l.renameFolder(e,t,"tree")}),n.move&&c.push({icon:"move",label:"Move",deniedReason:a("DIR_MOVE"),run:()=>l.moveFolder(e,t)}),n.delete&&c.push({icon:"trash",label:"Delete",danger:!0,deniedReason:a("DIR_DELETE"),run:()=>l.deleteFolder(e,t)}),c.length?mi(c,"Folder actions",{onOpen:()=>void r.loadFolderPermissions(o)}):h}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const De=(s,e)=>{var o;const t=s._$AN;if(t===void 0)return!1;for(const i of t)(o=i._$AO)==null||o.call(i,e,!1),De(i,e);return!0},dt=s=>{let e,t;do{if((e=s._$AM)===void 0)break;t=e._$AN,t.delete(s),s=e}while((t==null?void 0:t.size)===0)},vi=s=>{for(let e;e=s._$AM;s=e){let t=e._$AN;if(t===void 0)e._$AN=t=new Set;else if(t.has(s))break;t.add(s),tl(e)}};function Ja(s){this._$AN!==void 0?(dt(this),this._$AM=s,vi(this)):this._$AM=s}function el(s,e=!1,t=0){const o=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0)if(e)if(Array.isArray(o))for(let r=t;r<o.length;r++)De(o[r],!1),dt(o[r]);else o!=null&&(De(o,!1),dt(o));else De(this,s)}const tl=s=>{s.type==as.CHILD&&(s._$AP??(s._$AP=el),s._$AQ??(s._$AQ=Ja))};class sl extends bt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,o){super._$AT(e,t,o),vi(this),this.isConnected=e._$AU}_$AO(e,t=!0){var o,i;e!==this.isConnected&&(this.isConnected=e,e?(o=this.reconnected)==null||o.call(this):(i=this.disconnected)==null||i.call(this)),t&&(De(this,e),dt(this))}setValue(e){if(Va(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const Ot=new WeakMap,ol=vt(class extends sl{render(s){return h}update(s,[e]){var o;const t=e!==this.G;return t&&this.rt(void 0),(t||this.lt!==this.ct)&&(this.G=e,this.ht=(o=s.options)==null?void 0:o.host,this.rt(this.ct=s.element)),h}rt(s){if(this.G!==void 0)if(this.isConnected||(s=void 0),typeof this.G=="function"){const e=this.ht??globalThis;let t=Ot.get(e);t===void 0&&(t=new WeakMap,Ot.set(e,t)),t.get(this.G)!==void 0&&this.G.call(this.ht,void 0),t.set(this.G,s),s!==void 0&&this.G.call(this.ht,s)}else this.G.value=s}get lt(){var s,e;return typeof this.G=="function"?(s=Ot.get(this.ht??globalThis))==null?void 0:s.get(this.G):(e=this.G)==null?void 0:e.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),Wt=s=>{var e;return((e=/\.[a-z0-9]*[a-z][a-z0-9]*$/i.exec(s))==null?void 0:e[0])??""},il=(s,e)=>s.length-(e?Wt(s).length:0)||s.length;function ho(s,e,t){if(!t)return/[/%\\]/.test(e)?"Folder names can’t contain /, % or \\.":null;if(/[/%]/.test(e))return"File names can’t contain / or %.";const o=Wt(s);return o&&!Wt(e)?`Keep the file extension (${o}).`:null}const bi=({renaming:s},e,t)=>(s==null?void 0:s.uuid)===e&&s.place===t;function rl(s){if(!s)return;const e=s;queueMicrotask(()=>{e.focus(),e.setSelectionRange(0,il(e.value,e.dataset.kind==="file"))})}function xi({renaming:s,actions:e}){if(!s)return h;const t=s.place==="preview";return d`<span class="name-field" @click=${o=>o.stopPropagation()}>
    <input
      type="text"
      autocomplete="off"
      spellcheck="false"
      aria-label=${t?"File name":"Folder name"}
      aria-invalid=${s.error?"true":"false"}
      data-kind=${t?"file":"folder"}
      value=${s.name}
      ?disabled=${s.saving??!1}
      ${ol(rl)}
      @blur=${o=>{const i=o.target;i.isConnected&&document.hasFocus()&&e.commitRename(i.value,!0)}}
      @keydown=${o=>{o.stopPropagation(),!o.isComposing&&(o.key==="Enter"&&e.commitRename(o.target.value),o.key==="Escape"&&e.cancelRename())}}
    />
    ${s.error?d`<span class="name-error" role="alert">${s.error}</span>`:h}
  </span>`}const uo=14;function Ft(s){return d`<div
    class="nav-item"
    role="button"
    tabindex="0"
    aria-current=${s.current?"true":"false"}
    @click=${s.onClick}
    @keydown=${q(s.onClick)}
  >
    ${s.content}
  </div>`}function wi(s,e,t){const{state:o,store:i}=s,r=e.path,n=o.expandedFolders.has(r),l=o.scope.type==="folder"&&o.scope.value===r,a=o.treeChildren[r];return d`<div role="group">
    <div
      class="tree-row"
      role="treeitem"
      aria-expanded=${n?"true":"false"}
      aria-current=${l?"true":"false"}
      style="padding-left:${t*uo}px"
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
      ${bi(s,e.uuid,"tree")?d`<div class="tree-label">
            <sfx-icon name="folder" .size=${16}></sfx-icon>${xi(s)}
          </div>`:d`<div
              class="tree-label"
              role="button"
              tabindex="0"
              data-renamed=${`tree:${e.uuid}`}
              @click=${()=>i.openFolder(r)}
              @keydown=${q(()=>i.openFolder(r))}
            >
              <sfx-icon name="folder" .size=${16}></sfx-icon
              ><span class="truncate">${e.name}</span>
            </div>
            ${Qa(s,e)}`}
    </div>
    ${n?a!=null&&a.length?j(a,c=>c.path,c=>wi(s,c,t+1)):a?d`<div class="tree-empty" style="padding-left:${(t+1)*uo}px">
              No subfolders
            </div>`:h:h}
  </div>`}function nl(s){const{state:e,store:t,features:o}=s,{scope:i}=e,{root:r}=t,n=e.treeChildren[r]??[],l=r==="/"?e.favourites.size:0,a=i.type==="folder"&&(i.value??r)===r;return d`<aside class="sidebar">
    <h4>Library</h4>
    ${Ft({current:i.type==="all",onClick:()=>t.setScope({type:"all"}),content:d`<sfx-icon name="grid" .size=${16}></sfx-icon
        ><span class="truncate">All assets</span>`})}
    ${o.favourites?Ft({current:i.type==="favourites",onClick:()=>t.openFavourites(),content:d`<sfx-icon name="star" .size=${16}></sfx-icon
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
          @click=${()=>t.openFolder(r)}
          @keydown=${q(()=>t.openFolder(r))}
        >
          <sfx-icon name="folder" .size=${16}></sfx-icon
          ><span class="truncate">${$t(r)}</span>
        </div>
      </div>
      ${j(n,c=>c.path,c=>wi(s,c,1))}
    </div>

    ${e.labels.length?d`<h4>Labels</h4>
          ${e.labels.map(c=>Ft({current:i.type==="label"&&i.value===c.uuid,onClick:()=>t.openLabel(c.uuid),content:d`<span
                  class="swatch"
                  style=${`background:${c.color||"var(--sfx-ld-muted)"}`}
                ></span>
                <span class="truncate">${c.name}</span>
                <span class="count">${c.assets_count??""}</span>`}))}`:h}
  </aside>`}function fs({name:s,type:e}){var o;return(((o=/[^.]\.([a-z0-9]{1,5})$/i.exec(s))==null?void 0:o[1])??e).toUpperCase()}function al(s){if(!s)return"";const e=o=>String(Math.floor(o)).padStart(2,"0"),t=Math.floor(s/3600);return`${t?`${t}:`:""}${e(s%3600/60)}:${e(s%60)}`}function ll(s,{fileSize:e=!0}={}){return[fs(s),s.width&&s.height?ii(s.width,s.height):"",s.size==null||!e?"":mt(s.size)].filter(Boolean).join(" · ")}function X(s,e){return Kr(Yr(s),{isPublic:e==null?void 0:e.isPublic})}const yi=s=>e=>{const t=e.target,o=Ue();t.src!==s&&t.src!==o?(t.src=s,t.classList.add("icon-fallback")):t.src!==o&&(t.src=o)};function gs(s,e,t=""){const o=gt(ns(s),{},{thumbnailWidth:e}),i=X(o.thumbnailUrl,s),r=o.iconUrl;return d`<img
    class="thumb ${t} ${i?"":"icon-fallback"}"
    src=${i||r}
    alt=${s.name}
    loading="lazy"
    @error=${yi(r)}
  />`}function $i(s,{badge:e=!0,length:t=!0}={}){if(s.type!=="video")return h;const o=t?al(s.duration):"";return d`${e?d`<span class="play-badge" aria-hidden="true"
        ><svg viewBox="0 0 24 24">
          <path
            d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
          /></svg
      ></span>`:h}${o?d`<span class="duration">${o}</span>`:h}`}function po(s,e){const{file_uri_cdn:t,file_type:o,poster_url:i}=s,r=Ue("",o),n=o!=null&&o.startsWith("video")?i:gt({name:"",mime:o,cdnUrl:t},{},{thumbnailWidth:e}).thumbnailUrl;return d`<img
    class="cover ${n?"":"icon-fallback"}"
    src=${n?X(n):r}
    alt=""
    loading="lazy"
    @error=${yi(r)}
  />`}const kt={s:160,m:216,l:288};function dl(s){const{state:e,store:t,features:o,actions:i}=s,r=kt[e.gridSize],n=e.selection.size>0,l=e.gridSize!=="s";return d`<div class="grid ${e.gridSize==="s"?"small":""}" style="--card:${r}px">
    ${j(e.assets,a=>a.uuid,a=>{const c=e.selection.has(a.uuid),u=e.favourites.has(a.uuid),p=f=>{f.shiftKey?t.selectRange(a.uuid):f.metaKey||f.ctrlKey?t.toggleSelect(a.uuid,!0):i.openPreview(a)};return d`<div
          class="card ${c?"selected":""} ${n?"selecting":""}"
          data-uuid=${a.uuid}
          role="button"
          tabindex="0"
          aria-label=${a.name}
          aria-selected=${c?"true":"false"}
          @click=${p}
          @keydown=${q(()=>i.openPreview(a))}
        >
          <span class="select-box" @click=${f=>f.stopPropagation()}>
            <sfx-checkbox
              ?checked=${c}
              aria-label=${c?"Deselect":"Select"}
              @sfx-toggle=${()=>t.toggleSelect(a.uuid,!0)}
            ></sfx-checkbox>
          </span>
          <div class="media">
            ${gs(a,r*2)} ${$i(a,{length:e.gridSize!=="s"})}
          </div>
          <div class="card-actions">
            ${a.cdnUrl?d`<sfx-tooltip text="Download" floating
                  ><button
                    class="card-btn primary"
                    aria-label="Download"
                    @click=${f=>{f.stopPropagation(),i.download(a)}}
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
            <div class="sub">${ll(a,{fileSize:l})}</div>
          </div>
        </div>`})}
  </div>`}const cl=kt.s*2+16,Kt=s=>s.replace(/^\/+|\/+$/g,"");function _t({state:s,store:e}){if(s.scope.type!=="folder"||s.searchQuery||e.activeFilterCount)return[];const t=Kt(e.currentFolderPath);return s.folders.filter(o=>Kt(o.parentPath??"/")===t)}const ki=(s,e)=>`${s.toLocaleString()} ${e}${s===1?"":"s"}`;function _i(s){return s.fileCount==null?[]:[`${s.fileCount.toLocaleString()} direct`,ki(s.totalFileCount??s.fileCount,"total asset")]}const Yt=s=>s.totalFileCount??s.fileCount,Ci=s=>[s.name,..._i(s)].join(", "),Si=d`<svg
  class="folder-tab"
  viewBox="0 0 143 36"
  preserveAspectRatio="none"
  aria-hidden="true"
>
  <path d="M0 36V12Q0 0 12 0H117Q121 0 123 3.4L138 26.6Q140 30 143 30V36Z" />
</svg>`,hl=d`<svg class="folder-empty" viewBox="0 0 80 80" aria-hidden="true">
  <path
    d="M26.6666 36.6667C27.7811 36.6667 28.8218 37.2237 29.44 38.151L35.1171 46.6667H44.8827L50.5598 38.151L50.6803 37.9818C51.3081 37.1563 52.2883 36.6667 53.3333 36.6667H73.3333C75.1742 36.6667 76.6666 38.1591 76.6666 40C76.6666 41.8409 75.1742 43.3333 73.3333 43.3333H55.1171L49.44 51.849C48.8218 52.7763 47.7811 53.3333 46.6666 53.3333H33.3333C32.2187 53.3333 31.178 52.7763 30.5598 51.849L24.8827 43.3333H6.66659C4.82564 43.3333 3.33325 41.8409 3.33325 40C3.33325 38.1591 4.82564 36.6667 6.66659 36.6667H26.6666Z"
  />
  <path
    d="M69.9999 40.7861L58.8525 18.5254L58.8476 18.5173C58.5716 17.9619 58.1473 17.4932 57.6204 17.1663C57.1593 16.8804 56.6358 16.7127 56.0969 16.6748L55.8642 16.6667H24.1357L23.9029 16.6748C23.364 16.7127 22.8406 16.8804 22.3795 17.1663C21.8525 17.4932 21.4282 17.9619 21.1523 18.5173L21.1474 18.5254L9.99992 40.7861V60C9.99992 60.8841 10.3514 61.7316 10.9765 62.3568C11.6016 62.9819 12.4492 63.3333 13.3333 63.3333H66.6666C67.5506 63.3333 68.3982 62.9819 69.0234 62.3568C69.6485 61.7316 69.9999 60.8841 69.9999 60V40.7861ZM76.6666 60C76.6666 62.6522 75.6123 65.1949 73.7369 67.0703C71.8615 68.9457 69.3188 70 66.6666 70H13.3333C10.6811 70 8.1383 68.9457 6.26294 67.0703C4.38758 65.1949 3.33325 62.6522 3.33325 60V40C3.33325 39.4819 3.45446 38.9708 3.68644 38.5075L15.1855 15.5404C16.0135 13.8784 17.289 12.4793 18.8671 11.5007C20.4479 10.5206 22.2708 10.0011 24.1308 10H55.8691L56.564 10.0244C58.1807 10.138 59.7495 10.643 61.1327 11.5007C62.7107 12.4792 63.9847 13.8787 64.8127 15.5404L76.3134 38.5075C76.5454 38.9708 76.6666 39.4819 76.6666 40V60Z"
  />
</svg>`;function Ei(s,e,t){const o=s.state.folderPreviews[e.uuid];if(!o)return d`<span class="covers"></span>`;if(!o.length)return d`<span class="covers">${hl}</span>`;const[i,...r]=o.slice(0,3);return d`<span class="covers">
    ${po(i,t)}
    ${r.length?d`<span class="covers-side">${r.map(n=>po(n,t))}</span>`:h}
  </span>`}const fo=(s,e,t,o)=>d`<div class="folder-item">
    <button class=${t} aria-label=${Ci(e)} @click=${()=>s.store.openFolder(e.path)}>
      ${o}
    </button>
  </div>`;function ul(s,e){if(!e.length)return h;const{gridSize:t}=s.state;if(t==="s")return d`<section class="grid folders rows" aria-label="Folders" style="--card:${cl}px">
      ${j(e,i=>i.uuid,i=>{var r;return fo(s,i,"folder-chip",d`<sfx-icon name="folder" .size=${20}></sfx-icon>
              <span class="name" data-tip-cut>${i.name}</span>
              <span class="count">${((r=Yt(i))==null?void 0:r.toLocaleString())??h}</span>`)})}
    </section>`;const o=kt[t];return d`<section class="grid folders" aria-label="Folders" style="--card:${o}px">
    ${j(e,i=>i.uuid,i=>fo(s,i,"folder-card",d`${Si}
            <span class="folder-body">
              ${Ei(s,i,o*2)}
              <span class="folder-info">
                <span class="name" data-tip-cut>${i.name}</span>
                <span class="counts">${_i(i).map(r=>d`<span>${r}</span>`)}</span>
              </span>
            </span>`))}
  </section>`}function pl(s,e){return j(e,t=>t.uuid,t=>{const o=()=>s.store.openFolder(t.path);return d`<tr
        class="folder-row"
        tabindex="0"
        aria-label=${Ci(t)}
        @click=${o}
        @keydown=${q(o)}
      >
        <td></td>
        <td>
          <span class="folder-thumb"
            >${Si}<span class="folder-body">${Ei(s,t,240)}</span></span
          >
        </td>
        <td class="name-cell" data-tip-cut>${t.name}</td>
        <td class="muted">Folder</td>
        <td class="muted">${Yt(t)==null?h:ki(Yt(t),"asset")}</td>
        <td class="muted">${t.modifiedAt?it(t.modifiedAt):h}</td>
        <td></td>
      </tr>`})}const ct=60,fl=["-","+","e","E"];function gl(s){fl.includes(s.key)&&s.preventDefault()}function ml(s){const e=s.trim();if(e==="")return!1;const t=Number(e);return!Number.isFinite(t)||t<0}function Xe(s,e){const t=s.trim();if(t==="")return null;const o=Number(t);return!Number.isFinite(o)||o<0?null:Math.round(e==="minutes"?o*ct:o)}function ht(s,e){return s==null||!Number.isFinite(s)||s<0?"":e!=="minutes"?String(s):(s/ct).toFixed(2).replace(/\.?0+$/,"")}function Ai(s){if(!s)return"seconds";const e=[s.min,s.max].filter(o=>o!=null&&o>0);return e.length===0?"seconds":e.every(o=>o>=ct&&o%ct===0)?"minutes":"seconds"}function vl(s,e){const t=s===0?null:s;return t==null&&e==null?null:{min:t,max:e}}function bl(s,e){return s!=null&&e!=null&&s>e}function Rt(s,e="seconds"){return`${ht(s,e)} ${e==="minutes"?"min":"sec"}`}function xl(s){const{min:e,max:t}=s,o=Ai(s);return e!=null&&t!=null?`${ht(e,o)} - ${Rt(t,o)}`:e!=null?`> ${Rt(e,o)}`:t!=null?`< ${Rt(t,o)}`:""}var wl=Object.defineProperty,yl=Object.getOwnPropertyDescriptor,Ke=(s,e,t,o)=>{for(var i=o>1?void 0:o?yl(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&wl(e,t,i),i};const $l=[{value:"seconds",label:"Seconds"},{value:"minutes",label:"Minutes"}],kl=850,go=(s,e)=>(s==null?void 0:s.min)===(e==null?void 0:e.min)&&(s==null?void 0:s.max)===(e==null?void 0:e.max);let de=class extends ${constructor(){super(...arguments),this.range=null,this.from="",this.to="",this.unit="seconds",this.lastEmitted=null,this.debouncedApply=ri(()=>this.apply(),kl)}disconnectedCallback(){super.disconnectedCallback(),this.debouncedApply.cancel()}willUpdate(s){var t,o;if(!s.has("range")||go(this.range,this.lastEmitted))return;this.debouncedApply.cancel(),this.lastEmitted=this.range;const e=Ai(this.range);this.from=ht(((t=this.range)==null?void 0:t.min)??null,e),this.to=ht(((o=this.range)==null?void 0:o.max)??null,e),this.unit=e}get isRangeInvalid(){return bl(Xe(this.from,this.unit),Xe(this.to,this.unit))}emit(s){go(s,this.lastEmitted)||(this.lastEmitted=s,this.dispatchEvent(new CustomEvent("duration-change",{detail:{range:s},bubbles:!0,composed:!0})))}apply(){this.isRangeInvalid||this.emit(vl(Xe(this.from,this.unit),Xe(this.to,this.unit)))}onInput(s,e){const t=s.target;if(ml(t.value)){t.value=this[e];return}if(this[e]=t.value,this.isRangeInvalid){this.debouncedApply.cancel(),this.emit(null);return}this.debouncedApply()}onUnitChange(s){this.unit=s,this.debouncedApply.cancel(),this.apply()}renderBound(s,e,t){const o=this.unit==="minutes"?"any":"1";return d`<label>
      <span class="field-label">${e}</span>
      <input
        type="number"
        min="0"
        step=${o}
        placeholder=${t}
        .value=${this[s]}
        aria-invalid=${this.isRangeInvalid?"true":"false"}
        @keydown=${gl}
        @input=${i=>this.onInput(i,s)}
      />
    </label>`}render(){return d`
      <div class="grid">
        ${this.renderBound("from","From","0")} ${this.renderBound("to","To","Any")}
        <div>
          <span class="field-label">Unit</span>
          <sfx-dropdown
            .options=${$l}
            .value=${this.unit}
            @sfx-change=${s=>this.onUnitChange(s.detail.value)}
          ></sfx-dropdown>
        </div>
      </div>
      ${this.isRangeInvalid?d`<p class="error" role="alert">"From" must be less than or equal to "To"</p>`:h}
    `}};de.styles=[_`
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
    `];Ke([v({attribute:!1})],de.prototype,"range",2);Ke([x()],de.prototype,"from",2);Ke([x()],de.prototype,"to",2);Ke([x()],de.prototype,"unit",2);de=Ke([A("ld-duration-filter")],de);const Mi=[{value:"image",label:"Images",icon:"image"},{value:"video",label:"Videos",icon:"video"},{value:"audio",label:"Audio",icon:"audio"},{value:"document",label:"Documents",icon:"document"},{value:"other",label:"Other",icon:"file"}],Pi=[{value:"small",label:"Small (< 1 MB)",chip:"< 1 MB"},{value:"medium",label:"Medium (1–10 MB)",chip:"1–10 MB"},{value:"large",label:"Large (10–100 MB)",chip:"10–100 MB"},{value:"huge",label:"Huge (> 100 MB)",chip:"> 100 MB"}],Gt=[{value:"today",label:"Today"},{value:"week",label:"Last 7 days"},{value:"month",label:"Last 30 days"},{value:"year",label:"Last year"}],_l=s=>Mi.find(e=>e.value===s),Cl=s=>{var e;return((e=Pi.find(t=>t.value===s))==null?void 0:e.chip)??s},mo=s=>{var e;return((e=Gt.find(t=>t.value===s))==null?void 0:e.label)??s};function Pe(s,e,t,o,i){return d`<button
    class="filter-item"
    role=${t?"menuitemradio":"checkbox"}
    aria-checked=${e?"true":"false"}
    @click=${o}
  >
    ${i?d`<sfx-icon class="row-ic" name=${i} .size=${16}></sfx-icon>`:h}
    <span>${s}</span>
    ${e?d`<sfx-icon class="tick" name="check" .size=${16}></sfx-icon>`:h}
  </button>`}function Sl(s){const{state:e,store:t}=s,{filters:o}=e,i=t.activeFilterCount,r=(n,l,a)=>()=>t.setFilters({[a]:l===n?null:n});return d`<sfx-popover align="end" class="filter-menu">
    <button
      slot="trigger"
      class="btn filter-trigger ${s.layout.tight?"":"quiet"} ${i?"active":""}"
      aria-label=${i?`Filter (${i} active)`:"Filter"}
      data-tip=${s.layout.tight?"Filter":h}
    >
      <sfx-icon name="filter" .size=${16}></sfx-icon>${s.layout.tight?h:" Filter"}${i?d`<span class="badge">${i}</span>`:h}
    </button>
    <div class="filter-head">
      <span>Filters</span>
      <button class="filter-clear" ?disabled=${!i} @click=${()=>t.clearFilters()}>
        Clear all
      </button>
    </div>
    <div class="filter-list" role="group" aria-label="Filters">
      <div class="filter-group-label">Type</div>
      ${Mi.map(n=>Pe(n.label,o.types.includes(n.value),!1,()=>t.toggleType(n.value),n.icon))}

      <div class="filter-group-label">Size</div>
      ${Pi.map(n=>Pe(n.label,o.size===n.value,!0,r(n.value,o.size,"size")))}

      <div class="filter-group-label">Video duration</div>
      <ld-duration-filter
        role="group"
        aria-label="Video duration"
        .range=${o.duration}
        @duration-change=${n=>t.setFilters({duration:n.detail.range})}
      ></ld-duration-filter>

      <div class="filter-group-label">Uploaded</div>
      ${Gt.map(n=>Pe(n.label,o.created===n.value,!0,r(n.value,o.created,"created")))}

      <div class="filter-group-label">Updated</div>
      ${Gt.map(n=>Pe(n.label,o.updated===n.value,!0,r(n.value,o.updated,"updated")))}
    </div>
  </sfx-popover>`}function Ae(s,e){return d`<button class="chip" data-tip="Remove filter" @click=${e}>
    ${s}<span class="chip-x"><sfx-icon name="close" .size=${13}></sfx-icon></span>
  </button>`}function El(s){const{state:e,store:t}=s,{filters:o}=e;return t.activeFilterCount?d`<div class="filterbar" role="group" aria-label="Active filters">
    <span class="filterbar-label">Filters</span>
    ${o.types.map(i=>{const r=_l(i);return Ae(d`${r!=null&&r.icon?d`<sfx-icon name=${r.icon} .size=${14}></sfx-icon>`:h}<span>${(r==null?void 0:r.label)??i}</span>`,()=>t.toggleType(i))})}
    ${o.size?Ae(d`<span>${Cl(o.size)}</span>`,()=>t.setFilters({size:null})):h}
    ${o.duration?Ae(d`<span>${xl(o.duration)}</span>`,()=>t.setFilters({duration:null})):h}
    ${o.created?Ae(d`<span>Uploaded: ${mo(o.created)}</span>`,()=>t.setFilters({created:null})):h}
    ${o.updated?Ae(d`<span>Updated: ${mo(o.updated)}</span>`,()=>t.setFilters({updated:null})):h}
    <button class="chip-clear" @click=${()=>t.clearFilters()}>Clear all</button>
  </div>`:h}function ms(s){const{total:e,assets:t,hasMore:o,loading:i}=s.state;return i&&!t.length?null:e>t.length?e:o?null:t.length}function Al(s){const e=ms(s);if(e==null)return null;const o=s.store.activeFilterCount>0||!!s.state.searchQuery?"result":"asset";return`${e.toLocaleString()} ${o}${e===1?"":"s"}`}const ut=[{id:"new",label:"Newest",by:"created_at",dir:"desc"},{id:"old",label:"Oldest",by:"created_at",dir:"asc"},{id:"modnew",label:"Recently modified",by:"modified_at",dir:"desc"},{id:"modold",label:"Least recently modified",by:"modified_at",dir:"asc"},{id:"az",label:"Name A–Z",by:"name",dir:"asc"},{id:"za",label:"Name Z–A",by:"name",dir:"desc"},{id:"big",label:"Largest",by:"size",dir:"desc"},{id:"small",label:"Smallest",by:"size",dir:"asc"},{id:"typeaz",label:"Type A–Z",by:"type",dir:"asc"},{id:"typeza",label:"Type Z–A",by:"type",dir:"desc"}];function Ml(s){const{state:e,store:t}=s,{scope:o}=e;if(o.type==="label"){const a=e.labels.find(c=>c.uuid===o.value);return d`<div class="breadcrumb">
      <span class="crumb">Labels</span><sfx-icon name="chevron-right" .size=${16}></sfx-icon
      ><span class="crumb current">${(a==null?void 0:a.name)??"Label"}</span>
    </div>`}if(o.type==="favourites")return d`<div class="breadcrumb"><span class="crumb current">★ Favourites</span></div>`;if(o.type==="all")return d`<div class="breadcrumb"><span class="crumb current">All assets</span></div>`;const{root:i}=t,r=$t(i),n=ps(i,o.value??i);if(n.length===0)return d`<div class="breadcrumb"><span class="crumb current">${r}</span></div>`;if(s.layout.shortPath){const a=n[n.length-2]??r;return d`<div class="breadcrumb">
      <button
        class="ghost icon"
        data-tip="Back to ${a}"
        aria-label="Back to ${a}"
        @click=${()=>t.openFolder(Vt(i,n.slice(0,-1)))}
      >
        <sfx-icon name="chevron-left" .size=${16}></sfx-icon></button
      ><span class="crumb current" data-tip=${n.join(" / ")}>${n[n.length-1]}</span>
    </div>`}const l=n.map((a,c)=>({uuid:Vt(i,n.slice(0,c+1)),name:a}));return d`<sfx-breadcrumb
    .items=${l}
    rootLabel=${r}
    @breadcrumb-navigate=${a=>t.openFolder(a.detail.uuid||i)}
  ></sfx-breadcrumb>`}const Pl=ut.map(s=>({value:s.id,label:s.label}));function Tl(s){const{state:e,store:t}=s,o=ut.find(i=>i.by===e.sortBy&&i.dir===e.sortDirection);return d`<sfx-dropdown
    variant="borderless"
    .icon=${e.sortDirection==="asc"?"sort-asc":"sort-desc"}
    .value=${(o==null?void 0:o.id)??"new"}
    .options=${Pl}
    @sfx-change=${i=>{const r=ut.find(n=>n.id===i.detail.value);r&&t.setSort(r.by,r.dir)}}
  ></sfx-dropdown>`}const zl=[{size:"s",label:"Small"},{size:"m",label:"Medium"},{size:"l",label:"Large"}],Ze=(s,e,t,o)=>Pe(s,e,!0,i=>{t();const r=i.currentTarget.closest("sfx-popover");r&&(r.open=!1)},o);function Dl(s){const{state:e,store:t,layout:o}=s,i=e.viewMode==="grid",r=o.tight,n=r?"View and sort":"View";return d`<sfx-popover align="end" class="view-menu">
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
      ${Ze("Grid",i,()=>t.setViewMode("grid"),"layout-grid")}
      ${Ze("List",!i,()=>t.setViewMode("list"),"list")}
      ${i?d`<div class="filter-group-label">Card size</div>
            ${zl.map(({size:l,label:a})=>Ze(a,e.gridSize===l,()=>t.setGridSize(l)))}`:h}
      ${r?d`<div class="filter-group-label">Sort by</div>
            ${ut.map(l=>Ze(l.label,l.by===e.sortBy&&l.dir===e.sortDirection,()=>t.setSort(l.by,l.dir)))}`:h}
    </div>
  </sfx-popover>`}function Ll(s){const{state:e,store:t,features:o,actions:i,layout:r}=s,n=xe(e,t.currentFolderPath,"DIR_CREATE"),l=xe(e,t.currentFolderPath,"FILE_UPLOAD");return d`${o.createFolder&&e.scope.type==="folder"?d`<sfx-tooltip
        text=${n?D:"New folder"}
        placement="bottom"
        floating
        ><button
          class="btn"
          aria-label="New folder"
          aria-disabled=${n?"true":h}
          aria-description=${n?D:h}
          @click=${()=>!n&&i.newFolder()}
        >
          ${r.tight?d`<sfx-icon name="folder-plus" .size=${16}></sfx-icon>`:d`<sfx-icon name="plus" .size=${16}></sfx-icon> New folder`}
        </button></sfx-tooltip
      >`:h}
  ${o.upload?d`<sfx-tooltip text=${l?D:"Upload"} placement="bottom" floating
        ><button
          class="btn primary"
          aria-label="Upload"
          aria-disabled=${l?"true":h}
          aria-description=${l?D:h}
          @click=${()=>!l&&i.openUpload()}
        >
          <sfx-icon name="upload" .size=${16}></sfx-icon> Upload
        </button></sfx-tooltip
      >`:h}`}function Ol(s){const{state:e,actions:t,layout:o}=s;return d`<div class="toolbar">
    <div class="toolbar-row">
      ${o.narrow?d`<button
            class="ghost icon"
            aria-label="Toggle navigation"
            aria-expanded=${s.mobileNavOpen?"true":"false"}
            @click=${()=>t.toggleMobileNav()}
          >
            <sfx-icon name="text-align-justify" .size=${18}></sfx-icon>
          </button>`:h}
      <div class="search">
        <sfx-icon name="search" .size=${16}></sfx-icon>
        <input
          type="search"
          placeholder="Search"
          .value=${e.searchQuery}
          @input=${i=>t.searchInput(i.target.value)}
        />
        <button
          type="button"
          class="search-clear"
          aria-label="Clear search"
          @click=${()=>t.clearSearch()}
        >
          <sfx-icon name="close" .size=${16}></sfx-icon>
        </button>
      </div>
      <span class="spacer"></span>
      ${Ll(s)}
    </div>
  </div>`}function Fl(s){const{layout:e}=s,t=_t(s).length?null:Al(s);return d`<div class="toolbar path-bar">
    <div class="toolbar-row">
      ${Ml(s)}
      ${t&&!e.shortPath?d`<span class="result-count">${t}</span>`:h}
      <span class="spacer"></span>
      ${Sl(s)} ${e.tight?h:Tl(s)} ${Dl(s)}
    </div>
  </div>`}function Rl(s){const{state:e,store:t,features:o,actions:i}=s,r=[...e.selection];if(!r.length)return h;const n=co(e,"FILE_MOVE"),l=co(e,"FILE_DELETE"),a=s.closedSections.has("assets")&&_t(s).length>0,c=d`<button
    class="text select-all"
    ?disabled=${a}
    @click=${()=>t.setSelection(e.assets.map(u=>u.uuid))}
  >
    Select all
  </button>`;return d`<div class="bulkbar" role="group" aria-label="Selection actions">
    <span class="count" aria-label="${r.length} selected"
      >${r.length}<span class="word"> selected</span></span
    >
    ${e.hasMore?d`<sfx-tooltip class="select-all" text="Selects the files loaded so far" floating
          >${c}</sfx-tooltip
        >`:c}
    <button class="text clear" @click=${()=>t.clearSelection()}>Clear</button>
    <div class="actions">
      ${o.move?d`<sfx-tooltip text=${n?D:"Move to another folder"} floating
            ><button
              class="outlined"
              aria-label="Move"
              aria-disabled=${n?"true":h}
              aria-description=${n?D:h}
              @click=${()=>!n&&i.moveAssets(r)}
            >
              <sfx-icon name="move" .size=${16}></sfx-icon><span class="label">Move</span>
            </button></sfx-tooltip
          >`:h}
      ${o.delete?d`${o.move?d`<span class="divider"></span>`:h}
            <sfx-tooltip text=${l?D:"Delete"} floating
              ><button
                class="icon"
                aria-label="Delete"
                aria-disabled=${l?"true":h}
                aria-description=${l?D:h}
                @click=${()=>!l&&i.deleteAssets(r)}
              >
                <sfx-icon name="trash" .size=${18}></sfx-icon></button
            ></sfx-tooltip>`:h}
      ${o.move||o.delete?d`<span class="divider"></span>`:h}
      <sfx-tooltip text="Close" floating
        ><button class="icon" aria-label="Close" @click=${()=>t.clearSelection()}>
          <sfx-icon name="close" .size=${18}></sfx-icon></button
      ></sfx-tooltip>
    </div>
  </div>`}function Xt(s,e,t,o){const i=!s.closedSections.has(e);return d`<h3 class="section-title">
    <button aria-expanded=${String(i)} @click=${()=>s.actions.toggleSection(e)}>
      ${t}${o==null?"":` (${o.toLocaleString()})`}
      <sfx-icon name="chevron-down" .size=${20}></sfx-icon>
    </button>
  </h3>`}const vo=(...s)=>d`<tr class="section-row">
    <td colspan="7">${Xt(...s)}</td>
  </tr>`,Il=12,Qe=["70%","55%","80%","45%","65%","50%"],bo=s=>Array.from({length:Il},(e,t)=>s(t)),It=(s,e)=>d`<span class="bone ${s}" style="width:${e}"></span>`;function Ti({state:s}){const e=s.viewMode==="grid"?d`<div class="grid" style="--card:${kt[s.gridSize]}px">
          ${bo(t=>d`<div class="card">
                <span class="bone thumb"></span>
                <div class="meta">
                  ${It("line",Qe[t%Qe.length])} ${It("line small","40%")}
                </div>
              </div>`)}
        </div>`:d`<div>
          ${bo(t=>d`<div class="skeleton-row">
                <span class="bone list-thumb"></span>
                ${It("line",Qe[t%Qe.length])}
              </div>`)}
        </div>`;return d`<div class="skeleton" role="status" aria-label="Loading files">
    <div aria-hidden="true">${e}</div>
  </div>`}const xo=[{key:"name",label:"Name",defaultDir:"asc"},{key:"type",label:"Type",defaultDir:"asc"},{key:"size",label:"Size",defaultDir:"desc"},{key:"modified_at",label:"Modified",defaultDir:"desc"}];function wo(s,e=!1){const{state:t,store:o,features:i,actions:r}=s,{assets:n,selection:l}=t,a=n.length>0&&n.every(b=>l.has(b.uuid)),c=_t(s),u=!c.length||!s.closedSections.has("assets"),p=l.size>0&&!a,f=()=>{a?o.clearSelection():o.setSelection(n.map(b=>b.uuid))},m=b=>{const w=t.sortBy===b.key,k=w&&t.sortDirection==="asc"?"▲":w?"▼":"",L=()=>o.setSort(b.key,w?t.sortDirection==="asc"?"desc":"asc":b.defaultDir);return d`<th
      role="button"
      tabindex="0"
      aria-sort=${w?t.sortDirection==="asc"?"ascending":"descending":"none"}
      @click=${L}
      @keydown=${q(L)}
    >
      ${b.label}<span class="sort-ind">${k}</span>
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
          ${xo.map(m)}
          <th class="nosort" style="min-width:68px"></th>
        </tr>
      </thead>
      <tbody>
        ${e?d`<tr class="pending">
              <td colspan=${xo.length+3}>${Ti(s)}</td>
            </tr>`:h}
        ${c.length?vo(s,"folders","Folders",c.length):h}
        ${s.closedSections.has("folders")?h:pl(s,c)}
        ${c.length&&n.length?vo(s,"assets","Assets",ms(s)):h}
        ${j(u?n:[],b=>b.uuid,b=>{const w=l.has(b.uuid),k=t.favourites.has(b.uuid),L=O=>{O.shiftKey?o.selectRange(b.uuid):O.metaKey||O.ctrlKey?o.toggleSelect(b.uuid,!0):r.openPreview(b)};return d`<tr
              tabindex="0"
              data-uuid=${b.uuid}
              aria-selected=${w?"true":"false"}
              @click=${L}
              @keydown=${q(()=>r.openPreview(b))}
            >
              <td @click=${O=>O.stopPropagation()}>
                <sfx-checkbox
                  ?checked=${w}
                  aria-label="Select"
                  @sfx-toggle=${()=>o.toggleSelect(b.uuid,!0)}
                ></sfx-checkbox>
              </td>
              <td class="thumb-cell">
                <div class="media">
                  ${gs(b,240,"list-thumb")} ${$i(b,{badge:!1})}
                </div>
              </td>
              <td class="name-cell" data-tip-cut>${b.name}</td>
              <td class="muted">${fs(b)}</td>
              <td class="muted">${mt(b.size)}</td>
              <td class="muted">${it(b.modifiedAt)}</td>
              <td class="row-actions" @click=${O=>O.stopPropagation()}>
                ${b.cdnUrl?d`<sfx-tooltip text="Download" floating
                      ><button
                        class="ghost icon"
                        aria-label="Download"
                        @click=${()=>r.download(b)}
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
                        @click=${()=>r.toggleFavourite(b)}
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
 */const Ul=vt(class extends bt{constructor(){super(...arguments),this.key=h}render(s,e){return this.key=s,e}update(s,[e,t]){return e!==this.key&&(ui(s),this.key=e),t}}),zi="https://cdn.scaleflex.com",yo=`${zi}/3d-view/1.2.2/3d-view.standalone.min.js`,Nl="https://www.gstatic.com",$o="blob",Hl=100,Bl=new Set(["glb","gltf","obj","fbx","stl","3ds"]),jl=s=>Bl.has((s.split(".").pop()??"").toLowerCase());class ql{constructor(e){var o;this.blocked="",this.onViolation=i=>{if(i.disposition!=="enforce")return;const r=this.origins.find(n=>i.blockedURI.startsWith(n));r&&(this.blocked=`${r===$o?"blob:":r} in ${i.effectiveDirective}`)};const t=(o=/^https?:\/\/[^/]+/.exec(e))==null?void 0:o[0];this.origins=[zi,Nl,$o,...t?[t]:[]],document.addEventListener("securitypolicyviolation",this.onViolation)}stop(){document.removeEventListener("securitypolicyviolation",this.onViolation)}async reason(){return await new Promise(e=>setTimeout(e,Hl)),this.blocked}}let Ut=null;function Vl(){var e;const s=(e=window.CI3DView)==null?void 0:e.CI3DView;return s?Promise.resolve(s):(Ut??(Ut=new Promise((t,o)=>{const i=document.createElement("script"),r=()=>{i.remove(),o(new Error(`Failed to load ${yo}`))};i.src=yo,i.async=!0,i.onload=()=>{var l;const n=(l=window.CI3DView)==null?void 0:l.CI3DView;n?t(n):r()},i.onerror=r,document.head.append(i)}).finally(()=>{Ut=null})),Ut)}var Wl=Object.defineProperty,Kl=Object.getOwnPropertyDescriptor,$e=(s,e,t,o)=>{for(var i=o>1?void 0:o?Kl(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&Wl(e,t,i),i};const Yl="ci-3d-styles",Gl={blocked:"This website’s security settings block the 3D viewer. Please contact the site’s administrator.",offline:"Couldn’t load the 3D viewer. Check your connection and try again.",file:"Couldn’t open this 3D file. You can still download it.",webgl:"Your browser can’t show 3D files. You can still download it.",format:"No preview for this file type. You can still download it."},ko=(s,...e)=>console.error(`[light-dam] 3D preview: the page's CSP must allow ${s}`,...e);let V=class extends ${constructor(){super(...arguments),this.src="",this.name="",this.status="loading",this.incomplete=!1,this.viewer=null,this.watcher=null,this.run=0,this.styled=!1,this.retry=()=>{this.container.focus(),this.start()},this.onKeydown=s=>{this.status==="shown"&&s.key.startsWith("Arrow")&&s.stopPropagation()}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}updated(s){s.has("src")&&this.start()}stop(){var s;this.run++,(s=this.watcher)==null||s.stop(),this.watcher=null,this.clearViewer()}clearViewer(){var s,e;this.incomplete=!1,(s=this.viewer)==null||s.destroy(),this.viewer=null,(e=this.container)==null||e.replaceChildren()}async start(){this.stop();const{run:s}=this;if(!jl(this.name)){this.status="format";return}this.status="loading",this.watcher=new ql(this.src);try{const e=await Vl();s===this.run&&this.show(e,s,this.src)}catch(e){await this.fail(s,"offline",e)}}show(s,e,t){this.status="shown";try{this.viewer=new s(this.container,{src:t,alt:this.name,fullscreenButton:!1,onLoad:()=>void this.onModelLoad(e),onError:o=>void this.onModelError(s,e,t,o)}),this.adoptViewerStyles()}catch(o){this.fail(e,"webgl",o)}}async onModelLoad(s){var t,o;const e=await((t=this.watcher)==null?void 0:t.reason());s===this.run&&((o=this.watcher)==null||o.stop(),e&&(this.incomplete=!0,ko(e)))}async onModelError(s,e,t,o){var r;const i=N(this.src,{func:"proxy"});if(t===i||await((r=this.watcher)==null?void 0:r.reason())){await this.fail(e,"file",o);return}e===this.run&&(this.clearViewer(),this.show(s,e,i))}async fail(s,e,t){var i;const o=await((i=this.watcher)==null?void 0:i.reason());s===this.run&&(this.stop(),this.status=o?"blocked":e,o?ko(o,t):console.error("[light-dam] 3D preview:",t))}adoptViewerStyles(){var e;const s=(e=document.getElementById(Yl))==null?void 0:e.textContent;this.styled||!s||(this.styled=!0,Io(this.renderRoot,[Ro(s),V.styles]))}renderCover(){return this.status==="shown"?this.incomplete?d`<p class="note" role="status">
            Parts of this model are missing: this website’s security settings block them.
          </p>`:h:this.status==="loading"?d`<div class="cover" role="status" aria-label="Loading 3D viewer">
        <sfx-spinner .size=${24}></sfx-spinner>
      </div>`:d`<div class="cover" role="alert">
      <p>${Gl[this.status]}</p>
      ${this.status==="offline"?d`<button type="button" class="retry" @click=${this.retry}>Try again</button>`:h}
    </div>`}render(){return d`<div class="viewer" tabindex="-1" @keydown=${this.onKeydown}></div>
      ${this.renderCover()}`}};V.styles=_`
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
  `;$e([v()],V.prototype,"src",2);$e([v()],V.prototype,"name",2);$e([x()],V.prototype,"status",2);$e([x()],V.prototype,"incomplete",2);$e([ft(".viewer")],V.prototype,"container",2);V=$e([A("ld-model-viewer")],V);function Xl(s){return(s.fileType??"").toLowerCase().includes("pdf")||/\.pdf$/i.test(s.name)}function Di(s){const e=Ue();return d`<div class="hero hero-icon">
    <img
      src=${Ue(s.name)}
      alt=${s.name}
      @error=${t=>{const o=t.target;o.src!==e&&(o.src=e)}}
    />
  </div>`}function _o(s){const{imageUrl:e,iconUrl:t}=gt(ns(s),{});return e?d`${Ul(s.uuid,d`<img
      class="hero"
      src=${X(e,s)}
      alt=${s.name}
      draggable="false"
      @error=${o=>{const i=o.target;i.classList.contains("icon-fallback")||(i.classList.add("icon-fallback"),i.src=t)}}
    />`)}`:Di(s)}function Zl(s,e){const t=s.cdnUrl;if(!t)return Di(s);switch(s.type){case"image":return d`<img
        class="hero"
        src=${X(N(gt(ns(s),{}).imageUrl||t,{w:e.stage.hiRes?3200:1600,q:"auto"}),s)}
        alt=${s.name}
        draggable="false"
        @load=${e.stage.loaded}
        @error=${e.stage.loaded}
        @click=${e.stage.onImageClick}
        @pointerdown=${e.stage.onPointerDown}
        @pointermove=${e.stage.onPointerMove}
        @pointerup=${e.stage.onPointerEnd}
        @pointercancel=${e.stage.onPointerEnd}
      />`;case"video":return d`<video
        class="hero"
        src=${X(t,s)}
        controls
        playsinline
        preload="metadata"
        @loadedmetadata=${e.stage.loaded}
        @error=${e.stage.loaded}
      ></video>`;case"audio":return d`<div class="hero hero-audio">
        <audio src=${X(t,s)} controls preload="metadata"></audio>
      </div>`;case"model":return d`<ld-model-viewer
        class="hero"
        .src=${X(t,s)}
        .name=${s.name}
      ></ld-model-viewer>`;case"document":return Xl(s)?d`<iframe class="hero" src=${X(t,s)} title=${s.name}></iframe>`:_o(s);default:return _o(s)}}var Ql=Object.defineProperty,Jl=Object.getOwnPropertyDescriptor,Ct=(s,e,t,o)=>{for(var i=o>1?void 0:o?Jl(e,t):e,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=(o?n(e,t,i):n(i))||i);return o&&i&&Ql(e,t,i),i};const ed=1500,Co={idle:"Copy file name",copied:"Copied",failed:"Could not copy the file name"};let we=class extends ${constructor(){super(...arguments),this.name="",this.result="idle",this.announced="",this.onClick=async s=>{var o;s.stopPropagation();const{name:e}=this;let t="copied";try{await navigator.clipboard.writeText(e)}catch{t="failed"}this.name!==e||!this.isConnected||(clearTimeout(this.timer),this.result=t,this.announced=Co[t],this.timer=setTimeout(()=>{var i;this.reset(),this.matches(":hover")||(i=this.tip)==null||i.hide()},ed),await this.updateComplete,(o=this.tip)==null||o.show())},this.onKeydown=s=>{(s.key==="Enter"||s.key===" ")&&s.stopPropagation()}}disconnectedCallback(){super.disconnectedCallback(),this.reset()}willUpdate(s){s.has("name")&&this.reset()}reset(){clearTimeout(this.timer),this.result="idle",this.announced=""}get tip(){return this.renderRoot.querySelector("sfx-tooltip")}render(){const s=this.result==="copied";return d`<sfx-tooltip text=${Co[this.result]} floating
        ><button
          type="button"
          class=${this.result}
          aria-label="Copy file name"
          @click=${this.onClick}
          @dblclick=${e=>e.stopPropagation()}
          @keydown=${this.onKeydown}
        >
          <sfx-icon name=${s?"check":"copy"} .size=${16}></sfx-icon></button></sfx-tooltip
      ><span class="status" role="status">${this.announced}</span>`}};we.styles=_`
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
  `;Ct([v()],we.prototype,"name",2);Ct([x()],we.prototype,"result",2);Ct([x()],we.prototype,"announced",2);we=Ct([A("ld-copy-name")],we);const So=(s,e,t)=>d`<sfx-tooltip text=${s} placement="bottom" floating
    ><button class="ghost icon" aria-label=${s} @click=${t}>
      <sfx-icon name=${e} .size=${16}></sfx-icon></button
  ></sfx-tooltip>`;function td(s,e){const{features:t,actions:o,state:i,stage:r}=s,n=i.favourites.has(e.uuid),l=n?"Remove from favourites":"Add to favourites",a=u=>Ga(i,e.uuid,u)?D:void 0,c=[];return t.rename&&c.push({icon:"pencil",label:"Rename",deniedReason:a("FILE_RENAME"),run:()=>o.renameAsset(e)}),t.move&&c.push({icon:"move",label:"Move",deniedReason:a("FILE_MOVE"),run:()=>o.moveAssets([e.uuid])}),t.delete&&c.push({icon:"trash",label:"Delete",danger:!0,deniedReason:a("FILE_DELETE"),run:()=>o.deleteAssets([e.uuid])}),d`<header class="lb-bar">
    <div class="lb-name">
      ${bi(s,e.uuid,"preview")?xi(s):d`<span class="title" data-tip-cut>${e.name}</span>
            <ld-copy-name .name=${e.name}></ld-copy-name>`}
    </div>
    <div class="lb-actions" role="group" aria-label="File actions">
      ${t.favourites?d`<sfx-tooltip text=${l} placement="bottom" floating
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
      ${c.length?mi(c,"More actions"):h}
    </div>
    <div class="lb-window">
      ${r.canFullscreen?So("Fullscreen","fullscreen",()=>r.enterFullscreen()):h}
      ${So("Close","close",()=>o.closePreview())}
    </div>
  </header>`}function sd({actions:s,copiedUrlOf:e},t){if(!t.cdnUrl)return h;const o=e===t.uuid;return d`<div class="lb-footer">
    <button class="btn" @click=${()=>s.copyUrl(t)}>
      <sfx-icon name=${o?"check":"link"} .size=${16}></sfx-icon>
      ${o?"Copied":"Copy link"}
    </button>
    <div class="split-btn">
      <button class="btn primary" @click=${()=>s.download(t)}>
        <sfx-icon name="download" .size=${16}></sfx-icon> Download
      </button>
      ${t.type==="image"?d`<sfx-tooltip text="Download options" floating
            ><button
              class="btn primary split-more"
              aria-label="Download options"
              @click=${()=>s.openDownloadOptions(t)}
            >
              <sfx-icon name="chevron-down" .size=${16}></sfx-icon></button
          ></sfx-tooltip>`:h}
    </div>
  </div>`}function od(s){return d`<div class="lb-zoom" role="group" aria-label="Zoom">
    <button
      aria-label="Zoom out"
      aria-disabled=${String(!s.canZoomOut)}
      @click=${()=>s.zoomOut()}
    >
      −
    </button>
    <span class="pct" aria-live="polite">${Math.round(s.zoom*100)}%</span>
    <button
      aria-label="Zoom in"
      aria-disabled=${String(!s.canZoomIn)}
      @click=${()=>s.zoomIn()}
    >
      +
    </button>
  </div>`}function id(s){const e=s.previewAsset;if(!e)return h;const{actions:t,state:o,stage:i,previewResize:r}=s,n=o.assets,l=n.findIndex(p=>p.uuid===e.uuid),a=l>0?n[l-1]:null,c=l>=0&&l<n.length-1?n[l+1]:null,u=[{label:"File name",value:e.name},{label:"Type",value:fs(e)},{label:"Size",value:mt(e.size)},{label:"Dimensions",value:ii(e.width,e.height)},{label:"Folder",value:pi(s.store.root,e.folder||"/")},{label:"Created",value:it(e.createdAt)},{label:"Modified",value:it(e.modifiedAt)}];return d`<div
    class="lightbox"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    aria-label=${e.name}
    @click=${p=>p.target===p.currentTarget&&t.closePreview()}
  >
    ${td(s,e)}
    <div
      class="lb-stage ${e.type==="image"?"zoomable":""} ${i.canZoomOut?"zoomed":""}"
      tabindex="-1"
      @click=${p=>p.target===p.currentTarget&&!i.fullscreen&&t.closePreview()}
    >
      ${a||i.fullscreen?d`<sfx-tooltip class="lb-nav prev" text="Previous (←)" floating
            ><button
              aria-label="Previous"
              aria-disabled=${String(!a)}
              @click=${()=>a&&t.openPreview(a)}
            >
              <sfx-icon name="chevron-left" .size=${16}></sfx-icon></button
          ></sfx-tooltip>`:h}
      ${Zl(e,s)}
      ${c||i.fullscreen?d`<sfx-tooltip class="lb-nav next" text="Next (→)" floating
            ><button
              aria-label="Next"
              aria-disabled=${String(!c)}
              @click=${()=>c&&t.openPreview(c)}
            >
              <sfx-icon name="chevron-right" .size=${16}></sfx-icon></button
          ></sfx-tooltip>`:h}
      ${i.loading?d`<div class="lb-loading" role="status" aria-label="Loading preview">
            <sfx-spinner .size=${24}></sfx-spinner>
          </div>`:h}
      ${e.type==="image"&&e.cdnUrl?od(i):h}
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
        <sfx-asset-info collapsible .heading=${"File info"} .rows=${u}></sfx-asset-info>
      </div>
      ${sd(s,e)}
    </aside>
  </div>`}const rd=6e3,nd={error:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",success:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"};function ad(s,{onClose:e,onHold:t,onRelease:o}){return s?d`<div
    class="toast ${s.kind}"
    role=${s.kind==="error"?"alert":"status"}
    @pointerenter=${t}
    @pointerleave=${o}
  >
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fill-rule="evenodd" clip-rule="evenodd" d=${nd[s.kind]} />
    </svg>
    <span>${s.text}</span>
    <button aria-label="Close message" @click=${e}>
      <sfx-icon name="close" .size=${12}></sfx-icon>
    </button>
  </div>`:h}function ld(){return d`<span slot="icon" class="dialog-icon danger" aria-hidden="true">
    <svg width="24" height="29" viewBox="0 0 41 50" fill="currentColor">
      <path
        d="M36.53 6.1H28.05V4.63C28.05 2.07 25.98 0 23.42 0H16.82C14.27 0 12.2 2.07 12.2 4.63V6.1H3.91C1.75 6.1 0 7.85 0 10V13.09C0 13.94.69 14.63 1.54 14.63H38.7C39.55 14.63 40.24 13.94 40.24 13.09V10C40.45 7.86 38.68 6 36.53 6.1ZM15.85 7.32V5C15.93 4.17 16.7 3.56 17.53 3.67H23.7C24.52 3.45 25.24 4.17 25.61 5V7.32H15.85Z"
      />
      <path
        d="M38 17.58L36.78 45.58C36.67 48.04 34.64 49.98 32.18 49.98H8.85C6.39 49.98 4.36 48.04 4.25 45.58L3 17.58C2.99 17.3 3.22 17.07 3.51 17.07H37.48C37.77 17.05 38.01 17.29 38 17.58Z"
      />
    </svg>
  </span>`}function dd(s,e){var a;const t=new Map(e.map(c=>[c.uuid,c])),o=s.map(c=>t.get(c)),i=o.map(c=>c==null?void 0:c.size),r=i.every(c=>c!=null)?i.reduce((c,u)=>c+u,0):null,n=s.length===1,l=n?((a=o[0])==null?void 0:a.name)??"this asset":"these assets";return{title:n?"Delete asset":`Delete ${s.length} assets`,size:r==null?"":`${n?"Asset":"Total"} size — ${mt(r)}`,question:`Are you sure you want to delete ${l}?`}}const cd=/^API error: (\d{3})/,hd="ERR_UNAUTHORIZED";function ud(s,e){var r;const t=e instanceof Error?e.message:String(e),o=Number((r=cd.exec(t))==null?void 0:r[1]);if(e instanceof Vo&&e.code===hd||o===403)return"You don’t have permission to do this.";if(o===401)return"Your session has ended. Reload the page.";if(/^(create|rename) /.test(s)){if(o===409||/already (exists|in use|taken)/i.test(t))return"This name is already taken.";if(o===400)return"Try another name."}return o===404?"It may have been moved or deleted.":e instanceof TypeError||/timed out|failed to fetch|network/i.test(t)?"Check your connection and try again.":"Try again."}const Me=(s,e)=>`Couldn’t ${s}. ${ud(s,e)}`,Eo=s=>s===1?"file":"files",Zt="checking",pd=72,Le=(s,e)=>`${s} ${e}${s===1?"":"s"}`;function Nt({titles:s,hiddenCount:e}){return s.length?e?`${s.join(", ")} and ${Le(e,"other portal")}`:s.join(", "):Le(e,"portal")}const Ao=(s,e,t)=>d`<li class="usage-row">
    ${s}
    <span class="usage-text">
      <strong data-tip-cut>${e}</strong>
      <span class="usage-portals" data-tip-cut>${t}</span>
    </span>
  </li>`;function fd(s,e,t=0){if(!s)return h;if(s.status===Zt)return d`<p class="usage-note usage-note--muted" role="status">Checking portals…</p>`;if(s.status===F.FAILED)return d`<p class="usage-note usage-note--muted" role="status">
      Couldn’t check whether portals use this. Deleting may break them.
    </p>`;if(s.status!==F.IN_USE||!s.impact)return h;const{files:o,folders:i,portalCount:r}=s.impact,n=o.length+i.reduce((u,p)=>u+p.fileCount,0),l=t===1&&o.length===1,a=`Deleting will break ${r===1?"this portal":"these portals"}.`,c=l?`This asset is used in ${Nt(o[0].portals)}.`:`${t?`${n} of ${Le(t,"asset")}`:Le(n,"asset")} ${n===1?"is":"are"} used in ${r===1?"a portal":"portals"}.`;return d`<div class="usage-note usage-note--warning" role="alert">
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
          ${o.map(u=>{const p=e(u.uuid);return Ao(p?gs(p,pd,"usage-thumb"):h,(p==null?void 0:p.name)??u.uuid,Nt(u.portals))})}
          ${i.map(u=>Ao(d`<sfx-icon class="usage-folder" name="folder" .size=${24}></sfx-icon>`,`${Le(u.fileCount,"asset")} in ${u.path}`,Nt(u.portals)))}
        </ul>`}
  </div>`}function gd(){return d`<span slot="icon" class="dialog-icon" aria-hidden="true">
    <svg width="29" height="29" viewBox="0 0 50 40" fill="currentColor">
      <path
        d="M20.8075 6.12799L20.9251 6.46185H21.2791H48.952C49.0277 6.46185 49.1633 6.51196 49.2975 6.66424C49.4277 6.81215 49.5002 6.99595 49.5002 7.15199V38.8099C49.5002 39.2755 49.1731 39.5 48.952 39.5H1.04846C0.827416 39.5 0.500244 39.2755 0.500244 38.8099V1.20126C0.500244 1.04522 0.572761 0.861418 0.70303 0.713512C0.83715 0.561232 0.972795 0.511119 1.04846 0.511119H16.6669C16.7358 0.511119 16.8058 0.508717 16.8771 0.506267C17.2044 0.495027 17.5618 0.482754 17.9896 0.696438C18.4932 0.948047 19.1593 1.56592 19.7611 3.15792L20.8075 6.12799ZM35.2576 23.6933L35.2698 23.6813L35.2811 23.6684C35.6031 23.3028 35.7204 22.8055 35.7204 22.2668C35.7204 21.9235 35.5814 21.4442 35.2811 21.1033L35.2698 21.0904L35.2576 21.0784L27.1224 13.0259C26.9535 12.7712 26.7033 12.5859 26.4025 12.5128C26.0788 12.434 25.7394 12.495 25.4347 12.6679C24.8615 12.9933 24.5527 13.515 24.5527 14.1738V18.3154H15.8283C14.8361 18.3154 14.2801 19.2305 14.2801 20.0056V24.6471C14.2801 25.6096 15.0012 26.3373 15.8283 26.3373H24.5527V30.4788C24.5527 30.8225 24.6643 31.1494 24.8223 31.4086C24.9627 31.6388 25.1714 31.866 25.4349 31.9882C25.6673 32.1471 25.9489 32.2361 26.2461 32.212C26.5663 32.186 26.8608 32.0322 27.0925 31.7754L35.2576 23.6933Z"
      />
    </svg>
  </span>`}const Mo=14;function Li(s,e,t,o){const{state:i,store:r}=s,n=e.path,l=i.expandedFolders.has(n),a=i.treeChildren[n],c=!!o.sourcePath&&(n===o.sourcePath||n.startsWith(o.sourcePath+"/"));return d`<div role="group">
    <div
      class="tree-row"
      role="treeitem"
      aria-expanded=${l?"true":"false"}
      aria-current=${o.selected===n?"true":"false"}
      aria-disabled=${c?"true":"false"}
      style="padding-left:${t*Mo}px${c?";opacity:0.45":""}"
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
        @keydown=${q(()=>!c&&o.onSelect(n))}
      >
        <sfx-icon name="folder" .size=${16}></sfx-icon><span class="truncate">${e.name}</span>
      </div>
    </div>
    ${l?a!=null&&a.length?j(a,u=>u.path,u=>Li(s,u,t+1,o)):a?d`<div class="tree-empty" style="padding-left:${(t+1)*Mo}px">
              No subfolders
            </div>`:h:h}
  </div>`}function md(s,e){const{root:t}=s.store,o=s.state.treeChildren[t]??[];return d`<sfx-dialog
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
    ${gd()}
    <div class="picker-body">
      <div role="tree">
        <div
          class="tree-row"
          role="treeitem"
          aria-current=${e.selected===t?"true":"false"}
          style="padding-left:0"
        >
          <span class="tree-spacer"></span>
          <div
            class="tree-label"
            role="button"
            tabindex="0"
            @click=${()=>e.onSelect(t)}
            @keydown=${q(()=>e.onSelect(t))}
          >
            <sfx-icon name="folder" .size=${16}></sfx-icon
            ><span class="truncate">${$t(t)}</span>
          </div>
        </div>
        ${j(o,i=>i.path,i=>Li(s,i,1,e))}
      </div>
    </div>
    <div class="dest">
      Destination:
      <strong data-tip-cut>${Ya(t,e.selected)}</strong>
    </div>
    <p class="dest-denied" role="status">
      ${e.denied?"You don’t have permission to move anything into this folder":h}
    </p>
  </sfx-dialog>`}var vd=Object.defineProperty,S=(s,e,t,o)=>{for(var i=void 0,r=s.length-1,n;r>=0;r--)(n=s[r])&&(i=n(e,t,i)||i);return i&&vd(e,t,i),i};const bd=10*6e4;var ne;const C=(ne=class extends ${constructor(){super(...arguments),this.store=new Ie(void 0),this.controller=new Pa(this,this.store),this.marquee=new us(this,{queryCards:e=>Array.from(e.querySelectorAll("[data-uuid]")).filter(t=>t.dataset.uuid).map(t=>({uuid:t.dataset.uuid,el:t})),getSelection:e=>e.shiftKey||e.metaKey||e.ctrlKey?this.store.getState().selection:[],setSelection:e=>this.store.setSelection(e)}),this.stage=new Na(this),this.layout=new Fa(this,()=>this.sidebarResize.width),this.sidebarResize=new to(this,{cssVar:"--sfx-ld-sidebar-w",storageKey:"sfx-ld-sidebar-w",min:180,max:480,initial:240,handle:"right",onChange:()=>this.layout.measure()}),this.previewResize=new to(this,{cssVar:"--sfx-ld-preview-w",min:360,max:()=>Math.min(768,window.innerWidth-400),initial:460,handle:"left"}),this.tips=new Ia(this),this.initToken=0,this.previewAsset=null,this.mobileNavOpen=!1,this.closedSections=new Set,this.uploadOpen=!1,this.uploadFolder="/",this.uploadDone=!1,this.uploadRunning=!1,this.failedUploads=new Set,this.uploaderError=null,this.toast=null,this.initError=null,this.firstLoadDone=!1,this.listedPlace="",this.dialog=null,this.deleteUsage=null,this.deletingCount=0,this.usageChecker=null,this.usageCheckAbort=null,this.movePicker=null,this.pickerPath="/",this.renaming=null,this.downloadAsset=null,this.dl={format:"jpeg",quality:"excellent",width:0,height:0,lock:!0,sizePreset:"original"},this.downloadCopied=!1,this.copiedUrlOf=null,this.prevFocus=null,this.previewOpener=null,this.debouncedSearch=ri(e=>this.store.setSearch(e),250),this.infiniteScroll=new Ha(this,()=>void this.store.loadMore()),this.onKeydown=e=>{if(this.previewAsset&&!this.dialog&&!this.movePicker&&!this.downloadAsset&&!this.uploadOpen&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){this.navigatePreview(e.key==="ArrowRight"?1:-1);return}e.key==="Escape"&&(this.closeRowMenus()||(this.dialog?this.closeDialog(null):this.movePicker?this.closeMove():this.downloadAsset?this.closeDownload():this.uploadOpen&&this.uploaderError?this.closeUpload():this.previewAsset?this.closePreview():this.layout.current.narrow&&this.mobileNavOpen&&(this.mobileNavOpen=!1)))},this.onClick=e=>{this.closeRowMenus(e.composedPath())},this.onScrollClose=()=>{this.renderRoot.querySelectorAll("details.row-menu[open]").forEach(e=>e.open=!1)},this.displaySigning=Gr(),this.containerCdn=null}navigatePreview(e){const t=this.store.getState().assets,o=t.findIndex(r=>{var n;return r.uuid===((n=this.previewAsset)==null?void 0:n.uuid)}),i=o>=0?t[o+e]:void 0;i&&(this.closeRowMenus(),this.openPreview(i))}closeRowMenus(e=[]){let t=!1;return this.renderRoot.querySelectorAll("details.row-menu[open]").forEach(o=>{var i;if(!e.includes(o)){const r=o.contains(this.renderRoot.activeElement);o.open=!1,r&&((i=o.querySelector("summary"))==null||i.focus({preventScroll:!0})),t=!0}}),t}keyboardFocus(){const e=this.renderRoot.activeElement;return e!=null&&e.matches(":focus-visible")?e:null}captureFocus(){this.prevFocus=this.renderRoot.activeElement}restoreFocus(){var t,o;const e=this.prevFocus;this.prevFocus=null,(t=e==null?void 0:e.focus)==null||t.call(e),this.previewAsset&&!this.renderRoot.activeElement&&((o=this.renderRoot.querySelector(".lightbox"))==null||o.focus({preventScroll:!0}))}closeMove(){this.movePicker=null,this.restoreFocus()}get features(){var o,i;const e={...ja,...((o=this.config)==null?void 0:o.features)??{}},t=!!((i=this.config)!=null&&i.uploader)||!!customElements.get("sfx-uploader");return{...e,upload:e.upload&&t}}connectedCallback(){super.connectedCallback(),this.displaySigning.connect(),this.addEventListener("keydown",this.onKeydown),this.addEventListener("click",this.onClick),this.renderRoot.addEventListener("scroll",this.onScrollClose,!0),window.addEventListener("scroll",this.onScrollClose,!0),customElements.whenDefined("sfx-uploader").then(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.displaySigning.disconnect(),this.removeEventListener("keydown",this.onKeydown),this.removeEventListener("click",this.onClick),this.renderRoot.removeEventListener("scroll",this.onScrollClose,!0),window.removeEventListener("scroll",this.onScrollClose,!0),this.infiniteScroll.disconnect(),this.debouncedSearch.cancel(),this.store.dispose(),clearTimeout(this.toastTimer),clearTimeout(this.copiedTimer),this.toast=null,this.copiedUrlOf=null}willUpdate(e){this.firstLoadDone&&this.loadPermissions(),this.controller.state.loading||(this.listedPlace=this.place()),e.has("previewAsset")&&(this.stage.show(this.previewAsset),e.get("previewAsset")||this.previewResize.reset())}loadPermissions(){const{upload:e,createFolder:t,rename:o,move:i,delete:r}=this.features;if(!(e||t||o||i||r))return;const n=[this.store.currentFolderPath,...gi(this.store.getState())];this.movePicker&&n.push(this.pickerPath);for(const l of n)this.store.loadFolderPermissions(l);this.previewAsset&&this.store.loadFilePermissions(this.previewAsset.uuid)}updated(e){e.has("previewAsset")&&this.syncPreviewFocus(!e.get("previewAsset")),e.has("config")&&this.config&&this.init(),this.updateScrollObserver();const t=this.renderRoot.querySelector(".content");t&&this.marquee.attach(t)}updateScrollObserver(){if(typeof IntersectionObserver>"u")return;const e=this.renderRoot.querySelector(".content"),t=this.renderRoot.querySelector(".scroll-sentinel");if(!e||!t){this.infiniteScroll.disconnect();return}this.infiniteScroll.observe(t,e,"600px")}async init(){var o,i,r;if(!this.config)return;const e=++this.initToken,t=this.displaySigning.start();this.containerCdn=null,this.initError=null,this.firstLoadDone=!1;try{const n=await ss.create(this.config.auth,this.config.apiDomain);if(e!==this.initToken)return;const l=Ht(this.config.auth),a={containerToken:l.container,secretKey:l.mode==="sass-key"?()=>n.authKey:null};this.displaySigning.set(t,a),this.usageChecker=Vn({client:n,container:l.container,baseUrl:(o=this.config.portals)==null?void 0:o.baseUrl});const c=await n.get("/public/settings").catch(()=>null);if(e!==this.initToken)return;const u=Hr((r=(i=c==null?void 0:c.settings)==null?void 0:i.hostnames)==null?void 0:r.cdn);u&&(this.displaySigning.set(t,{...a,containerCdn:u}),Nr(u)||(this.containerCdn=u)),this.store.dispose(),this.store=new Ie(n,{rootFolder:this.config.rootFolder,favourites:this.config.favourites??new gn,onScopeChange:p=>{this.mobileNavOpen=!1,this.toast=null,p.type==="folder"&&this.emit("folder-open",{path:p.value??this.store.root})}}),this.controller.setStore(this.store),await this.store.init(),e===this.initToken&&(this.firstLoadDone=!0)}catch(n){if(e!==this.initToken)return;console.error("[light-dam]",n),this.initError=Me("open the library",n),this.requestUpdate()}}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}async run(e,t){this.toast=null;try{await t}catch(o){console.error("[light-dam]",o),this.showToast(Me(e,o))}}showToast(e,t="error",o=!1){this.toast={text:e,kind:t,stays:o},this.startToastTimer()}startToastTimer(){var e;clearTimeout(this.toastTimer),(e=this.toast)!=null&&e.stays||(this.toastTimer=setTimeout(()=>this.toast=null,rd))}promptDialog(e,t="",o={}){return this.captureFocus(),new Promise(i=>{this.dialogResolve=i,this.dialog={kind:"prompt",title:e,value:t,placeholder:o.placeholder,confirmLabel:o.confirmLabel??"OK"}})}confirmDialog(e,t,o={}){return this.captureFocus(),new Promise(i=>{this.dialogResolve=r=>i(r!==null),this.dialog={kind:"confirm",title:e,message:t,confirmLabel:o.confirmLabel??"Confirm",danger:o.danger,question:o.question}})}startUsageCheck(e){this.deletingCount=e.files.length;const t=this.usageChecker;if(!t)return;const o=new AbortController;this.usageCheckAbort=o,this.deleteUsage={status:Zt},t.check(e,o.signal).then(i=>{this.usageCheckAbort===o&&(this.deleteUsage=i)})}stopUsageCheck(){var e;(e=this.usageCheckAbort)==null||e.abort(),this.usageCheckAbort=null,this.deleteUsage=null}closeDialog(e){this.dialog=null,this.stopUsageCheck();const t=this.dialogResolve;this.dialogResolve=void 0,this.restoreFocus(),t==null||t(e)}syncPreviewFocus(e){const t=this.renderRoot,o=t.querySelector(".lightbox");if(!o){const i=this.previewOpener;this.previewOpener=null,i!=null&&i.isConnected&&!t.activeElement&&i.focus({preventScroll:!0});return}e&&(this.previewOpener=this.keyboardFocus()),!(this.dialog||this.movePicker||this.downloadAsset)&&(o.contains(t.activeElement)||o.focus({preventScroll:!0}))}openPreview(e){this.previewAsset=e,this.emit("asset-select",{asset:e})}closePreview(){this.previewAsset=null}validFolderName(e){if(!e)return!1;const t=ho("",e,!1);return t&&this.showToast(t),!t}toggleSection(e){const t=new Set(this.closedSections);t.delete(e)||t.add(e),this.closedSections=t}async newFolder(){const e=await this.promptDialog("New folder","",{placeholder:"Folder name",confirmLabel:"Create"});this.validFolderName(e)&&(this.closedSections.has("folders")&&this.toggleSection("folders"),this.run("create the folder",this.store.createFolder(e)))}renameAsset(e){this.renaming={uuid:e.uuid,place:"preview",name:e.name}}renameFolder(e,t,o){const i=this.keyboardFocus()!==null;this.renaming={uuid:e,place:o,name:t,byKeyboard:i}}cancelRename(){const e=this.renaming;this.renaming=null,e&&this.focusRenamed(e)}async commitRename(e,t=!1){const o=this.renaming;if(!o||o.saving)return;const i=e.trim();if(!i||i===o.name)return this.cancelRename();const r=o.place==="preview",n=ho(o.name,i,r);if(n){t?(this.renaming=null,this.showToast(n)):this.renaming={...o,error:n};return}const l={...o,error:void 0,saving:!0};this.renaming=l,r?await this.saveAssetName(o.uuid,i):await this.run("rename the folder",this.store.renameFolderById(o.uuid,i)),this.renaming===l&&(this.renaming=null,await this.focusRenamed(o))}async focusRenamed({uuid:e,place:t,byKeyboard:o}){var n;if(t!=="preview"&&!o)return;await this.updateComplete;const i=this.renderRoot;if(i.activeElement)return;const r=t==="preview"?".lightbox":`[data-renamed="${t}:${e}"]`;(n=i.querySelector(r))==null||n.focus({preventScroll:!0})}async saveAssetName(e,t){var o;if(await this.run("rename the file",this.store.renameAsset(e,t)),((o=this.previewAsset)==null?void 0:o.uuid)===e){const i=this.store.getState().assets.find(r=>r.uuid===e);i?this.previewAsset=i:this.closePreview()}}async deleteAssets(e){const t=e.length;if(!t)return;this.startUsageCheck({files:e.map(l=>({uuid:l})),folders:[]});const{title:o,size:i,question:r}=dd(e,this.store.getState().assets);await this.confirmDialog(o,i,{confirmLabel:"Delete",danger:!0,question:r})&&(this.closePreview(),this.run(`delete the ${Eo(t)}`,this.store.deleteAssets(e)))}moveAssets(e){e.length&&(this.captureFocus(),this.pickerPath=this.store.currentFolderPath,this.movePicker={kind:"assets",uuids:e},this.revealInPicker(this.pickerPath))}async revealInPicker(e){const{root:t}=this.store,o=ps(t,e);for(let l=1;l<o.length;l++){const a=Vt(t,o.slice(0,l));this.store.getState().expandedFolders.has(a)||await this.store.toggleFolder(a)}if(await this.updateComplete,this.pickerPath!==e)return;const i=this.renderRoot.querySelector(".picker-body"),r=i==null?void 0:i.querySelector('[aria-current="true"]');if(!i||!r)return;const n=r.getBoundingClientRect().top-i.getBoundingClientRect().top;i.scrollTop+=n-(i.clientHeight-r.offsetHeight)/2}moveFolder(e,t){this.captureFocus(),this.pickerPath=this.store.root,this.movePicker={kind:"folder",uuid:e,name:t}}confirmMove(){const e=this.movePicker,t=this.pickerPath;if(e){if(e.kind==="folder"){const o=this.store.findFolderPath(e.uuid);if(o&&(t===o||t.startsWith(o+"/"))){this.showToast("Can’t move a folder into itself.");return}}this.closeMove(),e.kind==="assets"?(this.closePreview(),this.run(`move the ${Eo(e.uuids.length)}`,this.store.moveAssets(e.uuids,t))):this.run("move the folder",this.store.moveFolderById(e.uuid,t))}}async deleteFolder(e,t){const o=this.store.findFolderPath(e);o?this.startUsageCheck({files:[],folders:[{uuid:e,path:o}]}):this.usageChecker&&(this.deleteUsage={status:F.FAILED}),await this.confirmDialog(`Delete folder "${t}"?`,"Its contents will be removed.",{confirmLabel:"Delete",danger:!0})&&this.run("delete the folder",this.store.deleteFolderById(e))}download(e){e.cdnUrl&&this.triggerDownload(N(e.cdnUrl,{download:1}))}triggerDownload(e){const t=document.createElement("iframe");t.style.display="none",t.src=e,t.addEventListener("load",()=>{t.contentDocument||(t.remove(),this.showToast("Couldn’t download the file. Try again."))}),document.body.append(t),window.setTimeout(()=>t.remove(),bd)}async copyUrl(e){!e.cdnUrl||!await this.copyText(e.cdnUrl,"Link copied")||(this.copiedUrlOf=e.uuid,clearTimeout(this.copiedTimer),this.copiedTimer=setTimeout(()=>this.copiedUrlOf=null,2e3))}async copyText(e,t){try{if(!navigator.clipboard)throw new Error("clipboard unavailable");return await navigator.clipboard.writeText(e),this.showToast(t,"success"),!0}catch{return this.showToast(`Copy unavailable — link: ${e}`,"error",!0),!1}}static canTransform(e){return e.type==="image"&&(e.fileType??"").toLowerCase().indexOf("svg")===-1}openDownloadOptions(e){if(!e.cdnUrl||!ne.canTransform(e)){this.download(e);return}this.captureFocus();const t=(e.name.split(".").pop()??"").toLowerCase(),o=t==="png"||t==="webp"||t==="gif"?t:"jpeg";this.dl={format:o,quality:"excellent",width:e.width??0,height:e.height??0,lock:!0,sizePreset:"original"},this.downloadCopied=!1,this.downloadAsset=e}closeDownload(){this.downloadAsset=null,this.restoreFocus()}setDl(e){this.dl={...this.dl,...e},this.downloadCopied=!1}setDlDimension(e,t){if(!Number.isFinite(t)||t<0)return;if(!t&&this.dl.lock)return this.applyResizePreset("original");const o=this.downloadAsset,i=(o==null?void 0:o.width)??0,r=(o==null?void 0:o.height)??0;if(this.dl.lock&&i&&r){const n=i/r,l=Math.round(e==="width"?t/n:t*n);this.setDl({[e]:t,[e==="width"?"height":"width"]:l,sizePreset:null})}else this.setDl({[e]:t,sizePreset:null})}applyResizePreset(e){const t=this.downloadAsset,o=(t==null?void 0:t.width)??0,i=(t==null?void 0:t.height)??0;if(e==="original"||!o||!i){this.setDl({width:o,height:i,sizePreset:e});return}const r=vn[e],n=Math.min(1,r/Math.max(o,i));this.setDl({width:Math.round(o*n),height:Math.round(i*n),sizePreset:e})}transformOpts(){const e=this.downloadAsset,{format:t,quality:o,width:i,height:r}=this.dl,n=i!==(e.width??0)||r!==(e.height??0);return{format:t,quality:mn[o],width:n&&i||void 0,height:n&&r||void 0}}outputUrl(e,t){const o={containerToken:this.config?Ht(this.config.auth).container:null,containerCdn:this.containerCdn};return jr(N(is(e,o),xn(t)),o)}downloadTransformed(){const e=this.downloadAsset;e!=null&&e.cdnUrl&&this.triggerDownload(this.outputUrl(e.cdnUrl,{...this.transformOpts(),downloadAs:e.name}))}async copyEmbedLink(){const e=this.downloadAsset;if(!(e!=null&&e.cdnUrl))return;await this.copyText(this.outputUrl(e.cdnUrl,this.transformOpts()),"Link copied")&&(this.downloadCopied=!0)}toggleFavourite(e){this.store.toggleFavourite(e.uuid)}searchInput(e){this.debouncedSearch(e.trim())}clearSearch(){var t;this.debouncedSearch.cancel();const e=(t=this.shadowRoot)==null?void 0:t.querySelector(".search input");e&&(e.value="",e.focus()),this.store.getState().searchQuery&&this.store.setSearch("")}toggleMobileNav(){this.mobileNavOpen=!this.mobileNavOpen}openUpload(){this.openUploadFlow()}closeUpload(){const e=this.renderRoot.querySelector("sfx-uploader");e?e.close():this.onUploadClosed(!0)}onUploadClosed(e=this.focusIsInUploader()){this.uploadOpen=!1,this.uploadRunning=!1,this.failedUploads.clear(),this.uploaderError=null,e?this.restoreFocus():this.prevFocus=null}focusIsInUploader(){var t;const e=this.renderRoot.activeElement;return e?e.localName==="sfx-uploader":!!((t=document.activeElement)!=null&&t.closest("[data-sfx-upload-float]"))}async openUploadFlow(){var t,o;if(this.captureFocus(),this.uploaderError=null,(!this.uploadOpen||this.uploadDone)&&(this.uploadFolder=this.store.currentFolderPath),this.uploadDone=!1,!customElements.get("sfx-uploader"))try{if(await((o=(t=this.config)==null?void 0:t.uploader)==null?void 0:o.call(t)),!customElements.get("sfx-uploader"))throw new Error("<sfx-uploader> is not registered")}catch(i){console.error("[light-dam]",i),this.uploaderError=Me("open the upload window",i),this.uploadOpen=!0;return}this.uploadOpen=!0,await this.updateComplete;const e=this.renderRoot.querySelector("sfx-uploader");e==null||e.open()}uploaderConfig(){const e=this.config,t=this.uploadFolder,o=this.uploaderConfigCache;if((o==null?void 0:o.source)===e&&o.folder===t)return o.value;const i={auth:e.auth,apiDomain:e.apiDomain,targetFolder:t,showTargetFolder:!0,mode:"modal",minimizeOnUpload:!0};return this.uploaderConfigCache={source:e,folder:t,value:i},i}onUploadStarted(){this.uploadRunning=!0,this.uploadDone=!1}onUploadAllComplete(e){var t,o;this.uploadRunning=!1,this.failedUploads=new Set((o=(t=e.detail)==null?void 0:t.failed)==null?void 0:o.map(i=>i.id)),this.releaseUploadFolder(),this.refreshAfterUpload()}onFileUploaded(e){this.failedUploads.delete(e.detail.file.id)&&(this.releaseUploadFolder(),this.refreshAfterUpload())}onUploadFileRemoved(e){this.failedUploads.delete(e.detail.file.id)&&this.releaseUploadFolder()}onUploadCancel(){this.uploadRunning&&(this.uploadRunning=!1,this.failedUploads.clear(),this.releaseUploadFolder(),this.refreshAfterUpload())}releaseUploadFolder(){this.uploadDone=!this.uploadRunning&&!this.failedUploads.size}refreshAfterUpload(){this.store.load(),this.store.refreshCountsSoon()}place(){const{type:e,value:t}=this.controller.state.scope;return`${e}:${Kt(t??"")}`}listCtx(e){return!e.state.loading||this.listedPlace===this.place()?e:{...e,state:{...e.state,assets:[],folders:[],truncated:!1}}}ctx(){return{state:this.controller.state,store:this.store,features:this.features,mobileNavOpen:this.mobileNavOpen,layout:this.layout.current,previewAsset:this.previewAsset,renaming:this.renaming,stage:this.stage,previewResize:this.previewResize,copiedUrlOf:this.copiedUrlOf,closedSections:this.closedSections,actions:this}}render(){var o,i;if(!this.config)return d`<div class="state">Set the <code>config</code> property to start.</div>`;const e=this.ctx(),t=this.listCtx(e);return d`
      <div
        class="layout ${e.layout.narrow?"narrow":""} ${e.layout.compact?"compact":""} ${e.layout.tight?"tight":""} ${this.mobileNavOpen?"nav-open":""}"
      >
        ${nl(e)}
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
          ${Ol(t)} ${Fl(t)} ${El(t)}
          <div class="content">${this.renderContent(t)}${this.renderMarquee()}</div>
          ${Rl(e)} ${id(e)}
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
            confirmLabel=${((o=this.deleteUsage)==null?void 0:o.status)===F.IN_USE?"Delete anyway":this.dialog.confirmLabel}
            ?danger=${this.dialog.danger??!1}
            ?centered=${this.dialog.danger??!1}
            ?confirmDisabled=${((i=this.deleteUsage)==null?void 0:i.status)===Zt}
            @sfx-dialog-confirm=${r=>{var n;return this.closeDialog(((n=this.dialog)==null?void 0:n.kind)==="prompt"?r.detail.value||null:"ok")}}
            @sfx-dialog-cancel=${()=>this.closeDialog(null)}
            >${this.dialog.danger?ld():h}
            ${this.dialog.question?d`<p class="delete-question">${this.dialog.question}</p>`:h}
            ${fd(this.deleteUsage,r=>this.store.getState().assets.find(n=>n.uuid===r),this.deletingCount)}</sfx-dialog
          >`:h}
      ${this.renderMove(e)}
      ${ad(this.toast,{onClose:()=>this.toast=null,onHold:()=>clearTimeout(this.toastTimer),onRelease:()=>this.startToastTimer()})}
      <sfx-tooltip class="tip" floating multiline aria-hidden="true"></sfx-tooltip>
    `}renderDownload(){const e=this.downloadAsset;if(!e)return h;const t=["webp","jpeg","png","gif"],o=[{v:"excellent",label:"Excellent"},{v:"good",label:"Good"},{v:"fair",label:"Fair"}],i=[{v:"original",label:"Original",short:"Original"},{v:"fullhd",label:"Full HD",short:"Full HD"},{v:"large",label:"Large",short:"LG"},{v:"medium",label:"Medium",short:"MD"},{v:"small",label:"Small",short:"SM"}],r=(n,l)=>{const a=this.dl.sizePreset==="original"?"":String(this.dl[n]||"");return d`<div class="dl-field">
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
            .options=${t.map(n=>({value:n,label:n.toUpperCase()}))}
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
    </sfx-dialog>`}isAlreadyIn(e,t){const o=r=>r.replace(/^\/+|\/+$/g,"");if(e.kind==="folder"){const r=this.store.findFolderPath(e.uuid);return r!=null&&o(r.replace(/[^/]+\/*$/,""))===o(t)}const i=new Map(this.store.getState().assets.map(r=>[r.uuid,r.folder]));return e.uuids.every(r=>{const n=i.get(r);return n!=null&&o(n)===o(t)})}renderMove(e){const t=this.movePicker;if(!t)return h;const o=t.kind==="assets"?`Move ${t.uuids.length} asset${t.uuids.length>1?"s":""}`:`Move “${t.name}”`;return md(e,{title:o,selected:this.pickerPath,sourcePath:t.kind==="folder"?this.store.findFolderPath(t.uuid):void 0,alreadyThere:this.isAlreadyIn(t,this.pickerPath),denied:xe(e.state,this.pickerPath,t.kind==="assets"?"FILE_UPLOAD":"DIR_CREATE"),onSelect:i=>this.pickerPath=i,onConfirm:()=>this.confirmMove(),onCancel:()=>this.closeMove()})}renderMarquee(){if(!this.marquee.isActive)return h;const{x:e,y:t,width:o,height:i}=this.marquee.rect;return d`<div
      class="marquee-box"
      aria-hidden="true"
      style="left:${e}px;top:${t}px;width:${o}px;height:${i}px"
    ></div>`}retryLoad(){this.initError?this.init():this.store.load()}renderContent(e){const{assets:t,loading:o,error:i}=e.state,r=this.initError??(i&&Me("load the files",i));if(r&&!t.length)return d`<div class="state error-state">
        <sfx-icon name="x-circle" .size=${28}></sfx-icon>
        <p>${r}</p>
        <button class="btn" @click=${()=>this.retryLoad()}>Retry</button>
      </div>`;const n=_t(e);if(!t.length&&!n.length)return!o&&this.firstLoadDone?this.renderEmptyState(e):e.state.viewMode==="list"?wo(e,!0):Ti(e);const l=n.length>0,a=!l||!this.closedSections.has("assets"),c=()=>d`
      ${l?Xt(e,"folders","Folders",n.length):h}
      ${this.closedSections.has("folders")?h:ul(e,n)}
      ${l&&t.length?Xt(e,"assets","Assets",ms(e)):h}
      ${t.length&&a?dl(e):h}
    `;return d`${this.renderTruncation(e)}${e.state.viewMode==="grid"?c():wo(e)}${a?this.renderLoadMore(e):h}`}renderEmptyState(e){const{scope:t,searchQuery:o}=e.state,i=e.store.activeFilterCount>0,r=(l,a,c,u=h)=>d`<div class="state empty-state">
        <sfx-icon name=${l} .size=${48}></sfx-icon>
        <p class="empty-title">${a}</p>
        <p>${c}</p>
        ${u}
      </div>`;if(o||i)return r("search","No assets found","Try adjusting your search or filters",i?d`<button class="btn" @click=${()=>e.store.clearFilters()}>
              Clear filters
            </button>`:h);if(t.type==="favourites")return r("star","No favourites yet","Star assets to see them here");if(t.type==="label")return r("tag","No assets in this label","Assets added to this label will appear here");if(!e.features.upload)return r("folder-open","This folder is empty","No folders or files found here");const n=xe(e.state,e.store.currentFolderPath,"FILE_UPLOAD");return r("folder-open","This folder is empty","Upload files to see them here",d`<button
        class="btn primary"
        aria-disabled=${n?"true":h}
        aria-description=${n?D:h}
        data-tip=${n?D:h}
        @click=${()=>!n&&this.openUpload()}
      >
        <sfx-icon name="upload" .size=${16}></sfx-icon> Upload files
      </button>`)}renderTruncation(e){return e.state.truncated?d`<div class="trunc-note">
      Showing the first ${e.state.assets.length} favourites — too many to load them all.
    </div>`:h}renderLoadMore(e){const{hasMore:t,loadingMore:o,total:i,assets:r,error:n}=e.state;return n&&r.length?d`<div class="load-more error">
        ${Me("load more files",n)}
        <button class="ghost" @click=${()=>void this.store.loadMore()}>Retry</button>
      </div>`:t?d`<div class="scroll-sentinel" aria-hidden="true"></div>
        ${o?d`<div class="load-more">Loading more…</div>`:h}`:i>r.length||r.length>=jt?d`<div class="load-more done">All ${r.length} loaded</div>`:h}renderUpload(){return this.uploadOpen?this.uploaderError?d`<div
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
    ></sfx-uploader>`:h}},ne.styles=Ba,ne);S([v({attribute:!1})],C.prototype,"config");S([x()],C.prototype,"previewAsset");S([x()],C.prototype,"mobileNavOpen");S([x()],C.prototype,"closedSections");S([x()],C.prototype,"uploadOpen");S([x()],C.prototype,"uploadFolder");S([x()],C.prototype,"uploaderError");S([x()],C.prototype,"toast");S([x()],C.prototype,"initError");S([x()],C.prototype,"firstLoadDone");S([x()],C.prototype,"dialog");S([x()],C.prototype,"deleteUsage");S([x()],C.prototype,"movePicker");S([x()],C.prototype,"pickerPath");S([x()],C.prototype,"renaming");S([x()],C.prototype,"downloadAsset");S([x()],C.prototype,"dl");S([x()],C.prototype,"downloadCopied");S([x()],C.prototype,"copiedUrlOf");let xd=C;customElements.get("sfx-light-dam")||customElements.define("sfx-light-dam",xd);const wd="modulepreload",yd=function(s){return"/light-dam/"+s},Po={},K=function(e,t,o){let i=Promise.resolve();if(t&&t.length>0){let n=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),a=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=n(t.map(c=>{if(c=yd(c),c in Po)return;Po[c]=!0;const u=c.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":wd,u||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),u)return new Promise((m,b)=>{f.addEventListener("load",m),f.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(n){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=n,window.dispatchEvent(l),!l.defaultPrevented)throw n}return i.then(n=>{for(const l of n||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})},$d=[{pattern:"/",load:()=>K(()=>import("./landing-B8-BK3cc.js"),[]).then(s=>s.default)},{pattern:"/demo",load:()=>K(()=>import("./demo-C306IIRt.js"),[]).then(s=>s.default)},{pattern:"/docs/getting-started",load:()=>K(()=>import("./getting-started-D-sQyvPi.js"),__vite__mapDeps([0,1])).then(s=>s.default)},{pattern:"/docs/configuration",load:()=>K(()=>import("./configuration-DuwsWNtf.js"),__vite__mapDeps([2,1])).then(s=>s.default)},{pattern:"/docs/events",load:()=>K(()=>import("./events-CwV0mp9R.js"),__vite__mapDeps([3,1])).then(s=>s.default)},{pattern:"/docs/theming",load:()=>K(()=>import("./theming-DUhOZ7aw.js"),__vite__mapDeps([4,1])).then(s=>s.default)},{pattern:"/docs/frameworks",load:()=>K(()=>import("./frameworks-BIe3HjrL.js"),__vite__mapDeps([5,1])).then(s=>s.default)}];let pe=null,To=0;function kd(s){const e=document.getElementById("content"),t=document.getElementById("sidebar"),o=document.getElementById("sidebar-docs"),i=document.querySelectorAll(".topbar-nav-link");async function r(){var L,O;const n=location.hash.slice(1)||"/",l=!n.startsWith("/");if(l&&pe){(L=document.getElementById(n))==null||L.scrollIntoView({behavior:"smooth"});return}const a=l?"/":n,c=++To;pe!=null&&pe.destroy&&pe.destroy();const u=$d.find(ee=>ee.pattern===a);if(!u){location.hash="#/";return}const p=a.startsWith("/docs/"),f=a==="/demo",m=p,b=a==="/";t.classList.toggle("hidden",!m),document.body.classList.toggle("has-sidebar",m),document.body.classList.toggle("is-home",b),document.body.classList.toggle("is-demo",f),o.classList.toggle("hidden",!p),t.querySelectorAll(".sidebar-link").forEach(ee=>{ee.classList.toggle("active",ee.getAttribute("data-route")===a)});const w=p?"docs":f?"demo":"home";i.forEach(ee=>{ee.classList.toggle("active",ee.getAttribute("data-section")===w)}),t.classList.remove("mobile-open"),l||window.scrollTo(0,0);const k=await u.load();c===To&&(pe=k,e.innerHTML=k.render(),k.init&&k.init(s),l&&((O=document.getElementById(n))==null||O.scrollIntoView({behavior:"smooth"})))}window.addEventListener("hashchange",r),r()}const Oi="sfx-light-dam-demo-auth",zo={mode:"sass-key",container:"",sassKey:"",securityTemplateId:"",apiDomain:""};function vs(){try{const s=localStorage.getItem(Oi);if(s)return{...zo,...JSON.parse(s)}}catch{}return{...zo}}function _d(s){localStorage.setItem(Oi,JSON.stringify(s))}function Cd(){const s=vs();return s.container.trim()?s.mode==="sass-key"?!!s.sassKey.trim():!!s.securityTemplateId.trim():!1}const Sd={upload:!0,createFolder:!0,rename:!0,delete:!0,move:!0,favourites:!0,folderActions:!1};function Ed(s={}){const e=vs(),o={auth:e.mode==="security-template"?{mode:"security-template",container:e.container.trim(),securityTemplateId:e.securityTemplateId.trim()}:{mode:"sass-key",container:e.container.trim(),sassKey:e.sassKey.trim()},rootFolder:"/",features:{...Sd},uploader:()=>K(()=>import("./define-DJDP9jJe.js").then(r=>r.bd),[]),...s},i=e.apiDomain.trim();return i&&(o.apiDomain=i),o}function Do(s,e={}){s.config=Ed(e)}function Od(s,e={}){Do(s,e);const t=()=>Do(s,e);return window.addEventListener("sfx-auth-changed",t),()=>window.removeEventListener("sfx-auth-changed",t)}function Fd(){return Cd()?"":'<div class="auth-hint">No data yet — click <strong>Auth</strong> (top-right) to paste a container + SASS key, then Save. Without credentials the component shows its auth-error state, which is expected.</div>'}function Ad(s){const e=document.getElementById("auth-btn"),t=document.getElementById("auth-popover"),o=document.getElementById("auth-mode"),i=document.getElementById("auth-container"),r=document.getElementById("auth-sass-key"),n=document.getElementById("auth-sec-template"),l=document.getElementById("auth-api-domain"),a=document.getElementById("auth-row-sass"),c=document.getElementById("auth-row-sec"),u=document.getElementById("auth-save"),p=vs();o.value=p.mode,i.value=p.container,r.value=p.sassKey,n.value=p.securityTemplateId,l.value=p.apiDomain;function f(){const m=o.value==="security-template";a.classList.toggle("hidden",m),c.classList.toggle("hidden",!m)}f(),o.addEventListener("change",f),e.addEventListener("click",m=>{m.stopPropagation(),t.classList.toggle("hidden")}),u.addEventListener("click",()=>{_d({mode:o.value,container:i.value.trim(),sassKey:r.value.trim(),securityTemplateId:n.value.trim(),apiDomain:l.value.trim()}),t.classList.add("hidden"),s==null||s()}),document.addEventListener("click",m=>{!t.contains(m.target)&&!e.contains(m.target)&&t.classList.add("hidden")})}Ad(()=>window.dispatchEvent(new CustomEvent("sfx-auth-changed")));const Md=document.getElementById("dam");kd(Md);var Oo;(Oo=document.getElementById("sidebar-toggle"))==null||Oo.addEventListener("click",()=>{var s;(s=document.getElementById("sidebar"))==null||s.classList.toggle("mobile-open")});export{h as A,ss as D,R as E,J as S,K as _,Fd as a,Od as b,d as c,_ as d,ai as e,ra as f,vt as g,sl as h,$ as i,as as j,j as k,Ue as l,bt as m,v as n,xt as o,ft as p,mt as q,x as r,Qi as s,ci as t,Dd as u,Ye as w};
