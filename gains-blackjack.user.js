// ==UserScript==
// @name         Gains Blackjack Helper
// @namespace    stigy-bots-v2
// @version      0.0.1
// @description  HUD / strategy helpers for https://gains.com/games/blackjack
// @author       stigy
// @match        https://gains.com/games/blackjack*
// @run-at       document-end
// @grant        none
// @noframes                           // add when you only want top window (remove if iframes needed)
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    if (document.getElementById('gains-hud-root')) return;

    const hud = document.createElement('div');
    hud.id = 'gains-hud-root';
    hud.style.cssText = `
    position:fixed;top:20px;right:20px;z-index:2147483647;
    background:rgba(0,0,0,.85);color:#fff;padding:10px 12px;
    font:13px system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    border:1px solid rgba(255,255,255,.15);border-radius:10px;
    box-shadow:0 6px 24px rgba(0,0,0,.3);
  `;
    hud.textContent = 'Gains Blackjack HUD (build test)';
    document.documentElement.appendChild(hud);

    console.log('[Gains Blackjack] HUD injected');
})();