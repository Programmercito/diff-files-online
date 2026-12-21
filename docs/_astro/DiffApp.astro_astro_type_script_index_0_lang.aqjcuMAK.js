class Te{diff(e,t,o={}){let s;typeof o=="function"?(s=o,o={}):"callback"in o&&(s=o.callback);const l=this.castInput(e,o),i=this.castInput(t,o),a=this.removeEmpty(this.tokenize(l,o)),r=this.removeEmpty(this.tokenize(i,o));return this.diffWithOptionsObj(a,r,o,s)}diffWithOptionsObj(e,t,o,s){var l;const i=u=>{if(u=this.postProcess(u,o),s){setTimeout(function(){s(u)},0);return}else return u},a=t.length,r=e.length;let c=1,f=a+r;o.maxEditLength!=null&&(f=Math.min(f,o.maxEditLength));const d=(l=o.timeout)!==null&&l!==void 0?l:1/0,p=Date.now()+d,g=[{oldPos:-1,lastComponent:void 0}];let h=this.extractCommon(g[0],t,e,0,o);if(g[0].oldPos+1>=r&&h+1>=a)return i(this.buildValues(g[0].lastComponent,t,e));let $=-1/0,B=1/0;const O=()=>{for(let u=Math.max($,-c);u<=Math.min(B,c);u+=2){let b;const T=g[u-1],k=g[u+1];T&&(g[u-1]=void 0);let D=!1;if(k){const q=k.oldPos-u;D=k&&0<=q&&q<a}const I=T&&T.oldPos+1<r;if(!D&&!I){g[u]=void 0;continue}if(!I||D&&T.oldPos<k.oldPos?b=this.addToPath(k,!0,!1,0,o):b=this.addToPath(T,!1,!0,1,o),h=this.extractCommon(b,t,e,u,o),b.oldPos+1>=r&&h+1>=a)return i(this.buildValues(b.lastComponent,t,e))||!0;g[u]=b,b.oldPos+1>=r&&(B=Math.min(B,u-1)),h+1>=a&&($=Math.max($,u+1))}c++};if(s)(function u(){setTimeout(function(){if(c>f||Date.now()>p)return s(void 0);O()||u()},0)})();else for(;c<=f&&Date.now()<=p;){const u=O();if(u)return u}}addToPath(e,t,o,s,l){const i=e.lastComponent;return i&&!l.oneChangePerToken&&i.added===t&&i.removed===o?{oldPos:e.oldPos+s,lastComponent:{count:i.count+1,added:t,removed:o,previousComponent:i.previousComponent}}:{oldPos:e.oldPos+s,lastComponent:{count:1,added:t,removed:o,previousComponent:i}}}extractCommon(e,t,o,s,l){const i=t.length,a=o.length;let r=e.oldPos,c=r-s,f=0;for(;c+1<i&&r+1<a&&this.equals(o[r+1],t[c+1],l);)c++,r++,f++,l.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return f&&!l.oneChangePerToken&&(e.lastComponent={count:f,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=r,c}equals(e,t,o){return o.comparator?o.comparator(e,t):e===t||!!o.ignoreCase&&e.toLowerCase()===t.toLowerCase()}removeEmpty(e){const t=[];for(let o=0;o<e.length;o++)e[o]&&t.push(e[o]);return t}castInput(e,t){return e}tokenize(e,t){return Array.from(e)}join(e){return e.join("")}postProcess(e,t){return e}get useLongestToken(){return!1}buildValues(e,t,o){const s=[];let l;for(;e;)s.push(e),l=e.previousComponent,delete e.previousComponent,e=l;s.reverse();const i=s.length;let a=0,r=0,c=0;for(;a<i;a++){const f=s[a];if(f.removed)f.value=this.join(o.slice(c,c+f.count)),c+=f.count;else{if(!f.added&&this.useLongestToken){let d=t.slice(r,r+f.count);d=d.map(function(p,g){const h=o[c+g];return h.length>p.length?h:p}),f.value=this.join(d)}else f.value=this.join(t.slice(r,r+f.count));r+=f.count,f.added||(c+=f.count)}}return s}}function fe(n,e){let t;for(t=0;t<n.length&&t<e.length;t++)if(n[t]!=e[t])return n.slice(0,t);return n.slice(0,t)}function de(n,e){let t;if(!n||!e||n[n.length-1]!=e[e.length-1])return"";for(t=0;t<n.length&&t<e.length;t++)if(n[n.length-(t+1)]!=e[e.length-(t+1)])return n.slice(-t);return n.slice(-t)}function X(n,e,t){if(n.slice(0,e.length)!=e)throw Error(`string ${JSON.stringify(n)} doesn't start with prefix ${JSON.stringify(e)}; this is a bug`);return t+n.slice(e.length)}function Y(n,e,t){if(!e)return n+t;if(n.slice(-e.length)!=e)throw Error(`string ${JSON.stringify(n)} doesn't end with suffix ${JSON.stringify(e)}; this is a bug`);return n.slice(0,-e.length)+t}function W(n,e){return X(n,e,"")}function z(n,e){return Y(n,e,"")}function ue(n,e){return e.slice(0,Ae(n,e))}function Ae(n,e){let t=0;n.length>e.length&&(t=n.length-e.length);let o=e.length;n.length<e.length&&(o=n.length);const s=Array(o);let l=0;s[0]=0;for(let i=1;i<o;i++){for(e[i]==e[l]?s[i]=s[l]:s[i]=l;l>0&&e[i]!=e[l];)l=s[l];e[i]==e[l]&&l++}l=0;for(let i=t;i<n.length;i++){for(;l>0&&n[i]!=e[l];)l=s[l];n[i]==e[l]&&l++}return l}function ke(n,e){const t=[];for(const o of Array.from(e.segment(n))){const s=o.segment;t.length&&/\s/.test(t[t.length-1])&&/\s/.test(s)?t[t.length-1]+=s:t.push(s)}return t}function K(n,e){if(e)return A(n,e)[1];let t;for(t=n.length-1;t>=0&&n[t].match(/\s/);t--);return n.substring(t+1)}function S(n,e){if(e)return A(n,e)[0];const t=n.match(/^\s*/);return t?t[0]:""}function A(n,e){if(!e)return[S(n),K(n)];if(e.resolvedOptions().granularity!="word")throw new Error('The segmenter passed must have a granularity of "word"');const t=ke(n,e),o=t[0],s=t[t.length-1],l=/\s/.test(o)?o:"",i=/\s/.test(s)?s:"";return[l,i]}const me="a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}",Ne=new RegExp(`[${me}]+|\\s+|[^${me}]`,"ug");class Re extends Te{equals(e,t,o){return o.ignoreCase&&(e=e.toLowerCase(),t=t.toLowerCase()),e.trim()===t.trim()}tokenize(e,t={}){let o;if(t.intlSegmenter){const i=t.intlSegmenter;if(i.resolvedOptions().granularity!="word")throw new Error('The segmenter passed must have a granularity of "word"');o=ke(e,i)}else o=e.match(Ne)||[];const s=[];let l=null;return o.forEach(i=>{/\s/.test(i)?l==null?s.push(i):s.push(s.pop()+i):l!=null&&/\s/.test(l)?s[s.length-1]==l?s.push(s.pop()+i):s.push(l+i):s.push(i),l=i}),s}join(e){return e.map((t,o)=>o==0?t:t.replace(/^\s+/,"")).join("")}postProcess(e,t){if(!e||t.oneChangePerToken)return e;let o=null,s=null,l=null;return e.forEach(i=>{i.added?s=i:i.removed?l=i:((s||l)&&pe(o,l,s,i,t.intlSegmenter),o=i,s=null,l=null)}),(s||l)&&pe(o,l,s,null,t.intlSegmenter),e}}const je=new Re;function He(n,e,t){return je.diff(n,e,t)}function pe(n,e,t,o,s){if(e&&t){const[l,i]=A(e.value,s),[a,r]=A(t.value,s);if(n){const c=fe(l,a);n.value=Y(n.value,a,c),e.value=W(e.value,c),t.value=W(t.value,c)}if(o){const c=de(i,r);o.value=X(o.value,r,c),e.value=z(e.value,c),t.value=z(t.value,c)}}else if(t){if(n){const l=S(t.value,s);t.value=t.value.substring(l.length)}if(o){const l=S(o.value,s);o.value=o.value.substring(l.length)}}else if(n&&o){const l=S(o.value,s),[i,a]=A(e.value,s),r=fe(l,i);e.value=W(e.value,r);const c=de(W(l,r),a);e.value=z(e.value,c),o.value=X(o.value,l,c),n.value=Y(n.value,l,l.slice(0,l.length-c.length))}else if(o){const l=S(o.value,s),i=K(e.value,s),a=ue(i,l);e.value=z(e.value,a)}else if(n){const l=K(n.value,s),i=S(e.value,s),a=ue(l,i);e.value=W(e.value,a)}}class Oe extends Te{constructor(){super(...arguments),this.tokenize=Fe}equals(e,t,o){return o.ignoreWhitespace?((!o.newlineIsToken||!e.includes(`
`))&&(e=e.trim()),(!o.newlineIsToken||!t.includes(`
`))&&(t=t.trim())):o.ignoreNewlineAtEof&&!o.newlineIsToken&&(e.endsWith(`
`)&&(e=e.slice(0,-1)),t.endsWith(`
`)&&(t=t.slice(0,-1))),super.equals(e,t,o)}}const qe=new Oe;function ze(n,e,t){return qe.diff(n,e,t)}function Fe(n,e){e.stripTrailingCr&&(n=n.replace(/\r\n/g,`
`));const t=[],o=n.split(/(\n|\r\n)/);o[o.length-1]||o.pop();for(let s=0;s<o.length;s++){const l=o[s];s%2&&!e.newlineIsToken?t[t.length-1]+=l:t.push(l)}return t}const Ue=`// Original server configuration
const serverConfig = {
  port: 8080,
  host: "localhost",
  environment: "development",
  database: {
    client: "sqlite3",
    connection: {
      filename: "./dev.sqlite3"
    },
    useNullAsDefault: true
  },
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  },
  features: {
    websockets: false,
    analytics: false,
    debugMode: true
  },
  maxConnections: 100,
  timeout: 5000
};

console.log("Server started on port: " + serverConfig.port);`,Ve=`// Updated server configuration (Production)
const serverConfig = {
  port: 443,
  host: "api.mydomain.com",
  environment: "production",
  database: {
    client: "pg",
    connection: process.env.DATABASE_URL,
    pool: { min: 2, max: 10 }
  },
  cors: {
    origin: ["https://mydomain.com", "https://admin.mydomain.com"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  },
  features: {
    websockets: true,
    analytics: true,
    debugMode: false
  },
  maxConnections: 1000,
  timeout: 3000,
  ssl: {
    cert: "/etc/ssl/certs/server.crt",
    key: "/etc/ssl/private/server.key"
  }
};

console.log(\`Server for \${serverConfig.environment} running on port \${serverConfig.port}\`);`,ee=document.getElementById("btn-view-side"),te=document.getElementById("btn-view-unified"),_e=document.getElementById("btn-toggle-inputs"),ge=document.getElementById("btn-toggle-inputs-icon"),he=document.getElementById("btn-toggle-inputs-text"),P=document.getElementById("inputs-panel-wrapper"),ne=document.getElementById("btn-load-example"),Ge=document.getElementById("btn-clear"),Je=document.getElementById("btn-swap"),F=document.getElementById("btn-theme"),xe=document.getElementById("btn-copy-changes"),ve=document.getElementById("btn-download-diff"),be=document.getElementById("font-size-select"),we=document.getElementById("language-select"),M=document.getElementById("diff-tool"),L=document.getElementById("text-input-left"),C=document.getElementById("text-input-right"),ie=document.getElementById("file-input-left"),re=document.getElementById("file-input-right"),N=document.getElementById("file-name-left-container"),R=document.getElementById("file-name-right-container"),j=document.getElementById("file-name-left"),H=document.getElementById("file-name-right"),G=document.getElementById("btn-copy-left"),J=document.getElementById("btn-copy-right"),Le=document.getElementById("stats-removed"),ye=document.getElementById("stats-added"),Z=document.getElementById("stats-no-changes"),Ie=document.getElementById("diff-search"),Ee=document.getElementById("diff-output-headers"),Ze=document.getElementById("diff-render-container"),w=document.getElementById("diff-output-pane"),oe=document.getElementById("change-map"),$e=document.getElementById("change-position"),Be=document.getElementById("change-previous"),Pe=document.getElementById("change-next");let v=[],E=-1;function Ce(){const n=Array.from(w.children);v=n.filter(e=>e.querySelector('[class*="bg-[#ffebe9]"], [class*="bg-[#e6ffec]"]')||e.className.includes("bg-[#ffebe9]")||e.className.includes("bg-[#e6ffec]")),E=-1,oe.replaceChildren(),v.forEach((e,t)=>{const o=document.createElement("button");o.type="button",o.className=`change-marker ${e.className.includes("bg-[#ffebe9]")||e.querySelector('[class*="bg-[#ffebe9]"]')?"is-removed":"is-added"}`,o.style.left=`${n.indexOf(e)/Math.max(n.length-1,1)*100}%`,o.setAttribute("aria-label",`Go to change ${t+1}`),o.title=`Change ${t+1}`,o.addEventListener("click",()=>ae(t)),oe.appendChild(o)}),Be.disabled=Pe.disabled=v.length===0,$e.textContent=`0 / ${v.length}`}function ae(n){if(!v.length)return;E=(n+v.length)%v.length;const e=v[E];Ze.scrollTo({top:e.offsetTop-w.offsetTop,behavior:"smooth"}),$e.textContent=`${E+1} / ${v.length}`,oe.querySelectorAll("button").forEach((t,o)=>t.classList.toggle("is-active",o===E))}Be.addEventListener("click",()=>ae(E<0?v.length-1:E-1));Pe.addEventListener("click",()=>ae(E+1));const Qe=document.getElementById("drop-zone-left"),Xe=document.getElementById("drop-zone-right");let ce="side",Q=!1,m="",U="auto",se=[];function V(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function x(n){const e=V(n);return U==="plain"||(U==="auto"?Ye():U)==="plain"?e:e.replace(/(\/\/.*|#.*|&lt;!--.*?--&gt;)/g,'<span class="syntax-comment">$1</span>').replace(/(&quot;.*?&quot;|&#039;.*?&#039;|`.*?`)/g,'<span class="syntax-string">$1</span>').replace(/\b(\d+(?:\.\d+)?)\b/g,'<span class="syntax-number">$1</span>').replace(/\b(const|let|var|function|return|if|else|for|while|new|class|import|from|export|true|false|null|undefined)\b/g,'<span class="syntax-keyword">$1</span>')}function Ye(){const n=`${j.innerText} ${H.innerText}`.toLowerCase();return n.includes(".json")?"json":n.includes(".css")?"css":n.includes(".html")||n.includes(".htm")?"html":n.includes(".js")||n.includes(".ts")||n.includes(".jsx")||n.includes(".tsx")?"javascript":"plain"}function Se(n,e,t){n.textContent=e,window.setTimeout(()=>{n.textContent=t},1800)}function le(n,e){const t=He(n,e);let o=0,s=0,l=0;for(const f of t)f.added?o+=f.value.length:f.removed?s+=f.value.length:l+=f.value.length;const i=Math.max(n.length,e.length);if((i>0?l/i:1)<.35)return{leftHTML:V(n),rightHTML:V(e)};let r="",c="";for(const f of t){const d=V(f.value);f.removed?r+=`<span class="bg-[rgba(248,81,73,0.4)] text-[#ff9e9a] rounded px-0.5 font-semibold">${d}</span>`:f.added?c+=`<span class="bg-[rgba(46,160,67,0.4)] text-[#acf2bd] rounded px-0.5 font-semibold">${d}</span>`:(r+=d,c+=d)}return{leftHTML:r,rightHTML:c}}function Ke(n,e){let t;return function(...s){const l=()=>{clearTimeout(t),n(...s)};clearTimeout(t),t=setTimeout(l,e)}}function _(n,e){const t=new FileReader;t.onload=o=>{const s=o.target?.result;e==="left"?(L.value=s,j.innerText=n.name,N.classList.remove("hidden")):(C.value=s,H.innerText=n.name,R.classList.remove("hidden")),y()},t.readAsText(n)}[{zone:Qe,input:ie,side:"left"},{zone:Xe,input:re,side:"right"}].forEach(({zone:n,input:e,side:t})=>{e.addEventListener("change",o=>{const s=e.files?.[0];s&&_(s,t)}),n.addEventListener("dragover",o=>{o.preventDefault(),n.classList.add("border-[#58a6ff]","bg-indigo-500/5")}),n.addEventListener("dragleave",()=>{n.classList.remove("border-[#58a6ff]","bg-indigo-500/5")}),n.addEventListener("drop",o=>{o.preventDefault(),n.classList.remove("border-[#58a6ff]","bg-indigo-500/5");const s=o.dataTransfer?.files?.[0];s&&_(s,t)})});function y(){const n=L.value,e=C.value;if(!n&&!e){se=[],w.innerHTML=`
        <div class="p-8 text-center text-[#8b949e] italic">
          Introduce textos en los editores de arriba para ver las diferencias.
        </div>
      `,Le.innerText="0",ye.innerText="0",Z.classList.add("hidden"),Ce();return}const t=ze(n,e);se=t;let o=0,s=0;t.forEach(l=>{const i=l.value.split(`
`);i.length>0&&i[i.length-1]===""&&i.pop(),l.removed?o+=i.length:l.added&&(s+=i.length)}),Le.innerText=o.toString(),ye.innerText=s.toString(),o===0&&s===0&&(n||e)?Z.classList.remove("hidden"):Z.classList.add("hidden"),ce==="side"?(Ee.classList.remove("hidden"),w.classList.remove("w-full"),et(t)):(Ee.classList.add("hidden"),w.classList.add("w-full"),tt(t)),Ce()}function et(n){let e=1,t=1,o="";for(let s=0;s<n.length;s++){const l=n[s],i=n[s+1],a=l.value.split(`
`);if(a.length>0&&a[a.length-1]===""&&a.pop(),l.removed&&i&&i.added){const r=i.value.split(`
`);r.length>0&&r[r.length-1]===""&&r.pop();const c=Math.max(a.length,r.length);for(let f=0;f<c;f++){const d=f<a.length,p=f<r.length,g=d?a[f]:"",h=p?r[f]:"";let $=x(g),B=x(h);if(d&&p){const I=le(g,h);$=I.leftHTML,B=I.rightHTML}if(m){const I=g.toLowerCase().includes(m),q=h.toLowerCase().includes(m);if(!I&&!q){d&&e++,p&&t++;continue}}const O=d?"bg-[#ffebe9]/10 text-[#ff7b72]":"bg-[#161b22]/20 opacity-30",u=p?"bg-[#e6ffec]/10 text-[#7ee787]":"bg-[#161b22]/20 opacity-30",b=d?"bg-[#ffebe9]/15 text-[#ff7b72]":"",T=p?"bg-[#e6ffec]/15 text-[#7ee787]":"",k=d?"text-[#ff7b72] font-semibold":"text-[#8b949e]/10",D=p?"text-[#7ee787] font-semibold":"text-[#8b949e]/10";o+=`
            <div class="diff-side-row flex w-full divide-x divide-[#30363d] hover:bg-[#161b22]/10">
              <!-- Left Cell -->
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 ${O}">
                <span class="w-10 select-none text-right pr-3 text-[#8b949e] font-mono flex-shrink-0 ${b}">${d?e++:""}</span>
                <span class="w-4 select-none text-center font-mono flex-shrink-0 ${k}">${d?"-":""}</span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${$}</pre>
              </div>
              <!-- Right Cell -->
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 ${u}">
                <span class="w-10 select-none text-right pr-3 pl-4 text-[#8b949e] font-mono flex-shrink-0 ${T}">${p?t++:""}</span>
                <span class="w-4 select-none text-center font-mono flex-shrink-0 ${D}">${p?"+":""}</span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${B}</pre>
              </div>
            </div>
          `}s++}else if(l.removed)for(const r of a){if(m&&!r.toLowerCase().includes(m)){e++;continue}o+=`
            <div class="diff-side-row flex w-full divide-x divide-[#30363d] hover:bg-[#161b22]/10">
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 bg-[#ffebe9]/10 text-[#ff7b72]">
                <span class="w-10 select-none text-right pr-3 text-[#ff7b72] bg-[#ffebe9]/15 font-mono flex-shrink-0">${e++}</span>
                <span class="w-4 select-none text-center text-[#ff7b72] font-semibold font-mono flex-shrink-0">-</span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${x(r)}</pre>
              </div>
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 bg-[#161b22]/20 opacity-30">
                <span class="w-10 select-none text-right pr-3 pl-4 text-[#8b949e] font-mono flex-shrink-0"></span>
                <span class="w-4 select-none text-center text-[#8b949e]/10 font-mono flex-shrink-0"></span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]"></pre>
              </div>
            </div>
          `}else if(l.added)for(const r of a){if(m&&!r.toLowerCase().includes(m)){t++;continue}o+=`
            <div class="diff-side-row flex w-full divide-x divide-[#30363d] hover:bg-[#161b22]/10">
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 bg-[#161b22]/20 opacity-30">
                <span class="w-10 select-none text-right pr-3 text-[#8b949e] font-mono flex-shrink-0"></span>
                <span class="w-4 select-none text-center text-[#8b949e]/10 font-mono flex-shrink-0"></span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]"></pre>
              </div>
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 bg-[#e6ffec]/10 text-[#7ee787]">
                <span class="w-10 select-none text-right pr-3 pl-4 text-[#7ee787] bg-[#e6ffec]/15 font-mono flex-shrink-0">${t++}</span>
                <span class="w-4 select-none text-center text-[#7ee787] font-semibold font-mono flex-shrink-0">+</span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${x(r)}</pre>
              </div>
            </div>
          `}else for(const r of a){if(m&&!r.toLowerCase().includes(m)){e++,t++;continue}o+=`
            <div class="diff-side-row flex w-full divide-x divide-[#30363d] hover:bg-[#161b22]/10">
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 text-[#8b949e]">
                <span class="w-10 select-none text-right pr-3 text-[#8b949e] font-mono flex-shrink-0">${e++}</span>
                <span class="w-4 select-none text-center text-[#8b949e]/20 font-mono flex-shrink-0"></span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${x(r)}</pre>
              </div>
              <div class="flex-1 flex min-w-0 py-0.5 pr-2 text-[#8b949e]">
                <span class="w-10 select-none text-right pr-3 pl-4 text-[#8b949e] font-mono flex-shrink-0">${t++}</span>
                <span class="w-4 select-none text-center text-[#8b949e]/20 font-mono flex-shrink-0"></span>
                <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${x(r)}</pre>
              </div>
            </div>
          `}}o?w.innerHTML=o:w.innerHTML='<div class="p-8 text-center text-[#8b949e] italic">No se encontraron líneas que coincidan con la búsqueda.</div>'}function tt(n){let e=1,t=1,o="";for(let s=0;s<n.length;s++){const l=n[s],i=n[s+1],a=l.value.split(`
`);if(a.length>0&&a[a.length-1]===""&&a.pop(),l.removed&&i&&i.added){const r=i.value.split(`
`);r.length>0&&r[r.length-1]===""&&r.pop();for(let c=0;c<a.length;c++){const f=a[c];if(m&&!f.toLowerCase().includes(m)){e++;continue}let d=x(f);c<r.length&&(d=le(f,r[c]).leftHTML),o+=`
            <div class="flex w-full py-0.5 pr-2 bg-[#ffebe9]/10 text-[#ff7b72] border-l-2 border-[#ff7b72]/50 hover:bg-[#ffebe9]/15">
              <span class="w-10 select-none text-right pr-3 text-[#ff7b72] bg-[#ffebe9]/15 font-mono flex-shrink-0">${e++}</span>
              <span class="w-10 select-none text-right pr-3 text-[#8b949e]/10 font-mono flex-shrink-0"></span>
              <span class="w-4 select-none text-center text-[#ff7b72] font-semibold font-mono flex-shrink-0">-</span>
              <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${d}</pre>
            </div>
          `}for(let c=0;c<r.length;c++){const f=r[c];if(m&&!f.toLowerCase().includes(m)){t++;continue}let d=x(f);c<a.length&&(d=le(a[c],f).rightHTML),o+=`
            <div class="flex w-full py-0.5 pr-2 bg-[#e6ffec]/10 text-[#7ee787] border-l-2 border-[#7ee787]/50 hover:bg-[#e6ffec]/15">
              <span class="w-10 select-none text-right pr-3 text-[#8b949e]/10 font-mono flex-shrink-0"></span>
              <span class="w-10 select-none text-right pr-3 text-[#7ee787] bg-[#e6ffec]/15 font-mono flex-shrink-0">${t++}</span>
              <span class="w-4 select-none text-center text-[#7ee787] font-semibold font-mono flex-shrink-0">+</span>
              <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${d}</pre>
            </div>
          `}s++}else if(l.removed)for(const r of a){if(m&&!r.toLowerCase().includes(m)){e++;continue}o+=`
            <div class="flex w-full py-0.5 pr-2 bg-[#ffebe9]/10 text-[#ff7b72] border-l-2 border-[#ff7b72]/50 hover:bg-[#ffebe9]/15">
              <span class="w-10 select-none text-right pr-3 text-[#ff7b72] bg-[#ffebe9]/15 font-mono flex-shrink-0">${e++}</span>
              <span class="w-10 select-none text-right pr-3 text-[#8b949e]/10 font-mono flex-shrink-0"></span>
              <span class="w-4 select-none text-center text-[#ff7b72] font-semibold font-mono flex-shrink-0">-</span>
              <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${x(r)}</pre>
            </div>
          `}else if(l.added)for(const r of a){if(m&&!r.toLowerCase().includes(m)){t++;continue}o+=`
            <div class="flex w-full py-0.5 pr-2 bg-[#e6ffec]/10 text-[#7ee787] border-l-2 border-[#7ee787]/50 hover:bg-[#e6ffec]/15">
              <span class="w-10 select-none text-right pr-3 text-[#8b949e]/10 font-mono flex-shrink-0"></span>
              <span class="w-10 select-none text-right pr-3 text-[#7ee787] bg-[#e6ffec]/15 font-mono flex-shrink-0">${t++}</span>
              <span class="w-4 select-none text-center text-[#7ee787] font-semibold font-mono flex-shrink-0">+</span>
              <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${x(r)}</pre>
            </div>
          `}else for(const r of a){if(m&&!r.toLowerCase().includes(m)){e++,t++;continue}o+=`
            <div class="flex w-full py-0.5 pr-2 text-[#8b949e] hover:bg-[#161b22]/10">
              <span class="w-10 select-none text-right pr-3 text-[#8b949e] font-mono flex-shrink-0">${e++}</span>
              <span class="w-10 select-none text-right pr-3 text-[#8b949e] font-mono flex-shrink-0">${t++}</span>
              <span class="w-4 select-none text-center text-[#8b949e]/20 font-mono flex-shrink-0"></span>
              <pre class="flex-1 overflow-x-auto whitespace-pre font-mono scrollbar-none text-[#c9d1d9]">${x(r)}</pre>
            </div>
          `}}o?w.innerHTML=o:w.innerHTML='<div class="p-8 text-center text-[#8b949e] italic">No matching lines found.</div>'}const Me=Ke(y,150);L.addEventListener("input",Me);C.addEventListener("input",Me);Ie.addEventListener("input",n=>{m=n.target.value.toLowerCase(),y()});function De(n,e){n.className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 sm:px-4 text-xs sm:text-sm font-semibold transition-all duration-200 bg-[#21262d] text-[#c9d1d9] border border-[#8b949e]/40 shadow-sm",e.className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 sm:px-4 text-xs sm:text-sm font-medium text-[#8b949e] hover:text-[#c9d1d9] bg-transparent border-0 transition-all duration-200"}ee.addEventListener("click",()=>{ce="side",De(ee,te),y()});te.addEventListener("click",()=>{ce="unified",De(te,ee),y()});_e.addEventListener("click",()=>{Q=!Q,Q?(P.style.gridTemplateRows="0fr",P.style.opacity="0",P.style.marginBottom="0px",he.innerText="Show Inputs",ge.setAttribute("d","M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18")):(P.style.gridTemplateRows="1fr",P.style.opacity="1",P.style.marginBottom="24px",he.innerText="Hide Inputs",ge.setAttribute("d","M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"))});G.addEventListener("click",()=>{navigator.clipboard.writeText(L.value),G.innerText="Copied!",setTimeout(()=>{G.innerText="Copy"},2e3)});J.addEventListener("click",()=>{navigator.clipboard.writeText(C.value),J.innerText="Copied!",setTimeout(()=>{J.innerText="Copy"},2e3)});Je.addEventListener("click",()=>{[L.value,C.value]=[C.value,L.value],[j.innerText,H.innerText]=[H.innerText,j.innerText];const n=N.classList.contains("hidden");N.classList.toggle("hidden",R.classList.contains("hidden")),R.classList.toggle("hidden",n),ie.value="",re.value="",y()});Ge.addEventListener("click",()=>{L.value="",C.value="",ie.value="",re.value="",N.classList.add("hidden"),R.classList.add("hidden"),Ie.value="",m="",y(),L.focus()});be.addEventListener("change",()=>{M.style.setProperty("--diff-font-size",be.value)});we.addEventListener("change",()=>{U=we.value,y()});F.addEventListener("click",()=>{const n=document.body.classList.toggle("light-theme");F.textContent=n?"☾":"☼",F.title=n?"Switch to dark theme":"Switch to light theme",localStorage.setItem("diff-theme",n?"light":"dark")});function We(){return se.filter(n=>n.added||n.removed).map(n=>n.value.split(`
`).filter((e,t,o)=>!(t===o.length-1&&e==="")).map(e=>`${n.removed?"-":"+"} ${e}`).join(`
`)).join(`
`)}xe.addEventListener("click",async()=>{const n=We();n&&(await navigator.clipboard.writeText(n),Se(xe,"Copied!","Copy changes"))});ve.addEventListener("click",()=>{const n=We()||"No changes found.",e=new Blob([n],{type:"text/plain;charset=utf-8"}),t=URL.createObjectURL(e),o=document.createElement("a");o.href=t,o.download="comparison.diff",o.click(),URL.revokeObjectURL(t),Se(ve,"Downloaded!","Download diff")});localStorage.getItem("diff-theme")==="light"&&(document.body.classList.add("light-theme"),F.textContent="☾");["dragenter","dragover"].forEach(n=>{M.addEventListener(n,e=>{e.preventDefault(),M.classList.add("drag-active")})});["dragleave","drop"].forEach(n=>{M.addEventListener(n,e=>{e.preventDefault(),M.classList.remove("drag-active")})});M.addEventListener("drop",n=>{if(n.target.closest(".drag-zone"))return;const e=Array.from(n.dataTransfer?.files??[]).slice(0,2);e[0]&&_(e[0],"left"),e[1]&&_(e[1],"right")});ne.addEventListener("click",()=>{L.value=Ue,C.value=Ve,j.innerText="config_original.js",N.classList.remove("hidden"),H.innerText="config_production.js",R.classList.remove("hidden"),y()});document.readyState==="loading"?window.addEventListener("DOMContentLoaded",()=>{ne.click()}):ne.click();
