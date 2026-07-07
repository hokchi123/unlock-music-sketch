(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e,t,n,r=globalThis.trustedTypes,i=r?r.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,a=`lit$${(Math.random()+``).slice(9)}$`,o=`?`+a,s=`<${o}>`,c=document,l=(e=``)=>c.createComment(e),u=e=>e===null||typeof e!=`object`&&typeof e!=`function`,d=Array.isArray,f=e=>d(e)||typeof e?.[Symbol.iterator]==`function`,p=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,m=/-->/g,h=/>/g,g=/>|[ 	\n\r](?:([^\s"'>=/]+)([ 	\n\r]*=[ 	\n\r]*(?:[^ 	\n\r"'`<>=]|("|')|))|$)/g,_=/'/g,ee=/"/g,te=/^(?:script|style|textarea)$/i,v=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),y=Symbol.for(`lit-noChange`),b=Symbol.for(`lit-nothing`),ne=new WeakMap,re=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new se(t.insertBefore(l(),e),e,void 0,n)}return i.I(e),i},x=c.createTreeWalker(c,129,null,!1),ie=(e,t)=>{let n=e.length-1,r=[],o,c=t===2?`<svg>`:``,l=p;for(let t=0;t<n;t++){let n=e[t],i,u,d=-1,f=0;for(;f<n.length&&(l.lastIndex=f,u=l.exec(n),u!==null);)f=l.lastIndex,l===p?u[1]===`!--`?l=m:u[1]===void 0?u[2]===void 0?u[3]!==void 0&&(l=g):(te.test(u[2])&&(o=RegExp(`</`+u[2],`g`)),l=g):l=h:l===g?u[0]===`>`?(l=o??p,d=-1):u[1]===void 0?d=-2:(d=l.lastIndex-u[2].length,i=u[1],l=u[3]===void 0?g:u[3]===`"`?ee:_):l===ee||l===_?l=g:l===m||l===h?l=p:(l=g,o=void 0);let v=l===g&&e[t+1].startsWith(`/>`)?` `:``;c+=l===p?n+s:d>=0?(r.push(i),n.slice(0,d)+`$lit$`+n.slice(d)+a+v):n+a+(d===-2?(r.push(void 0),t):v)}let u=c+(e[n]||`<?>`)+(t===2?`</svg>`:``);return[i===void 0?u:i.createHTML(u),r]},ae=class e{constructor({strings:t,_$litType$:n},i){let s;this.parts=[];let c=0,u=0,d=t.length-1,f=this.parts,[p,m]=ie(t,n);if(this.el=e.createElement(p,i),x.currentNode=this.el.content,n===2){let e=this.el.content,t=e.firstChild;t.remove(),e.append(...t.childNodes)}for(;(s=x.nextNode())!==null&&f.length<d;){if(s.nodeType===1){if(s.hasAttributes()){let e=[];for(let t of s.getAttributeNames())if(t.endsWith(`$lit$`)||t.startsWith(a)){let n=m[u++];if(e.push(t),n!==void 0){let e=s.getAttribute(n.toLowerCase()+`$lit$`).split(a),t=/([.?@])?(.*)/.exec(n);f.push({type:1,index:c,name:t[2],strings:e,ctor:t[1]===`.`?ce:t[1]===`?`?le:t[1]===`@`?ue:C})}else f.push({type:6,index:c})}for(let t of e)s.removeAttribute(t)}if(te.test(s.tagName)){let e=s.textContent.split(a),t=e.length-1;if(t>0){s.textContent=r?r.emptyScript:``;for(let n=0;n<t;n++)s.append(e[n],l()),x.nextNode(),f.push({type:2,index:++c});s.append(e[t],l())}}}else if(s.nodeType===8)if(s.data===o)f.push({type:2,index:c});else{let e=-1;for(;(e=s.data.indexOf(a,e+1))!==-1;)f.push({type:7,index:c}),e+=a.length-1}c++}}static createElement(e,t){let n=c.createElement(`template`);return n.innerHTML=e,n}};function S(e,t,n=e,r){var i,a;if(t===y)return t;let o=r===void 0?n.Σo:n.Σi?.[r],s=u(t)?void 0:t._$litDirective$;return o?.constructor!==s&&((i=o?.O)==null||i.call(o,!1),s===void 0?o=void 0:(o=new s(e),o.T(e,n,r)),r===void 0?n.Σo=o:((a=n).Σi??(a.Σi=[]))[r]=o),o!==void 0&&(t=S(e,o.S(e,t.values),o,r)),t}var oe=class{constructor(e,t){this.l=[],this.N=void 0,this.D=e,this.M=t}u(e){let{el:{content:t},parts:n}=this.D,r=(e?.creationScope??c).importNode(t,!0);x.currentNode=r;let i=x.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new se(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new de(i,this,e)),this.l.push(t),s=n[++o]}a!==s?.index&&(i=x.nextNode(),a++)}return r}v(e){let t=0;for(let n of this.l)n!==void 0&&(n.strings===void 0?n.I(e[t]):(n.I(e,n,t),t+=n.strings.length-2)),t++}},se=class e{constructor(e,t,n,r){this.type=2,this.N=void 0,this.A=e,this.B=t,this.M=n,this.options=r}setConnected(e){var t;(t=this.P)==null||t.call(this,e)}get parentNode(){return this.A.parentNode}get startNode(){return this.A}get endNode(){return this.B}I(e,t=this){e=S(this,e,t),u(e)?e===b||e==null||e===``?(this.H!==b&&this.R(),this.H=b):e!==this.H&&e!==y&&this.m(e):e._$litType$===void 0?e.nodeType===void 0?f(e)?this.g(e):this.m(e):this.$(e):this._(e)}k(e,t=this.B){return this.A.parentNode.insertBefore(e,t)}$(e){this.H!==e&&(this.R(),this.H=this.k(e))}m(e){let t=this.A.nextSibling;t!==null&&t.nodeType===3&&(this.B===null?t.nextSibling===null:t===this.B.previousSibling)?t.data=e:this.$(c.createTextNode(e)),this.H=e}_(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this.C(e):(n.el===void 0&&(n.el=ae.createElement(n.h,this.options)),n);if(this.H?.D===r)this.H.v(t);else{let e=new oe(r,this),n=e.u(this.options);e.v(t),this.$(n),this.H=e}}C(e){let t=ne.get(e.strings);return t===void 0&&ne.set(e.strings,t=new ae(e)),t}g(t){d(this.H)||(this.H=[],this.R());let n=this.H,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.k(l()),this.k(l()),this,this.options)):r=n[i],r.I(a),i++;i<n.length&&(this.R(r&&r.B.nextSibling,i),n.length=i)}R(e=this.A.nextSibling,t){var n;for((n=this.P)==null||n.call(this,!1,!0,t);e&&e!==this.B;){let t=e.nextSibling;e.remove(),e=t}}},C=class{constructor(e,t,n,r,i){this.type=1,this.H=b,this.N=void 0,this.V=void 0,this.element=e,this.name=t,this.M=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this.H=Array(n.length-1).fill(b),this.strings=n):this.H=b}get tagName(){return this.element.tagName}I(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=S(this,e,t,0),a=!u(e)||e!==this.H&&e!==y,a&&(this.H=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=S(this,r[n+o],t,o),s===y&&(s=this.H[o]),a||=!u(s)||s!==this.H[o],s===b?e=b:e!==b&&(e+=(s??``)+i[o+1]),this.H[o]=s}a&&!r&&this.W(e)}W(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},ce=class extends C{constructor(){super(...arguments),this.type=3}W(e){this.element[this.name]=e===b?void 0:e}},le=class extends C{constructor(){super(...arguments),this.type=4}W(e){e&&e!==b?this.element.setAttribute(this.name,``):this.element.removeAttribute(this.name)}},ue=class extends C{constructor(){super(...arguments),this.type=5}I(e,t=this){if((e=S(this,e,t,0)??b)===y)return;let n=this.H,r=e===b&&n!==b||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==b&&(n===b||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this.H=e}handleEvent(e){typeof this.H==`function`?this.H.call(this.options?.host??this.element,e):this.H.handleEvent(e)}},de=class{constructor(e,t,n){this.element=e,this.type=6,this.N=void 0,this.V=void 0,this.M=t,this.options=n}I(e){S(this,e)}};(t=(e=globalThis).litHtmlPlatformSupport)==null||t.call(e,ae,se),((n=globalThis).litHtmlVersions??(n.litHtmlVersions=[])).push(`2.0.0-rc.1`);var fe=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,pe=Symbol(),me=class{constructor(e,t){if(t!==pe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e}get styleSheet(){return fe&&this.t===void 0&&(this.t=new CSSStyleSheet,this.t.replaceSync(this.cssText)),this.t}toString(){return this.cssText}},he=e=>new me(e+``,pe),ge=new Map,w=(e,...t)=>{let n=t.reduce(((t,n,r)=>t+(e=>{if(e instanceof me)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: ${e}. Use 'unsafeCSS' to pass non-literal values, but\n            take care to ensure page security.`)})(n)+e[r+1]),e[0]),r=ge.get(n);return r===void 0&&ge.set(n,r=new me(n,pe)),r},_e=(e,t)=>{fe?e.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet)):t.forEach((t=>{let n=document.createElement(`style`);n.textContent=t.cssText,e.appendChild(n)}))},ve=fe?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return he(t)})(e):e,ye,be,xe,Se={toAttribute(e,t){switch(t){case Boolean:e=e?``:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Ce=(e,t)=>t!==e&&(t==t||e==e),we={attribute:!0,type:String,converter:Se,reflect:!1,hasChanged:Ce},Te=class extends HTMLElement{constructor(){super(),this.Πi=new Map,this.Πo=void 0,this.Πl=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.Πh=null,this.u()}static addInitializer(e){this.v??=[],this.v.push(e)}static get observedAttributes(){this.finalize();let e=[];return this.elementProperties.forEach(((t,n)=>{let r=this.Πp(n,t);r!==void 0&&(this.Πm.set(r,n),e.push(r))})),e}static createProperty(e,t=we){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){let n=typeof e==`symbol`?Symbol():`__`+e,r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Object.defineProperty(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){return{get(){return this[t]},set(r){let i=this[e];this[t]=r,this.requestUpdate(e,i,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||we}static finalize(){if(this.hasOwnProperty(`finalized`))return!1;this.finalized=!0;let e=Object.getPrototypeOf(this);if(e.finalize(),this.elementProperties=new Map(e.elementProperties),this.Πm=new Map,this.hasOwnProperty(`properties`)){let e=this.properties,t=[...Object.getOwnPropertyNames(e),...Object.getOwnPropertySymbols(e)];for(let n of t)this.createProperty(n,e[n])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ve(e))}else e!==void 0&&t.push(ve(e));return t}static Πp(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}u(){var e;this.Πg=new Promise((e=>this.enableUpdating=e)),this.L=new Map,this.Π_(),this.requestUpdate(),(e=this.constructor.v)==null||e.forEach((e=>e(this)))}addController(e){var t;(this.ΠU??=[]).push(e),this.renderRoot!==void 0&&this.isConnected&&((t=e.hostConnected)==null||t.call(e))}removeController(e){var t;(t=this.ΠU)==null||t.splice(this.ΠU.indexOf(e)>>>0,1)}Π_(){this.constructor.elementProperties.forEach(((e,t)=>{this.hasOwnProperty(t)&&(this.Πi.set(t,this[t]),delete this[t])}))}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _e(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this.ΠU)==null||e.forEach((e=>e.hostConnected?.call(e))),this.Πl&&(this.Πl(),this.Πo=this.Πl=void 0)}enableUpdating(e){}disconnectedCallback(){var e;(e=this.ΠU)==null||e.forEach((e=>e.hostDisconnected?.call(e))),this.Πo=new Promise((e=>this.Πl=e))}attributeChangedCallback(e,t,n){this.K(e,n)}Πj(e,t,n=we){let r=this.constructor.Πp(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute??Se.toAttribute)(t,n.type);this.Πh=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this.Πh=null}}K(e,t){let n=this.constructor,r=n.Πm.get(e);if(r!==void 0&&this.Πh!==r){let e=n.getPropertyOptions(r),i=e.converter,a=i?.fromAttribute??(typeof i==`function`?i:null)??Se.fromAttribute;this.Πh=r,this[r]=a(t,e.type),this.Πh=null}}requestUpdate(e,t,n){let r=!0;e!==void 0&&(((n||=this.constructor.getPropertyOptions(e)).hasChanged||Ce)(this[e],t)?(this.L.has(e)||this.L.set(e,t),!0===n.reflect&&this.Πh!==e&&(this.Πk===void 0&&(this.Πk=new Map),this.Πk.set(e,n))):r=!1),!this.isUpdatePending&&r&&(this.Πg=this.Πq())}async Πq(){this.isUpdatePending=!0;try{for(await this.Πg;this.Πo;)await this.Πo}catch(e){Promise.reject(e)}let e=this.performUpdate();return e!=null&&await e,!this.isUpdatePending}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this.Πi&&=(this.Πi.forEach(((e,t)=>this[t]=e)),void 0);let t=!1,n=this.L;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),(e=this.ΠU)==null||e.forEach((e=>e.hostUpdate?.call(e))),this.update(n)):this.Π$()}catch(e){throw t=!1,this.Π$(),e}t&&this.E(n)}willUpdate(e){}E(e){var t;(t=this.ΠU)==null||t.forEach((e=>e.hostUpdated?.call(e))),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}Π$(){this.L=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.Πg}shouldUpdate(e){return!0}update(e){this.Πk!==void 0&&(this.Πk.forEach(((e,t)=>this.Πj(t,this[t],e))),this.Πk=void 0),this.Π$()}updated(e){}firstUpdated(e){}};Te.finalized=!0,Te.shadowRootOptions={mode:`open`},(be=(ye=globalThis).reactiveElementPlatformSupport)==null||be.call(ye,{ReactiveElement:Te}),((xe=globalThis).reactiveElementVersions??(xe.reactiveElementVersions=[])).push(`1.0.0-rc.1`);var Ee,De,Oe,ke,Ae;((Ae=globalThis).litElementVersions??(Ae.litElementVersions=[])).push(`3.0.0-rc.1`);var T=class extends Te{constructor(){super(...arguments),this.renderOptions={host:this},this.Φt=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(e){let t=this.render();super.update(e),this.Φt=re(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this.Φt)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.Φt)==null||e.setConnected(!1)}render(){return y}};T.finalized=!0,T._$litElement$=!0,(De=(Ee=globalThis).litElementHydrateSupport)==null||De.call(Ee,{LitElement:T}),(ke=(Oe=globalThis).litElementPlatformSupport)==null||ke.call(Oe,{LitElement:T});var E=e=>t=>typeof t==`function`?((e,t)=>(window.customElements.define(e,t),t))(e,t):((e,t)=>{let{kind:n,elements:r}=t;return{kind:n,elements:r,finisher(t){window.customElements.define(e,t)}}})(e,t),je=(e,t)=>t.kind===`method`&&t.descriptor&&!(`value`in t.descriptor)?{...t,finisher(n){n.createProperty(t.key,e)}}:{kind:`field`,key:Symbol(),placement:`own`,descriptor:{},originalKey:t.key,initializer(){typeof t.initializer==`function`&&(this[t.key]=t.initializer.call(this))},finisher(n){n.createProperty(t.key,e)}};function D(e){return(t,n)=>n===void 0?je(e,t):((e,t,n)=>{t.constructor.createProperty(n,e)})(e,t,n)}var Me=({finisher:e,descriptor:t})=>(n,r)=>{if(r===void 0){let r=n.originalKey??n.key,i=t==null?{...n,key:r}:{kind:`method`,placement:`prototype`,key:r,descriptor:t(n.key)};return e!=null&&(i.finisher=function(t){e(t,r)}),i}{let i=n.constructor;t!==void 0&&Object.defineProperty(n,r,t(r)),e?.(i,r)}};function O(e,t){return Me({descriptor:n=>{let r={get(){return this.renderRoot?.querySelector(e)},enumerable:!0,configurable:!0};if(t){let t=typeof n==`symbol`?Symbol():`__`+n;r.get=function(){return this[t]===void 0&&(this[t]=this.renderRoot?.querySelector(e)),this[t]}}return r}})}var Ne=Element.prototype;Ne.msMatchesSelector||Ne.webkitMatchesSelector;var Pe=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Fe=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},k=w`
:host {
  opacity: 0;
}
:host(.wired-rendered) {
  opacity: 1;
}
#overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}
svg {
  display: block;
}
path {
  stroke: currentColor;
  stroke-width: 0.7;
  fill: transparent;
}
.hidden {
  display: none !important;
}
`,A=class extends T{constructor(){super(...arguments),this.lastSize=[0,0],this.seed=Math.floor(Math.random()*2**31)}updated(e){this.wiredRender()}wiredRender(e=!1){if(this.svg){let t=this.canvasSize();if(!e&&t[0]===this.lastSize[0]&&t[1]===this.lastSize[1])return;for(;this.svg.hasChildNodes();)this.svg.removeChild(this.svg.lastChild);this.svg.setAttribute(`width`,`${t[0]}`),this.svg.setAttribute(`height`,`${t[1]}`),this.draw(this.svg,t),this.lastSize=t,this.classList.add(`wired-rendered`)}}fire(e,t){Ie(this,e,t)}};Pe([O(`svg`),Fe(`design:type`,SVGSVGElement)],A.prototype,`svg`,void 0);function Ie(e,t,n){e.dispatchEvent(new CustomEvent(t,{composed:!0,bubbles:!0,detail:n}))}function Le(e,t,n){if(e&&e.length){let[r,i]=t,a=Math.PI/180*n,o=Math.cos(a),s=Math.sin(a);e.forEach(e=>{let[t,n]=e;e[0]=(t-r)*o-(n-i)*s+r,e[1]=(t-r)*s+(n-i)*o+i})}}function Re(e,t,n){let r=[];e.forEach(e=>r.push(...e)),Le(r,t,n)}function j(e){let t=e[0],n=e[1];return Math.sqrt((t[0]-n[0])**2+(t[1]-n[1])**2)}function ze(e,t,n,r){let i=t[1]-e[1],a=e[0]-t[0],o=i*e[0]+a*e[1],s=r[1]-n[1],c=n[0]-r[0],l=s*n[0]+c*n[1],u=i*c-s*a;return u?[(c*o-a*l)/u,(i*l-s*o)/u]:null}function Be(e,t,n){let r=e.length;if(r<3)return!1;let i=[2**53-1,n],a=[t,n],o=0;for(let t=0;t<r;t++){let n=e[t],s=e[(t+1)%r];if(Ve(n,s,a,i)){if(N(n,a,s)===0)return M(n,a,s);o++}}return o%2==1}function M(e,t,n){return t[0]<=Math.max(e[0],n[0])&&t[0]>=Math.min(e[0],n[0])&&t[1]<=Math.max(e[1],n[1])&&t[1]>=Math.min(e[1],n[1])}function N(e,t,n){let r=(t[1]-e[1])*(n[0]-t[0])-(t[0]-e[0])*(n[1]-t[1]);return r===0?0:r>0?1:2}function Ve(e,t,n,r){let i=N(e,t,n),a=N(e,t,r),o=N(n,r,e),s=N(n,r,t);return!!(i!==a&&o!==s||i===0&&M(e,n,t)||a===0&&M(e,r,t)||o===0&&M(n,e,r)||s===0&&M(n,t,r))}function He(e,t){let n=[0,0],r=Math.round(t.hachureAngle+90);r&&Le(e,n,r);let i=Ue(e,t);return r&&(Le(e,n,-r),Re(i,n,-r)),i}function Ue(e,t){let n=[...e];n[0].join(`,`)!==n[n.length-1].join(`,`)&&n.push([n[0][0],n[0][1]]);let r=[];if(n&&n.length>2){let e=t.hachureGap;e<0&&(e=t.strokeWidth*4),e=Math.max(e,.1);let i=[];for(let e=0;e<n.length-1;e++){let t=n[e],r=n[e+1];if(t[1]!==r[1]){let e=Math.min(t[1],r[1]);i.push({ymin:e,ymax:Math.max(t[1],r[1]),x:e===t[1]?t[0]:r[0],islope:(r[0]-t[0])/(r[1]-t[1])})}}if(i.sort((e,t)=>e.ymin<t.ymin?-1:e.ymin>t.ymin?1:e.x<t.x?-1:e.x>t.x?1:e.ymax===t.ymax?0:(e.ymax-t.ymax)/Math.abs(e.ymax-t.ymax)),!i.length)return r;let a=[],o=i[0].ymin;for(;a.length||i.length;){if(i.length){let e=-1;for(let t=0;t<i.length&&!(i[t].ymin>o);t++)e=t;i.splice(0,e+1).forEach(e=>{a.push({s:o,edge:e})})}if(a=a.filter(e=>!(e.edge.ymax<=o)),a.sort((e,t)=>e.edge.x===t.edge.x?0:(e.edge.x-t.edge.x)/Math.abs(e.edge.x-t.edge.x)),a.length>1)for(let e=0;e<a.length;e+=2){let t=e+1;if(t>=a.length)break;let n=a[e].edge,i=a[t].edge;r.push([[Math.round(n.x),o],[Math.round(i.x),o]])}o+=e,a.forEach(t=>{t.edge.x=t.edge.x+e*t.edge.islope})}}return r}var We=class{constructor(e){this.helper=e}fillPolygon(e,t){return this._fillPolygon(e,t)}_fillPolygon(e,t,n=!1){let r=He(e,t);if(n){let t=this.connectingLines(e,r);r=r.concat(t)}return{type:`fillSketch`,ops:this.renderLines(r,t)}}renderLines(e,t){let n=[];for(let r of e)n.push(...this.helper.doubleLineOps(r[0][0],r[0][1],r[1][0],r[1][1],t));return n}connectingLines(e,t){let n=[];if(t.length>1)for(let r=1;r<t.length;r++){let i=t[r-1];if(j(i)<3)continue;let a=[t[r][0],i[1]];if(j(a)>3){let t=this.splitOnIntersections(e,a);n.push(...t)}}return n}midPointInPolygon(e,t){return Be(e,(t[0][0]+t[1][0])/2,(t[0][1]+t[1][1])/2)}splitOnIntersections(e,t){let n=Math.max(5,j(t)*.1),r=[];for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length];if(Ve(a,o,...t)){let e=ze(a,o,t[0],t[1]);if(e){let i=j([e,t[0]]),a=j([e,t[1]]);i>n&&a>n&&r.push({point:e,distance:i})}}}if(r.length>1){let n=r.sort((e,t)=>e.distance-t.distance).map(e=>e.point);if(Be(e,...t[0])||n.shift(),Be(e,...t[1])||n.pop(),n.length<=1)return this.midPointInPolygon(e,t)?[t]:[];let i=[t[0],...n,t[1]],a=[];for(let t=0;t<i.length-1;t+=2){let n=[i[t],i[t+1]];this.midPointInPolygon(e,n)&&a.push(n)}return a}else if(this.midPointInPolygon(e,t))return[t];else return[]}},Ge=class extends We{fillPolygon(e,t){return this._fillPolygon(e,t,!0)}},Ke=class{constructor(e){this.seed=e}next(){return this.seed?(2**31-1&(this.seed=Math.imul(48271,this.seed)))/2**31:Math.random()}};function qe(e,t,n,r,i){return{type:`path`,ops:F(e,t,n,r,i)}}function Je(e,t,n){let r=(e||[]).length;if(r>2){let i=[];for(let t=0;t<r-1;t++)i.push(...F(e[t][0],e[t][1],e[t+1][0],e[t+1][1],n));return t&&i.push(...F(e[r-1][0],e[r-1][1],e[0][0],e[0][1],n)),{type:`path`,ops:i}}else if(r===2)return qe(e[0][0],e[0][1],e[1][0],e[1][1],n);return{type:`path`,ops:[]}}function Ye(e,t){return Je(e,!0,t)}function Xe(e,t,n,r,i){return Ye([[e,t],[e+n,t],[e+n,t+r],[e,t+r]],i)}function Ze(e,t,n,r,i){return $e(e,t,i,Qe(n,r,i)).opset}function Qe(e,t,n){let r=Math.sqrt(Math.PI*2*Math.sqrt(((e/2)**2+(t/2)**2)/2)),i=Math.max(n.curveStepCount,n.curveStepCount/Math.sqrt(200)*r),a=Math.PI*2/i,o=Math.abs(e/2),s=Math.abs(t/2),c=1-n.curveFitting;return o+=P(o*c,n),s+=P(s*c,n),{increment:a,rx:o,ry:s}}function $e(e,t,n,r){let[i,a]=at(r.increment,e,t,r.rx,r.ry,1,r.increment*nt(.1,nt(.4,1,n),n),n),o=it(i,null,n);if(!n.disableMultiStroke){let[i]=at(r.increment,e,t,r.rx,r.ry,1.5,0,n),a=it(i,null,n);o=o.concat(a)}return{estimatedPoints:a,opset:{type:`path`,ops:o}}}function et(e,t,n,r,i){return F(e,t,n,r,i,!0)}function tt(e){return e.randomizer||=new Ke(e.seed||0),e.randomizer.next()}function nt(e,t,n,r=1){return n.roughness*r*(tt(n)*(t-e)+e)}function P(e,t,n=1){return nt(-e,e,t,n)}function F(e,t,n,r,i,a=!1){let o=a?i.disableMultiStrokeFill:i.disableMultiStroke,s=rt(e,t,n,r,i,!0,!1);if(o)return s;let c=rt(e,t,n,r,i,!0,!0);return s.concat(c)}function rt(e,t,n,r,i,a,o){let s=(e-n)**2+(t-r)**2,c=Math.sqrt(s),l=1;l=c<200?1:c>500?.4:-.0016668*c+1.233334;let u=i.maxRandomnessOffset||0;u*u*100>s&&(u=c/10);let d=u/2,f=.2+tt(i)*.2,p=i.bowing*i.maxRandomnessOffset*(r-t)/200,m=i.bowing*i.maxRandomnessOffset*(e-n)/200;p=P(p,i,l),m=P(m,i,l);let h=[],g=()=>P(d,i,l),_=()=>P(u,i,l);return a&&(o?h.push({op:`move`,data:[e+g(),t+g()]}):h.push({op:`move`,data:[e+P(u,i,l),t+P(u,i,l)]})),o?h.push({op:`bcurveTo`,data:[p+e+(n-e)*f+g(),m+t+(r-t)*f+g(),p+e+2*(n-e)*f+g(),m+t+2*(r-t)*f+g(),n+g(),r+g()]}):h.push({op:`bcurveTo`,data:[p+e+(n-e)*f+_(),m+t+(r-t)*f+_(),p+e+2*(n-e)*f+_(),m+t+2*(r-t)*f+_(),n+_(),r+_()]}),h}function it(e,t,n){let r=e.length,i=[];if(r>3){let a=[],o=1-n.curveTightness;i.push({op:`move`,data:[e[1][0],e[1][1]]});for(let t=1;t+2<r;t++){let n=e[t];a[0]=[n[0],n[1]],a[1]=[n[0]+(o*e[t+1][0]-o*e[t-1][0])/6,n[1]+(o*e[t+1][1]-o*e[t-1][1])/6],a[2]=[e[t+1][0]+(o*e[t][0]-o*e[t+2][0])/6,e[t+1][1]+(o*e[t][1]-o*e[t+2][1])/6],a[3]=[e[t+1][0],e[t+1][1]],i.push({op:`bcurveTo`,data:[a[1][0],a[1][1],a[2][0],a[2][1],a[3][0],a[3][1]]})}if(t&&t.length===2){let e=n.maxRandomnessOffset;i.push({op:`lineTo`,data:[t[0]+P(e,n),t[1]+P(e,n)]})}}else r===3?(i.push({op:`move`,data:[e[1][0],e[1][1]]}),i.push({op:`bcurveTo`,data:[e[1][0],e[1][1],e[2][0],e[2][1],e[2][0],e[2][1]]})):r===2&&i.push(...F(e[0][0],e[0][1],e[1][0],e[1][1],n));return i}function at(e,t,n,r,i,a,o,s){let c=[],l=[],u=P(.5,s)-Math.PI/2;l.push([P(a,s)+t+.9*r*Math.cos(u-e),P(a,s)+n+.9*i*Math.sin(u-e)]);for(let o=u;o<Math.PI*2+u-.01;o+=e){let e=[P(a,s)+t+r*Math.cos(o),P(a,s)+n+i*Math.sin(o)];c.push(e),l.push(e)}return l.push([P(a,s)+t+r*Math.cos(u+Math.PI*2+o*.5),P(a,s)+n+i*Math.sin(u+Math.PI*2+o*.5)]),l.push([P(a,s)+t+.98*r*Math.cos(u+o),P(a,s)+n+.98*i*Math.sin(u+o)]),l.push([P(a,s)+t+.9*r*Math.cos(u+o*.5),P(a,s)+n+.9*i*Math.sin(u+o*.5)]),[l,c]}var ot={randOffset(e,t){return e},randOffsetWithRange(e,t,n){return(e+t)/2},ellipse(e,t,n,r,i){return Ze(e,t,n,r,i)},doubleLineOps(e,t,n,r,i){return et(e,t,n,r,i)}};function I(e){return{maxRandomnessOffset:2,roughness:1,bowing:.85,stroke:`#000`,strokeWidth:1.5,curveTightness:0,curveFitting:.95,curveStepCount:9,fillStyle:`hachure`,fillWeight:3.5,hachureAngle:-41,hachureGap:5,dashOffset:-1,dashGap:-1,zigzagOffset:0,combineNestedSvgPaths:!1,disableMultiStroke:!1,disableMultiStrokeFill:!1,seed:e}}function st(e,t){let n=``;for(let r of e.ops){let e=r.data;switch(r.op){case`move`:if(t&&n)break;n+=`M${e[0]} ${e[1]} `;break;case`bcurveTo`:n+=`C${e[0]} ${e[1]}, ${e[2]} ${e[3]}, ${e[4]} ${e[5]} `;break;case`lineTo`:n+=`L${e[0]} ${e[1]} `;break}}return n.trim()}function ct(e,t){let n=document.createElementNS(`http://www.w3.org/2000/svg`,e);if(t)for(let e in t)n.setAttributeNS(null,e,t[e]);return n}function L(e,t,n=!1){let r=ct(`path`,{d:st(e,n)});return t&&t.appendChild(r),r}function R(e,t,n,r,i,a){return L(Xe(t+2,n+2,r-4,i-4,I(a)),e)}function z(e,t,n,r,i,a){return L(qe(t,n,r,i,I(a)),e)}function lt(e,t,n,r,i,a){return r=Math.max(r>10?r-4:r-1,1),i=Math.max(i>10?i-4:i-1,1),L(Ze(t,n,r,i,I(a)),e)}function ut(e,t){return L(new Ge(ot).fillPolygon(e,I(t)),null)}function dt(e,t,n,r,i){let a=Qe(n,r,I(i)),o=[],s=0;for(;s<=Math.PI*2;)o.push([e+a.rx*Math.cos(s),t+a.ry*Math.sin(s)]),s+=a.increment;return ut(o,i)}var B=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},V=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},H=class extends A{constructor(){super(),this.elevation=1,this.disabled=!1,this.roAttached=!1,window.ResizeObserver&&(this.ro=new window.ResizeObserver(()=>{this.svg&&this.wiredRender(!0)}))}static get styles(){return[k,w`
        :host {
          display: inline-block;
          font-size: 14px;
        }
        path {
          transition: transform 0.05s ease;
        }
        button {
          position: relative;
          user-select: none;
          border: none;
          background: none;
          font-family: inherit;
          font-size: inherit;
          cursor: pointer;
          letter-spacing: 1.25px;
          text-transform: uppercase;
          text-align: center;
          padding: 10px;
          color: inherit;
          outline: none;
        }
        button[disabled] {
          opacity: 0.6 !important;
          background: rgba(0, 0, 0, 0.07);
          cursor: default;
          pointer-events: none;
        }
        button:active path {
          transform: scale(0.97) translate(1.5%, 1.5%);
        }
        button:focus path {
          stroke-width: 1.5;
        }
        button::-moz-focus-inner {
          border: 0;
        }
      `]}render(){return v`
    <button ?disabled="${this.disabled}">
      <slot @slotchange="${this.wiredRender}"></slot>
      <div id="overlay">
        <svg></svg>
      </div>
    </button>
    `}focus(){this.button?this.button.focus():super.focus()}canvasSize(){if(this.button){let e=this.button.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width+(t-1)*2,e.height+(t-1)*2]}return this.lastSize}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5),r={width:t[0]-(n-1)*2,height:t[1]-(n-1)*2};R(e,0,0,r.width,r.height,this.seed);for(let t=1;t<n;t++)z(e,t*2,r.height+t*2,r.width+t*2,r.height+t*2,this.seed).style.opacity=`${(75-t*10)/100}`,z(e,r.width+t*2,r.height+t*2,r.width+t*2,t*2,this.seed).style.opacity=`${(75-t*10)/100}`,z(e,t*2,r.height+t*2,r.width+t*2,r.height+t*2,this.seed).style.opacity=`${(75-t*10)/100}`,z(e,r.width+t*2,r.height+t*2,r.width+t*2,t*2,this.seed).style.opacity=`${(75-t*10)/100}`}updated(){super.updated(),this.roAttached||this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.button&&this.ro&&(this.ro.observe(this.button),this.roAttached=!0)}detachResizeListener(){this.button&&this.ro&&this.ro.unobserve(this.button),this.roAttached=!1}};B([D({type:Number}),V(`design:type`,Object)],H.prototype,`elevation`,void 0),B([D({type:Boolean,reflect:!0}),V(`design:type`,Object)],H.prototype,`disabled`,void 0),B([O(`button`),V(`design:type`,HTMLButtonElement)],H.prototype,`button`,void 0),H=B([E(`wired-button`),V(`design:paramtypes`,[])],H);var U=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},W=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},G=class extends A{constructor(){super(),this.disabled=!1,this.placeholder=``,this.type=`text`,this.autocomplete=``,this.autocapitalize=``,this.autocorrect=``,this.required=!1,this.autofocus=!1,this.readonly=!1,this.roAttached=!1,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender(!0)}))}static get styles(){return[k,w`
        :host {
          display: inline-block;
          position: relative;
          padding: 5px;
          font-family: sans-serif;
          width: 150px;
          outline: none;
        }
        :host([disabled]) {
          opacity: 0.6 !important;
          cursor: default;
          pointer-events: none;
        }
        :host([disabled]) svg {
          background: rgba(0, 0, 0, 0.07);
        }
        input {
          display: block;
          width: 100%;
          box-sizing: border-box;
          outline: none;
          border: none;
          font-family: inherit;
          font-size: inherit;
          font-weight: inherit;
          color: inherit;
          padding: 6px;
        }
        input:focus + div path {
          stroke-width: 1.5;
        }
      `]}render(){return v`
    <input name="${this.name}" type="${this.type}" placeholder="${this.placeholder}" ?disabled="${this.disabled}"
      ?required="${this.required}" autocomplete="${this.autocomplete}" ?autofocus="${this.autofocus}" minlength="${this.minlength}"
      maxlength="${this.maxlength}" min="${this.min}" max="${this.max}" step="${this.step}" ?readonly="${this.readonly}"
      size="${this.size}" autocapitalize="${this.autocapitalize}" autocorrect="${this.autocorrect}" 
      @change="${this.refire}" @input="${this.refire}">
    <div id="overlay">
      <svg></svg>
    </div>
    `}get input(){return this.textInput}get value(){let e=this.input;return e&&e.value||``}set value(e){if(this.shadowRoot){let t=this.input;if(t){t.value=e;return}}this.pendingValue=e}firstUpdated(){this.value=this.pendingValue||this.value||this.getAttribute(`value`)||``,delete this.pendingValue}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){R(e,2,2,t[0]-2,t[1]-2,this.seed)}refire(e){e.stopPropagation(),this.fire(e.type,{sourceEvent:e})}focus(){this.textInput?this.textInput.focus():super.focus()}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.roAttached||=(this.textInput&&this.resizeObserver&&this.resizeObserver.observe(this.textInput),!0)}detachResizeListener(){this.textInput&&this.resizeObserver&&this.resizeObserver.unobserve(this.textInput),this.roAttached=!1}};U([D({type:Boolean,reflect:!0}),W(`design:type`,Object)],G.prototype,`disabled`,void 0),U([D({type:String}),W(`design:type`,Object)],G.prototype,`placeholder`,void 0),U([D({type:String}),W(`design:type`,String)],G.prototype,`name`,void 0),U([D({type:String}),W(`design:type`,String)],G.prototype,`min`,void 0),U([D({type:String}),W(`design:type`,String)],G.prototype,`max`,void 0),U([D({type:String}),W(`design:type`,String)],G.prototype,`step`,void 0),U([D({type:String}),W(`design:type`,Object)],G.prototype,`type`,void 0),U([D({type:String}),W(`design:type`,Object)],G.prototype,`autocomplete`,void 0),U([D({type:String}),W(`design:type`,Object)],G.prototype,`autocapitalize`,void 0),U([D({type:String}),W(`design:type`,Object)],G.prototype,`autocorrect`,void 0),U([D({type:Boolean}),W(`design:type`,Object)],G.prototype,`required`,void 0),U([D({type:Boolean}),W(`design:type`,Object)],G.prototype,`autofocus`,void 0),U([D({type:Boolean}),W(`design:type`,Object)],G.prototype,`readonly`,void 0),U([D({type:Number}),W(`design:type`,Number)],G.prototype,`minlength`,void 0),U([D({type:Number}),W(`design:type`,Number)],G.prototype,`maxlength`,void 0),U([D({type:Number}),W(`design:type`,Number)],G.prototype,`size`,void 0),U([O(`input`),W(`design:type`,HTMLInputElement)],G.prototype,`textInput`,void 0),G=U([E(`wired-input`),W(`design:paramtypes`,[])],G);var ft=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pt=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},K=class extends A{constructor(){super(),this.elevation=1,this.roAttached=!1,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender()}))}static get styles(){return[k,w`
        :host {
          display: inline-block;
          position: relative;
          padding: 10px;
        }
        path.cardFill {
          stroke-width: 3.5;
          stroke: var(--wired-card-background-fill);
        }
        path {
          stroke: var(--wired-card-background-fill, currentColor);
        }
      `]}render(){return v`
    <div id="overlay"><svg></svg></div>
    <div style="position: relative;">
      <slot @slotchange="${this.wiredRender}"></slot>
    </div>
    `}updated(e){let t=e.has(`fill`);this.wiredRender(t),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.roAttached||=(this.resizeObserver?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0})),!0)}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler),this.roAttached=!1}canvasSize(){let e=this.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width+(t-1)*2,e.height+(t-1)*2]}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5),r={width:t[0]-(n-1)*2,height:t[1]-(n-1)*2};if(this.fill&&this.fill.trim()){let t=ut([[2,2],[r.width-4,2],[r.width-2,r.height-4],[2,r.height-4]],this.seed);t.classList.add(`cardFill`),e.style.setProperty(`--wired-card-background-fill`,this.fill.trim()),e.appendChild(t)}R(e,2,2,r.width-4,r.height-4,this.seed);for(let t=1;t<n;t++)z(e,t*2,r.height-4+t*2,r.width-4+t*2,r.height-4+t*2,this.seed).style.opacity=`${(85-t*10)/100}`,z(e,r.width-4+t*2,r.height-4+t*2,r.width-4+t*2,t*2,this.seed).style.opacity=`${(85-t*10)/100}`,z(e,t*2,r.height-4+t*2,r.width-4+t*2,r.height-4+t*2,this.seed).style.opacity=`${(85-t*10)/100}`,z(e,r.width-4+t*2,r.height-4+t*2,r.width-4+t*2,t*2,this.seed).style.opacity=`${(85-t*10)/100}`}};ft([D({type:Number}),pt(`design:type`,Object)],K.prototype,`elevation`,void 0),ft([D({type:String}),pt(`design:type`,String)],K.prototype,`fill`,void 0),K=ft([E(`wired-card`),pt(`design:paramtypes`,[])],K);var mt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ht=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},q=class extends A{constructor(){super(...arguments),this.checked=!1,this.disabled=!1}static get styles(){return[k,w`
      :host {
        display: inline-block;
        cursor: pointer;
        position: relative;
        outline: none;
      }
      :host([disabled]) {
        opacity: 0.4 !important;
        cursor: default;
        pointer-events: none;
      }
      :host([disabled]) svg {
        background: rgba(0, 0, 0, 0.07);
      }
      input {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        cursor: pointer;
        opacity: 0;
      }
      .knob {
        transition: transform 0.3s ease;
      }
      .knob path {
        stroke-width: 0.7;
      }
      .knob.checked {
        transform: translateX(48px);
      }
      path.knobfill {
        stroke-width: 3 !important;
        fill: transparent;
      }
      .knob.unchecked path.knobfill {
        stroke: var(--wired-toggle-off-color, gray);
      }
      .knob.checked path.knobfill {
        stroke: var(--wired-toggle-on-color, rgb(63, 81, 181));
      }
      `]}render(){return v`
    <div style="position: relative;">
      <svg></svg>
      <input type="checkbox" .checked="${this.checked}" ?disabled="${this.disabled}"  @change="${this.onChange}">
    </div>
    `}focus(){this.input?this.input.focus():super.focus()}wiredRender(e=!1){super.wiredRender(e),this.refreshKnob()}onChange(){this.checked=this.input.checked,this.refreshKnob(),this.fire(`change`,{checked:this.checked})}canvasSize(){return[80,34]}draw(e,t){R(e,16,8,t[0]-32,18,this.seed).classList.add(`toggle-bar`),this.knob=ct(`g`),this.knob.classList.add(`knob`),e.appendChild(this.knob);let n=dt(16,16,32,32,this.seed);n.classList.add(`knobfill`),this.knob.appendChild(n),lt(this.knob,16,16,32,32,this.seed)}refreshKnob(){if(this.knob){let e=this.knob.classList;this.checked?(e.remove(`unchecked`),e.add(`checked`)):(e.remove(`checked`),e.add(`unchecked`))}}};mt([D({type:Boolean}),ht(`design:type`,Object)],q.prototype,`checked`,void 0),mt([D({type:Boolean,reflect:!0}),ht(`design:type`,Object)],q.prototype,`disabled`,void 0),mt([O(`input`),ht(`design:type`,HTMLInputElement)],q.prototype,`input`,void 0),q=mt([E(`wired-toggle`)],q);var gt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},_t=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},vt=class extends T{constructor(){super(...arguments),this.pages=[],this.pageMap=new Map}static get styles(){return[k,w`
        :host {
          display: block;
          opacity: 1;
        }
        ::slotted(.hidden) {
          display: none !important;
        }
    
        :host ::slotted(.hidden) {
          display: none !important;
        }
        #bar {
          display: -ms-flexbox;
          display: -webkit-flex;
          display: flex;
          -ms-flex-direction: row;
          -webkit-flex-direction: row;
          flex-direction: row;
        }
      `]}render(){return v`
    <div id="bar">
      ${this.pages.map(e=>v`
      <wired-item role="tab" .value="${e.name}" .selected="${e.name===this.selected}" ?aria-selected="${e.name===this.selected}"
        @click="${()=>this.selected=e.name}">${e.label||e.name}</wired-item>
      `)}
    </div>
    <div>
      <slot @slotchange="${this.mapPages}"></slot>
    </div>
    `}mapPages(){if(this.pages=[],this.pageMap.clear(),this.slotElement){let e=this.slotElement.assignedNodes();if(e&&e.length){for(let t=0;t<e.length;t++){let n=e[t];if(n.nodeType===Node.ELEMENT_NODE&&n.tagName.toLowerCase()===`wired-tab`){let e=n;this.pages.push(e);let t=e.getAttribute(`name`)||``;t&&t.trim().split(` `).forEach(t=>{t&&this.pageMap.set(t,e)})}}this.selected||this.pages.length&&(this.selected=this.pages[0].name),this.requestUpdate()}}}firstUpdated(){this.mapPages(),this.tabIndex=+(this.getAttribute(`tabindex`)||0),this.addEventListener(`keydown`,e=>{switch(e.keyCode){case 37:case 38:e.preventDefault(),this.selectPrevious();break;case 39:case 40:e.preventDefault(),this.selectNext();break}})}updated(){let e=this.getElement();for(let t=0;t<this.pages.length;t++){let n=this.pages[t];n===e?n.classList.remove(`hidden`):n.classList.add(`hidden`)}this.current=e||void 0,this.current&&this.current.wiredRender&&requestAnimationFrame(()=>requestAnimationFrame(()=>this.current.wiredRender()))}getElement(){let e;return this.selected&&(e=this.pageMap.get(this.selected)),e||=this.pages[0],e||null}selectPrevious(){let e=this.pages;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.current){t=n;break}t<0?t=0:t===0?t=e.length-1:t--,this.selected=e[t].name||``}}selectNext(){let e=this.pages;if(e.length){let t=-1;for(let n=0;n<e.length;n++)if(e[n]===this.current){t=n;break}t<0||t>=e.length-1?t=0:t++,this.selected=e[t].name||``}}};gt([D({type:String}),_t(`design:type`,String)],vt.prototype,`selected`,void 0),gt([O(`slot`),_t(`design:type`,HTMLSlotElement)],vt.prototype,`slotElement`,void 0),vt=gt([E(`wired-tabs`)],vt);var yt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},bt=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},J=class extends A{constructor(){super(...arguments),this.value=``,this.name=``,this.selected=!1}static get styles(){return[k,w`
      :host {
        display: inline-block;
        font-size: 14px;
        text-align: left;
      }
      button {
        cursor: pointer;
        outline: none;
        overflow: hidden;
        color: inherit;
        user-select: none;
        position: relative;
        font-family: inherit;
        text-align: inherit;
        font-size: inherit;
        letter-spacing: 1.25px;
        padding: 1px 10px;
        min-height: 36px;
        text-transform: inherit;
        background: none;
        border: none;
        transition: background-color 0.3s ease, color 0.3s ease;
        width: 100%;
        box-sizing: border-box;
        white-space: nowrap;
      }
      button.selected {
        color: var(--wired-item-selected-color, #fff);
      }
      button::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: currentColor;
        opacity: 0;
      }
      button span {
        display: inline-block;
        transition: transform 0.2s ease;
        position: relative;
      }
      button:active span {
        transform: scale(1.02);
      }
      #overlay {
        display: none;
      }
      button.selected #overlay {
        display: block;
      }
      svg path {
        stroke: var(--wired-item-selected-bg, #000);
        stroke-width: 2.75;
        fill: transparent;
        transition: transform 0.05s ease;
      }
      @media (hover: hover) {
        button:hover::before {
          opacity: 0.05;
        }
      }
      `]}render(){return v`
    <button class="${this.selected?`selected`:``}">
      <div id="overlay"><svg></svg></div>
      <span><slot></slot></span>
    </button>`}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){let n=ut([[0,0],[t[0],0],[t[0],t[1]],[0,t[1]]],this.seed);e.appendChild(n)}};yt([D(),bt(`design:type`,Object)],J.prototype,`value`,void 0),yt([D(),bt(`design:type`,Object)],J.prototype,`name`,void 0),yt([D({type:Boolean}),bt(`design:type`,Object)],J.prototype,`selected`,void 0),J=yt([E(`wired-item`)],J);var xt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},St=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},Ct=class extends A{constructor(){super(),this.name=``,this.label=``,window.ResizeObserver&&(this.resizeObserver=new window.ResizeObserver(()=>{this.svg&&this.wiredRender()}))}static get styles(){return[k,w`
        :host {
          display: inline-block;
          position: relative;
          padding: 10px;
        }
      `]}render(){return v`
    <div>
      <slot @slotchange="${this.wiredRender}"></slot>
    </div>
    <div id="overlay"><svg></svg></div>
    `}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.resizeObserver&&this.resizeObserver.observe?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0}))}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler)}canvasSize(){let e=this.getBoundingClientRect();return[e.width,e.height]}draw(e,t){R(e,2,2,t[0]-4,t[1]-4,this.seed)}};xt([D({type:String}),St(`design:type`,Object)],Ct.prototype,`name`,void 0),xt([D({type:String}),St(`design:type`,Object)],Ct.prototype,`label`,void 0),Ct=xt([E(`wired-tab`),St(`design:paramtypes`,[])],Ct);var wt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Tt=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},Et=class extends A{constructor(){super(...arguments),this.elevation=1,this.roAttached=!1}static get styles(){return[k,w`
        :host {
          display: block;
          position: relative;
        }
      `]}render(){return v`<svg></svg>`}canvasSize(){let e=this.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width,t*6]}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5);for(let r=0;r<n;r++)z(e,0,r*6+3,t[0],r*6+3,this.seed)}updated(){super.updated(),this.attachResizeListener()}disconnectedCallback(){this.detachResizeListener()}attachResizeListener(){this.roAttached||=(this.resizeObserver?this.resizeObserver.observe(this):this.windowResizeHandler||(this.windowResizeHandler=()=>this.wiredRender(),window.addEventListener(`resize`,this.windowResizeHandler,{passive:!0})),!0)}detachResizeListener(){this.resizeObserver&&this.resizeObserver.unobserve(this),this.windowResizeHandler&&window.removeEventListener(`resize`,this.windowResizeHandler),this.roAttached=!1}};wt([D({type:Number}),Tt(`design:type`,Object)],Et.prototype,`elevation`,void 0),Et=wt([E(`wired-divider`)],Et);var Y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Dt=function(e,t){if(typeof Reflect==`object`&&typeof Reflect.metadata==`function`)return Reflect.metadata(e,t)},X=class extends A{constructor(){super(...arguments),this.elevation=1}static get styles(){return[k,w`
        :host {
          display: inline-block;
          position: relative;
        }
        a, a:hover, a:visited {
          color: inherit;
          outline: none;
          display: inline-block;
          white-space: nowrap;
          text-decoration: none;
          border: none;
        }
        path {
          stroke: var(--wired-link-decoration-color, blue);
          stroke-opacity: 0.45;
        }
        a:focus path {
          stroke-opacity: 1;
        }
      `]}render(){return v`
    <a href="${this.href}" target="${this.target||``}">
      <slot></slot>
      <div id="overlay"><svg></svg></div>
    </a>
    `}focus(){this.anchor?this.anchor.focus():super.focus()}canvasSize(){if(this.anchor){let e=this.anchor.getBoundingClientRect(),t=Math.min(Math.max(1,this.elevation),5);return[e.width,e.height+(t-1)*2]}return this.lastSize}draw(e,t){let n=Math.min(Math.max(1,this.elevation),5),r={width:t[0],height:t[1]-(n-1)*2};for(let t=0;t<n;t++)z(e,0,r.height+t*2-2,r.width,r.height+t*2-2,this.seed),z(e,0,r.height+t*2-2,r.width,r.height+t*2-2,this.seed)}};Y([D({type:Number}),Dt(`design:type`,Object)],X.prototype,`elevation`,void 0),Y([D({type:String}),Dt(`design:type`,String)],X.prototype,`href`,void 0),Y([D({type:String}),Dt(`design:type`,String)],X.prototype,`target`,void 0),Y([O(`a`),Dt(`design:type`,HTMLAnchorElement)],X.prototype,`anchor`,void 0),X=Y([E(`wired-link`)],X);function Z(e,t=2500){let n=document.getElementById(`toast`);n.textContent=e,n.classList.add(`show`),clearTimeout(Z._timer),Z._timer=setTimeout(()=>n.classList.remove(`show`),t)}function Ot(e){return e<1024?e+` B`:e<1024*1024?(e/1024).toFixed(1)+` KB`:(e/1024/1024).toFixed(1)+` MB`}function kt(e){let t=e.split(`.`).pop().toLowerCase();return{ncm:`NCM`,qmc0:`QMC`,qmc3:`QMC`,qmcflac:`QMC`,qmcogg:`QMC`,mflac:`MFLAC`,mgg:`MGG`,mggl:`MGG`,kgm:`KGM`,kgma:`KGM`,vpr:`VPR`,kgg:`KGG`,kwm:`KWM`,tkm:`TKM`}[t]||t.toUpperCase()}var At=[`app`,`settings`,`faq`];function jt(e){At.includes(e)&&(At.forEach(t=>{let n=document.getElementById(`page-`+t);n&&n.classList.toggle(`active`,t===e)}),document.querySelectorAll(`.nav-btn`).forEach(t=>{t.classList.toggle(`active`,t.getAttribute(`data-page`)===e)}),setTimeout(()=>{let t=document.getElementById(`page-`+e);t&&t.querySelectorAll(`wired-button, wired-input, wired-card, wired-toggle, wired-tab, wired-divider`).forEach(e=>{e.wiredRender&&e.wiredRender(!0),e.requestUpdate&&e.requestUpdate()})},100),location.hash!==`#`+e&&history.replaceState(null,``,`#`+e))}document.querySelectorAll(`.nav-btn, .logo[data-page]`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault();let n=e.getAttribute(`data-page`);n&&jt(n)})});var Mt=location.hash.replace(`#`,``);At.includes(Mt)&&jt(Mt);var Q=document.getElementById(`dropZone`),Nt=document.getElementById(`fileInput`),Pt=document.getElementById(`fileListContainer`),Ft=document.getElementById(`fileTableBody`),It=document.getElementById(`fileCount`),$=[];Q.addEventListener(`click`,()=>Nt.click()),Nt.addEventListener(`change`,e=>{Lt(e.target.files),Nt.value=``}),Q.addEventListener(`dragover`,e=>{e.preventDefault(),Q.classList.add(`dragover`)}),Q.addEventListener(`dragleave`,()=>{Q.classList.remove(`dragover`)}),Q.addEventListener(`drop`,e=>{e.preventDefault(),Q.classList.remove(`dragover`),e.dataTransfer.files.length>0&&Lt(e.dataTransfer.files)});function Lt(e){for(let t of e){let e=Date.now()+Math.random();$.push({id:e,name:t.name,size:t.size,format:kt(t.name),status:`pending`,blobUrl:null,originalFile:t})}Rt(),Z(`已添加 ${e.length} 个文件`)}function Rt(){It.textContent=$.length,Pt.style.display=$.length>0?`block`:`none`,Ft.innerHTML=$.map(e=>{let t={pending:`⏳ 待解密`,processing:`🔄 解密中`,done:`✅ 已解密`,error:`❌ 失败`}[e.status]||e.status,n=e.status===`done`?`<wired-button elevation="1" data-action="download" data-id="${e.id}">⬇️ 下载</wired-button>`:e.status===`pending`?`<wired-button elevation="1" data-action="decrypt" data-id="${e.id}">🔓 解密</wired-button>`:e.status===`error`?`<wired-button elevation="1" data-action="retry" data-id="${e.id}">🔄 重试</wired-button>`:`<span style="color:#999;">...</span>`;return`
      <tr class="file-row" data-id="${e.id}">
        <td>${zt(e.name)}</td>
        <td><span style="font-weight:bold; color:#555;">${e.format}</span></td>
        <td>${Ot(e.size)}</td>
        <td><span class="file-status ${e.status}">${t}</span></td>
        <td>${n}</td>
      </tr>
    `}).join(``),Ft.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation();let n=e.getAttribute(`data-action`),r=parseFloat(e.getAttribute(`data-id`));n===`decrypt`||n===`retry`?Bt(r):n===`download`&&Vt(r)})}),setTimeout(()=>{Ft.querySelectorAll(`wired-button`).forEach(e=>{e.wiredRender&&e.wiredRender(!0)})},50)}function zt(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function Bt(e){let t=$.find(t=>t.id===e);t&&(t.status=`processing`,Rt(),setTimeout(()=>{if(Math.random()>.1){t.status=`done`;let e=new Blob([t.originalFile],{type:`audio/mpeg`});t.blobUrl=URL.createObjectURL(e),t.decryptedName=t.name.replace(/\.[^.]+$/,`.flac`),Z(`✅ ${t.name} 解密成功`)}else t.status=`error`,Z(`❌ ${t.name} 解密失败`);Rt()},1200+Math.random()*800))}function Vt(e){let t=$.find(t=>t.id===e);if(!t||!t.blobUrl)return;let n=document.createElement(`a`);n.href=t.blobUrl,n.download=t.decryptedName||t.name,document.body.appendChild(n),n.click(),document.body.removeChild(n),Z(`⬇️ 正在下载 ${t.decryptedName}`)}document.getElementById(`decryptAllBtn`).addEventListener(`click`,()=>{let e=$.filter(e=>e.status===`pending`||e.status===`error`);if(e.length===0){Z(`没有待解密的文件`);return}Z(`开始解密 ${e.length} 个文件...`),e.forEach((e,t)=>{setTimeout(()=>Bt(e.id),t*300)})}),document.getElementById(`clearAllBtn`).addEventListener(`click`,()=>{$.forEach(e=>{e.blobUrl&&URL.revokeObjectURL(e.blobUrl)}),$=[],Rt(),Z(`已清空文件列表`)}),document.getElementById(`saveSettingsBtn`).addEventListener(`click`,()=>{Z(`✅ 设置已保存`)}),document.getElementById(`resetSettingsBtn`).addEventListener(`click`,()=>{document.querySelectorAll(`#page-settings wired-input`).forEach(e=>{e.value=``,e.requestUpdate&&e.requestUpdate()}),Z(`设置已重置`)}),window.addEventListener(`DOMContentLoaded`,()=>{setTimeout(()=>{document.querySelectorAll(`wired-button, wired-input, wired-card, wired-toggle, wired-tabs`).forEach(e=>{e.wiredRender&&e.wiredRender(!0),e.requestUpdate&&e.requestUpdate()})},200),console.log(`🎵 音乐解锁 (Unlock Music) — 手绘风复刻版`),console.log(`UI 组件：wired-elements (RoughJS + Lit)`),console.log(`原项目：https://um-react.netlify.app/`)});var Ht;window.addEventListener(`resize`,()=>{clearTimeout(Ht),Ht=setTimeout(()=>{document.querySelectorAll(`wired-button, wired-input, wired-card, wired-toggle, wired-tab, wired-divider`).forEach(e=>{e.wiredRender&&e.wiredRender(!0)})},200)});