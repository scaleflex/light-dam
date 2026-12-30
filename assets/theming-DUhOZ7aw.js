import{h as t,c as d,d as e}from"./doc-utils-XkOyWBCy.js";const c={render(){return`
      <div class="doc-content">
        <h1>Theming</h1>
        <p class="doc-lead">All of <code>&lt;sfx-light-dam&gt;</code>'s styling is driven by <code>--sfx-ld-*</code> CSS custom properties set on the host. Override them with ordinary CSS to re-skin the component — no forking, no Shadow DOM piercing.</p>

        <h2>Custom properties</h2>
        <table>
          <thead><tr><th>Property</th><th>Default</th><th>Used for</th></tr></thead>
          <tbody>
            <tr><td><code>--sfx-ld-accent</code></td><td><code>oklch(0.578 0.198 268.129)</code></td><td>Primary buttons, active states, selection</td></tr>
            <tr><td><code>--sfx-ld-accent-soft</code></td><td><code>oklch(0.578 0.198 268.129 / 0.1)</code></td><td>Active/selected backgrounds, banner</td></tr>
            <tr><td><code>--sfx-ld-fg</code></td><td><code>#1b1f24</code></td><td>Primary text colour</td></tr>
            <tr><td><code>--sfx-ld-muted</code></td><td><code>#6b7280</code></td><td>Secondary text, icons, captions</td></tr>
            <tr><td><code>--sfx-ld-border</code></td><td><code>#e3e6ea</code></td><td>Borders, dividers, the element frame</td></tr>
            <tr><td><code>--sfx-ld-bg</code></td><td><code>#ffffff</code></td><td>Main surface background</td></tr>
            <tr><td><code>--sfx-ld-bg-alt</code></td><td><code>#f8f9fb</code></td><td>Sidebar, thumbnail/placeholder backgrounds</td></tr>
            <tr><td><code>--sfx-ld-hover</code></td><td><code>#f3f4f6</code></td><td>Hover backgrounds</td></tr>
            <tr><td><code>--sfx-ld-radius</code></td><td><code>8px</code></td><td>Outer corner radius</td></tr>
            <tr><td><code>--sfx-ld-danger</code></td><td><code>#dc2626</code></td><td>Destructive actions (delete)</td></tr>
          </tbody>
        </table>

        <h2>Example — brand accent</h2>
        ${d("css",`sfx-light-dam {
  --sfx-ld-accent: #7c3aed;
  --sfx-ld-accent-soft: #f3e8ff;
  --sfx-ld-radius: 12px;
}`)}

        <h2>Example — dark theme</h2>
        ${d("css",`sfx-light-dam.dark {
  --sfx-ld-fg: #e6e9ef;
  --sfx-ld-muted: #9aa3b2;
  --sfx-ld-bg: #14181f;
  --sfx-ld-bg-alt: #1b212b;
  --sfx-ld-hover: #232b36;
  --sfx-ld-border: #2a313c;
  --sfx-ld-accent: #60a5fa;
  --sfx-ld-accent-soft: #1e293b;
}`)}

        <p>Because these are inherited custom properties, you can also set them on an ancestor or on <code>:root</code> to theme every instance at once.</p>

        ${e({href:"#/docs/events",label:"Events"},{href:"#/docs/frameworks",label:"Frameworks"})}
      </div>
    `},init(){t()}};export{c as default};
