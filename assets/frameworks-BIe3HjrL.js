import{h as t,c as e,d as o}from"./doc-utils-XkOyWBCy.js";const s={render(){return`
      <div class="doc-content">
        <h1>Framework integration</h1>
        <p class="doc-lead"><code>&lt;sfx-light-dam&gt;</code> is a standard custom element, so it works in any framework. Import <code>/define</code> to register the tag, bind <code>config</code> as a <em>property</em> (not an attribute), and listen for the <code>asset-select</code> / <code>folder-open</code> events. React additionally ships a typed wrapper.</p>
        <p>The same examples are in the package, under <code>node_modules/@scaleflex/light-dam/examples/</code>.</p>

        <h2>React</h2>
        <p>Use the typed wrapper from <code>@scaleflex/light-dam/react</code> — it registers the element, binds <code>config</code> as a property, and exposes the events as callbacks.</p>
        ${e("tsx",`// React integration — uses the typed wrapper from "@scaleflex/light-dam/react".
// Install: npm i @scaleflex/light-dam @scaleflex/uploader
import { LightDam } from '@scaleflex/light-dam/react';
import type { Asset, LightDamConfig } from '@scaleflex/light-dam';

const config: LightDamConfig = {
  auth: {
    mode: 'security-template', // or 'sass-key'
    container: 'my-container',
    securityTemplateId: 'YOUR_TEMPLATE_ID',
  },
  rootFolder: '/',
  uploader: () => import('@scaleflex/uploader/define'), // optional: turns uploading on
  features: { upload: true, createFolder: true, rename: true, move: true, delete: true },
};

export function AssetLibrary() {
  return (
    <LightDam
      config={config}
      style={{ height: 600, display: 'block' }}
      onAssetSelect={(asset: Asset) => console.log('selected', asset)}
      onFolderOpen={(path: string) => console.log('opened folder', path)}
    />
  );
}`)}

        <h2>Vue 3</h2>
        <p>Tell Vue that <code>&lt;sfx-*&gt;</code> are custom elements, then bind with <code>:config.prop</code>:</p>
        ${e("markup",`<!--
  Vue 3 integration — uses the web component directly via "/define".
  Tell Vue that <sfx-*> are custom elements (vite.config.ts):

    import vue from '@vitejs/plugin-vue'
    vue({ template: { compilerOptions: { isCustomElement: (t) => t.startsWith('sfx-') } } })
-->
<script setup lang="ts">
import '@scaleflex/light-dam/define';
import type { Asset, LightDamConfig } from '@scaleflex/light-dam';

// \`.prop\` binding (below) sets the \`config\` DOM property, not an attribute.
const config: LightDamConfig = {
  auth: { mode: 'sass-key', container: 'my-container', sassKey: 'YOUR_SASS_KEY' },
  rootFolder: '/',
  uploader: () => import('@scaleflex/uploader/define'), // optional: turns uploading on
};

function onSelect(e: Event) {
  console.log((e as CustomEvent<{ asset: Asset }>).detail.asset);
}
function onFolderOpen(e: Event) {
  console.log((e as CustomEvent<{ path: string }>).detail.path);
}
<\/script>

<template>
  <sfx-light-dam
    :config.prop="config"
    style="display: block; height: 600px"
    @asset-select="onSelect"
    @folder-open="onFolderOpen"
  />
</template>`)}

        <h2>Svelte</h2>
        ${e("markup",`<!-- Svelte integration — web component via "/define". -->
<script lang="ts">
  import '@scaleflex/light-dam/define';
  import { onMount } from 'svelte';
  import type { SfxLightDam, LightDamConfig } from '@scaleflex/light-dam';

  let el: SfxLightDam;

  const config: LightDamConfig = {
    auth: { mode: 'sass-key', container: 'my-container', sassKey: 'YOUR_SASS_KEY' },
    rootFolder: '/',
    uploader: () => import('@scaleflex/uploader/define'), // optional: turns uploading on
  };

  onMount(() => {
    el.config = config; // set the object as a property
    el.addEventListener('asset-select', (e) => console.log((e as CustomEvent).detail.asset));
    el.addEventListener('folder-open', (e) => console.log((e as CustomEvent).detail.path));
  });
<\/script>

<sfx-light-dam bind:this={el} style="display:block;height:600px"></sfx-light-dam>`)}

        <h2>Angular</h2>
        <p>Add <code>CUSTOM_ELEMENTS_SCHEMA</code> so the template accepts the custom tag, then set <code>config</code> after the view initialises:</p>
        ${e("ts",`// Angular integration — web component via "/define".
// CUSTOM_ELEMENTS_SCHEMA lets templates use the unknown <sfx-light-dam> tag.
import '@scaleflex/light-dam/define';
import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  ViewChild,
} from '@angular/core';
import type { SfxLightDam, LightDamConfig } from '@scaleflex/light-dam';

@Component({
  selector: 'app-asset-library',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`
    <sfx-light-dam
      #dam
      style="display:block;height:600px"
      (asset-select)="onSelect($event)"
      (folder-open)="onFolderOpen($event)"
    ></sfx-light-dam>
  \`,
})
export class AssetLibraryComponent implements AfterViewInit {
  @ViewChild('dam') dam!: ElementRef<SfxLightDam>;

  private config: LightDamConfig = {
    auth: { mode: 'sass-key', container: 'my-container', sassKey: 'YOUR_SASS_KEY' },
    rootFolder: '/',
    uploader: () => import('@scaleflex/uploader/define'), // optional: turns uploading on
  };

  ngAfterViewInit(): void {
    this.dam.nativeElement.config = this.config; // set the property after view init
  }

  onSelect(e: Event) {
    console.log((e as CustomEvent).detail.asset);
  }
  onFolderOpen(e: Event) {
    console.log((e as CustomEvent).detail.path);
  }
}`)}

        ${o({href:"#/docs/theming",label:"Theming"},{href:"#/demo",label:"Demo"})}
      </div>
    `},init(){t()}};export{s as default};
