import{h as t,c as e,d as o}from"./doc-utils-XkOyWBCy.js";const a={render(){return`
      <div class="doc-content">
        <h1>Configuration</h1>
        <p class="doc-lead">Everything is driven by the single <code>config</code> property of type <code>LightDamConfig</code>. Only <code>auth</code> is required.</p>

        <h2>LightDamConfig</h2>
        ${e("ts",`interface LightDamConfig {
  auth: AuthConfig;            // required — see below
  apiDomain?: string;          // override the default https://api.filerobot.com host
  rootFolder?: string;         // show only this folder and its subfolders. Defaults to "/"
  features?: LightDamFeatures; // CRUD/upload toggles. All on by default
  uploader?: () => Promise<unknown>; // () => import('@scaleflex/uploader/define') turns uploading on
  favourites?: FavouritesAdapter; // per-user favourites persistence. Defaults to localStorage
}`)}

        <table>
          <thead><tr><th>Field</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>auth</code></td><td><code>AuthConfig</code></td><td>—</td><td><strong>Required.</strong> SASS-key or security-template auth (below).</td></tr>
            <tr><td><code>apiDomain</code></td><td><code>string</code></td><td><code>https://api.filerobot.com</code></td><td>Host override for self-hosted gateways. The host is otherwise derived from the container.</td></tr>
            <tr><td><code>rootFolder</code></td><td><code>string</code></td><td><code>"/"</code></td><td>The folder to show with its subfolders. Nothing outside it is listed, and labels are left out.</td></tr>
            <tr><td><code>features</code></td><td><code>LightDamFeatures</code></td><td>all <code>true</code></td><td>Toggle individual CRUD actions and upload.</td></tr>
            <tr><td><code>uploader</code></td><td><code>() =&gt; Promise&lt;unknown&gt;</code></td><td>—</td><td>Loads <code>@scaleflex/uploader</code> on the first upload. Not needed when the page registers <code>&lt;sfx-uploader&gt;</code> itself; with neither, there is no Upload button.</td></tr>
            <tr><td><code>favourites</code></td><td><code>FavouritesAdapter</code></td><td><code>LocalFavouritesAdapter</code></td><td>Inject your own per-user favourites store (e.g. backed by the Filerobot favourites API).</td></tr>
          </tbody>
        </table>

        <h2>Authentication</h2>
        <p>The API host is derived from your <code>container</code>: <code>https://api.filerobot.com/&lt;container&gt;/v5</code>. No separate host is needed unless you set <code>apiDomain</code>. There are two auth modes:</p>

        <h3>SASS key</h3>
        <p>Use a pre-resolved SASS key directly — no exchange, simplest for trusted environments.</p>
        ${e("ts",`dam.config = {
  auth: {
    mode: 'sass-key',
    container: 'your-container',
    sassKey: 'YOUR_SASS_KEY',
  },
};`)}

        <h3>Security template</h3>
        <p>Pass a <strong>security template ID</strong>; light-dam exchanges it for a short-lived SASS key at runtime (and re-exchanges automatically on 401). Recommended for browser-facing apps.</p>
        ${e("ts",`dam.config = {
  auth: {
    mode: 'security-template',
    container: 'your-container',
    securityTemplateId: 'SECU_...',
  },
};`)}

        <h2>Feature flags</h2>
        <p>Every action on files is on by default; actions on folders are off. Set any flag to <code>false</code> to hide its UI — e.g. a read-only library:</p>
        ${e("ts",`interface LightDamFeatures {
  upload?: boolean;       // the Upload button (needs the uploader)
  createFolder?: boolean; // "New folder"
  rename?: boolean;       // rename files
  delete?: boolean;       // delete files
  move?: boolean;         // move files
  favourites?: boolean;   // the Favourites scope axis
  folderActions?: boolean; // rename, move and delete folders (default false)
}

// Read-only browsing only:
dam.config = {
  auth: { mode: 'sass-key', container: 'your-container', sassKey: 'YOUR_SASS_KEY' },
  features: { upload: false, createFolder: false, rename: false, delete: false, move: false },
};`)}

        <h2>API host override</h2>
        ${e("ts",`dam.config = {
  auth: { mode: 'sass-key', container: 'your-container', sassKey: 'YOUR_SASS_KEY' },
  apiDomain: 'https://api.eu.filerobot.com', // self-hosted / regional gateway
};`)}

        ${o({href:"#/docs/getting-started",label:"Getting started"},{href:"#/docs/events",label:"Events"})}
      </div>
    `},init(){t()}};export{a as default};
