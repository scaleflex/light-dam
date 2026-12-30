const s={render(){return`
      <section class="hero">
        <div class="hero-inner">
          <div class="hero-badge">@scaleflex/light-dam</div>
          <h1><span class="gradient-text">Light DAM</span></h1>
          <p>A lightweight, embeddable Digital Asset Manager as a single Web Component. Browse folders, manage assets (rename, move, delete, favourite), and upload — built on <code>@scaleflex/dam-core</code>, in one HTML tag.</p>
          <div class="hero-actions">
            <a href="#/demo" class="btn-primary">
              Live Demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a href="#quick-start" class="btn-secondary">Get Started</a>
            <a href="https://github.com/scaleflex" target="_blank" rel="noopener" class="btn-secondary">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
              GitHub
            </a>
            <a href="https://www.npmjs.com/package/@scaleflex/light-dam" target="_blank" rel="noopener" class="btn-secondary">
              <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor"><path d="M0 256V0h256v256H0zm41-41h59.2v-133H141v133h33.4V41H41v174z"/></svg>
              npm
            </a>
          </div>
          <div class="hero-meta">
            <span>Web Component</span>
            <span>Lit 3</span>
            <span>React wrapper</span>
            <span>TypeScript</span>
            <span>Built on dam-core</span>
          </div>
        </div>
      </section>

      <section class="quick-start-section" id="quick-start">
        <div class="section-inner">
          <div class="section-header">
            <div class="section-label">Quick Start</div>
            <h2>Embed it in under a minute</h2>
            <p>Pick your integration method and paste the code.</p>
          </div>
          <div class="qs-card">
            <div class="qs-tabs">
              <button class="qs-tab active" data-tab="npm">npm</button>
              <button class="qs-tab" data-tab="react">React</button>
            </div>

            <div class="qs-panel active" data-panel="npm">
              <div class="qs-install-bar">
                <code>npm install @scaleflex/light-dam @scaleflex/uploader</code>
                <button class="step-copy" data-code="npm install @scaleflex/light-dam @scaleflex/uploader" aria-label="Copy to clipboard">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
              </div>
              <div class="qs-code" data-code-npm><pre><code class="language-markup">&lt;sfx-light-dam id="dam" style="display:block;height:600px"&gt;&lt;/sfx-light-dam&gt;

&lt;script type="module"&gt;
  import '@scaleflex/light-dam/define';

  document.getElementById('dam').config = {
    auth: {
      mode: 'sass-key',
      container: 'YOUR_CONTAINER',
      sassKey: 'YOUR_SASS_KEY',
    },
    rootFolder: '/',
    uploader: () =&gt; import('@scaleflex/uploader/define'), // optional
  };
&lt;/script&gt;</code></pre></div>
            </div>

            <div class="qs-panel" data-panel="react">
              <div class="qs-install-bar">
                <code>npm install @scaleflex/light-dam @scaleflex/uploader</code>
                <button class="step-copy" data-code="npm install @scaleflex/light-dam @scaleflex/uploader" aria-label="Copy to clipboard">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
              </div>
              <div class="qs-code" data-code-react><pre><code class="language-tsx">import { LightDam } from '@scaleflex/light-dam/react';

export function App() {
  return (
    &lt;LightDam
      style={{ height: 600, display: 'block' }}
      config={{
        auth: {
          mode: 'sass-key',
          container: 'YOUR_CONTAINER',
          sassKey: 'YOUR_SASS_KEY',
        },
        rootFolder: '/',
        uploader: () =&gt; import('@scaleflex/uploader/define'), // optional
      }}
      onAssetSelect={(asset) =&gt; console.log(asset)}
      onFolderOpen={(path) =&gt; console.log(path)}
    /&gt;
  );
}</code></pre></div>
            </div>
          </div>
        </div>
      </section>

      <section class="features-section">
        <div class="section-inner">
          <div class="section-header">
            <div class="section-label">Features</div>
            <h2>A focused asset manager, not the whole admin</h2>
          </div>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
              </div>
              <h3>Browse folders</h3>
              <p>Lazy folder tree, breadcrumb navigation, search, and Grid (S/M/L) or List views.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>
              </div>
              <h3>Manage assets</h3>
              <p>Rename, move, delete (single + multi-select bulk), create folders, and copy CDN URLs.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              </div>
              <h3>Upload</h3>
              <p>Optional: pass in <code>@scaleflex/uploader</code>, loaded on the first upload.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
              <h3>Favourites</h3>
              <p>Per-user favourites via a pluggable <code>FavouritesAdapter</code> (localStorage by default).</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              </div>
              <h3>Rich previews</h3>
              <p>Image, video, audio, PDF, and optional 3D (<code>&lt;model-viewer&gt;</code>) previews with basic info.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              </div>
              <h3>Fully themeable</h3>
              <p>CSS custom properties with the <code>--sfx-ld-*</code> prefix. Re-skin without forking.</p>
            </div>
          </div>
        </div>
      </section>

      <footer class="demo-footer">
        <div class="demo-footer-main">
          <div class="demo-footer-brand">
            <a href="https://www.scaleflex.com" target="_blank" rel="noopener">
              <img src="https://assets.scaleflex.com/Marketing/Logos/Scaleflex%20Logos/Logo%20Horizontal/scaleflex%20logo%20without%20tagline%20white%20text%20%28horizontal%29%20.png?vh=85bc00" alt="Scaleflex" class="demo-footer-logo" />
            </a>
            <p>Lightweight, embeddable Digital Asset Manager for Scaleflex.</p>
          </div>
          <div class="demo-footer-col">
            <h4>Resources</h4>
            <a href="#/docs/getting-started">Getting started</a>
            <a href="#/docs/configuration">Configuration</a>
            <a href="https://www.npmjs.com/package/@scaleflex/light-dam" target="_blank" rel="noopener">npm</a>
          </div>
          <div class="demo-footer-col">
            <h4>Scaleflex</h4>
            <a href="https://www.scaleflex.com" target="_blank" rel="noopener">Website</a>
            <a href="https://www.scaleflex.com/en/digital-asset-management" target="_blank" rel="noopener">Scaleflex DAM</a>
            <a href="https://www.cloudimage.io" target="_blank" rel="noopener">Cloudimage</a>
          </div>
          <div class="demo-footer-col">
            <h4>Open Source</h4>
            <a href="https://www.npmjs.com/package/@scaleflex/uploader" target="_blank" rel="noopener">Uploader</a>
            <a href="https://scaleflex.github.io/asset-picker/" target="_blank" rel="noopener">Asset Picker</a>
            <a href="https://github.com/scaleflex/filerobot-image-editor" target="_blank" rel="noopener">Image Editor</a>
          </div>
        </div>
        <div class="demo-footer-bottom">
          <p>Made with care by the <a href="https://www.scaleflex.com" target="_blank" rel="noopener">Scaleflex</a> team</p>
        </div>
      </footer>
    `},init(){document.querySelectorAll(".step-copy").forEach(e=>{e.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e.dataset.code??""),e.classList.add("copied")}catch{}setTimeout(()=>e.classList.remove("copied"),1500)})}),document.querySelectorAll(".qs-tab").forEach(e=>{e.addEventListener("click",()=>{var t;const o=e.dataset.tab;document.querySelectorAll(".qs-tab").forEach(a=>a.classList.remove("active")),document.querySelectorAll(".qs-panel").forEach(a=>a.classList.remove("active")),e.classList.add("active"),(t=document.querySelector(`.qs-panel[data-panel="${o}"]`))==null||t.classList.add("active")})}),requestAnimationFrame(()=>{document.querySelectorAll('.qs-code code[class*="language-"]').forEach(e=>{typeof Prism<"u"&&Prism.highlightElement(e)})}),document.querySelectorAll(".qs-code").forEach(e=>{const o=e.querySelector("pre");if(!o)return;const t=document.createElement("button");t.className="qs-copy-code",t.textContent="Copy",t.addEventListener("click",async()=>{var a;try{await navigator.clipboard.writeText(((a=o.textContent)==null?void 0:a.trim())??""),t.textContent="Copied!"}catch{t.textContent="Failed"}setTimeout(()=>t.textContent="Copy",1500)}),e.prepend(t)})}};export{s as default};
