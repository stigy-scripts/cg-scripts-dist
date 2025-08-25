// ==UserScript==
// @name         Hello HUD (Build / Pipeline Test)
// @namespace    stigy-bots-v2
// @version      0.0.1
// @description  Pops a Hello World HUD on every page to verify build and install.
// @author       stigy
// @match        http://mattdonders.com/*
// @match        https://mattdonders.com/*
// @run-at       document-end
// @grant        none
// @noframes                           // add when you only want top window (remove if iframes needed)
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  if (document.getElementById('hello-hud-root')) return;

  const hud = document.createElement('div');
  hud.id = 'hello-hud-root';
  hud.setAttribute('data-hello-hud', '1');
  hud.style.cssText = `
    position:fixed;top:16px;right:16px;z-index:2147483647;
    background:rgba(20,20,20,.92);color:#fff;padding:10px 12px;
    font:13px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
    border:1px solid rgba(255,255,255,.15);border-radius:10px;
    box-shadow:0 6px 24px rgba(0,0,0,.3);
    user-select:none; cursor:default;
  `;

  const title = document.createElement('div');
  title.textContent = 'Hello HUD';
  title.style.cssText = 'font-weight:600;margin-bottom:6px;letter-spacing:.2px;';

  const status = document.createElement('div');
  status.id = 'hello-hud-status';
  status.textContent = 'Status: Loaded';
  status.style.marginBottom = '6px';

  const btn = document.createElement('button');
  btn.textContent = 'Ping';
  btn.style.cssText = `
    background:#2d6cdf;border:0;color:#fff;padding:6px 10px;border-radius:7px;
    font-size:12px;line-height:1;cursor:pointer;
  `;
  btn.addEventListener('click', () => {
    status.textContent = 'Status: ' + new Date().toLocaleTimeString();
  });

  const close = document.createElement('button');
  close.textContent = '×';
  close.ariaLabel = 'Close';
  close.style.cssText = `
    position:absolute;top:6px;right:8px;background:transparent;border:0;
    color:#aaa;font-size:16px;cursor:pointer;padding:0;line-height:1;
  `;
  close.addEventListener('click', () => hud.remove());

  // simple drag
  let drag = null;
  hud.addEventListener('mousedown', (e) => {
    if (e.target !== hud && e.target !== title) return;
    drag = { x: e.clientX, y: e.clientY, top: hud.offsetTop, left: hud.offsetLeft };
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    hud.style.top = `${drag.top + dy}px`;
    hud.style.left = `${drag.left + dx}px`;
    hud.style.right = 'auto';
  });
  window.addEventListener('mouseup', () => (drag = null));

  hud.append(title, status, btn, close);
  document.documentElement.appendChild(hud);

  // log (so you can see it in console)
  console.log('[Hello HUD] injected');
})();