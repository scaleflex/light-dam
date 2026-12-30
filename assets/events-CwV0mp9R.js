import{h as t,c as e,d as o}from"./doc-utils-XkOyWBCy.js";const a={render(){return`
      <div class="doc-content">
        <h1>Events</h1>
        <p class="doc-lead"><code>&lt;sfx-light-dam&gt;</code> dispatches two bubbling, composed <code>CustomEvent</code>s so the host can react to user navigation and selection.</p>

        <table>
          <thead><tr><th>Event</th><th><code>detail</code></th><th>Fired when</th></tr></thead>
          <tbody>
            <tr><td><code>asset-select</code></td><td><code>{ asset: Asset }</code></td><td>The user opens an asset's preview.</td></tr>
            <tr><td><code>folder-open</code></td><td><code>{ path: string }</code></td><td>The browse scope changes to a folder (navigation).</td></tr>
          </tbody>
        </table>

        <h2>Vanilla / Web Component</h2>
        ${e("ts",`import '@scaleflex/light-dam/define';
import type { SfxLightDam, Asset } from '@scaleflex/light-dam';

const dam = document.querySelector<SfxLightDam>('sfx-light-dam')!;

dam.addEventListener('asset-select', (e) => {
  const asset = (e as CustomEvent<{ asset: Asset }>).detail.asset;
  console.log('selected', asset.name, asset.cdnUrl);
});

dam.addEventListener('folder-open', (e) => {
  const path = (e as CustomEvent<{ path: string }>).detail.path;
  console.log('opened folder', path);
});`)}

        <h2>React</h2>
        <p>The <code>&lt;LightDam&gt;</code> wrapper surfaces both events as typed callbacks — no manual <code>addEventListener</code> needed:</p>
        ${e("tsx",`import { LightDam } from '@scaleflex/light-dam/react';
import type { Asset } from '@scaleflex/light-dam';

<LightDam
  config={config}
  onAssetSelect={(asset: Asset) => console.log('selected', asset)}
  onFolderOpen={(path: string) => console.log('opened folder', path)}
/>;`)}

        <p>Try them live on the <a href="#/demo">demo</a> — open the browser console to see both events as you click around.</p>

        ${o({href:"#/docs/configuration",label:"Configuration"},{href:"#/docs/theming",label:"Theming"})}
      </div>
    `},init(){t()}};export{a as default};
