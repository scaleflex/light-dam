import{h as t,c as e,d as o}from"./doc-utils-XkOyWBCy.js";const i={render(){return`
      <div class="doc-content">
        <h1>Getting started</h1>
        <p class="doc-lead"><code>@scaleflex/light-dam</code> is a lightweight, embeddable Digital Asset Manager as a single Web Component <code>&lt;sfx-light-dam&gt;</code>. It connects to a <a href="https://www.scaleflex.com" target="_blank" rel="noopener">Scaleflex / Filerobot</a> container and lets users browse folders, manage assets (rename, move, delete, favourite), and upload — all driven by the headless <code>@scaleflex/dam-core</code> layer.</p>

        <h2>Scope</h2>
        <p>light-dam is deliberately focused: <strong>browse + manage + upload</strong>. The heavyweight admin features (metadata editing, airboxes, shareboxes, approvals, versioning) stay in <code>filerobot-v5</code>. Use it when you want a DAM surface inside Portals, Spotlight, Cloudimage, or your own app without the full admin.</p>

        <h2>Requirements</h2>
        <ul>
          <li>A Scaleflex / Filerobot <strong>container</strong> (a.k.a. project token)</li>
          <li>Either a <strong>SASS key</strong> or a <strong>security template ID</strong> for authentication</li>
          <li>Any modern browser (Chrome, Firefox, Safari, Edge — last 2 versions)</li>
        </ul>

        <h2>Installation</h2>
        ${e("bash",`npm install @scaleflex/light-dam
# Optional: to upload files
npm install @scaleflex/uploader`)}
        <p>Uploading is a separate module: pass <code>uploader: () =&gt; import('@scaleflex/uploader/define')</code> in the config. Without it there is no Upload button.</p>
        <p>Or with pnpm / yarn:</p>
        ${e("bash",`pnpm add @scaleflex/light-dam
yarn add @scaleflex/light-dam`)}
        <p>Without a build step, load the CDN file, which registers the element. The uploader's file turns uploading on:</p>
        ${e("html",`<script src="https://cdn.scaleflex.com/uploader/1.27.1/sfx-uploader.min.js"><\/script>
<script src="https://cdn.scaleflex.com/light-dam/0.11.0/light-dam.min.js"><\/script>`)}

        <h2>Package exports</h2>
        <table>
          <thead><tr><th>Specifier</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>@scaleflex/light-dam</code></td><td>The <code>SfxLightDam</code> class + types, and the re-exported <code>@scaleflex/dam-core</code> surface</td></tr>
            <tr><td><code>@scaleflex/light-dam/define</code></td><td>Auto-registers <code>&lt;sfx-light-dam&gt;</code> — import for side-effect</td></tr>
            <tr><td><code>@scaleflex/light-dam/react</code></td><td>The <code>&lt;LightDam&gt;</code> React wrapper</td></tr>
            <tr><td><code>@scaleflex/light-dam/core</code></td><td>The headless <code>@scaleflex/dam-core</code> surface (auth, API, store, types)</td></tr>
          </tbody>
        </table>

        <h2>Minimal embed</h2>
        <p>Import <code>/define</code> to register the element, then set its <code>config</code> property (an object — not an attribute):</p>
        ${e("html",`<script type="module">
  import '@scaleflex/light-dam/define';

  const dam = document.querySelector('sfx-light-dam');
  dam.config = {
    auth: {
      mode: 'sass-key',
      container: 'your-container',
      sassKey: 'YOUR_SASS_KEY',
    },
    rootFolder: '/',
  };
<\/script>

<!-- The element fills 100% height, so give the host one -->
<sfx-light-dam style="display:block;height:600px"></sfx-light-dam>`)}

        <h2>Setting <code>.config</code></h2>
        <p><code>config</code> is a DOM <em>property</em>, not an attribute — you must assign it in JS (or via a framework <code>.prop</code>/property binding). Re-assigning <code>.config</code> re-resolves auth and reloads the data, so it is the way to switch container or change feature flags at runtime.</p>
        ${e("ts",`import '@scaleflex/light-dam/define';
import type { SfxLightDam, LightDamConfig } from '@scaleflex/light-dam';

const config: LightDamConfig = {
  auth: { mode: 'sass-key', container: 'your-container', sassKey: 'YOUR_SASS_KEY' },
  rootFolder: '/',
  features: { upload: true, createFolder: true, rename: true, delete: true, move: true, favourites: true },
};

const dam = document.querySelector<SfxLightDam>('sfx-light-dam')!;
dam.config = config;

dam.addEventListener('asset-select', (e) => console.log((e as CustomEvent).detail.asset));
dam.addEventListener('folder-open', (e) => console.log((e as CustomEvent).detail.path));`)}

        <p>Without credentials the component renders its "set config" / auth-error state — that's expected. The API host is derived from your <code>container</code> (<code>https://api.filerobot.com/&lt;container&gt;/v5</code>); see <a href="#/docs/configuration">Configuration</a> for the <code>apiDomain</code> override.</p>

        ${o(void 0,{href:"#/docs/configuration",label:"Configuration"})}
      </div>
    `},init(){t()}};export{i as default};
