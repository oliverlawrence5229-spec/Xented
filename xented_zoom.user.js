// ==UserScript==
// @name         MOD BY XENTED - Zoom
// @namespace    xented
// @version      1.0
// @description  Zoom slider for slither.io
// @match        *://slither.io/*
// @match        *://www.slither.io/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const style = document.createElement('style');
    style.textContent = `
        #xented-mod {
            position: fixed;
            top: 50px;
            right: 8px;
            z-index: 999999;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 4px;
        }
        #xented-fs {
            background: #333;
            color: #fff;
            border: 1px solid #666;
            border-radius: 3px;
            font-size: 11px;
            padding: 3px 7px;
            cursor: pointer;
            font-family: Arial, sans-serif;
        }
        #xented-slider-wrap {
            position: relative;
            display: inline-block;
        }
        #xented-zoom {
            -webkit-appearance: none;
            width: 180px;
            height: 18px;
            border: 1px solid #676770;
            border-radius: 1px;
            background: #961D32d9;
            cursor: pointer;
            display: block;
        }
        #xented-zoom::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 18px;
            height: 20px;
            border: 1px solid #676770;
            background: #1F7035;
        }
        #xented-watermark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) skewX(-8deg);
            font-size: 10px;
            font-weight: 900;
            color: rgba(255,80,80,0.75);
            letter-spacing: 2px;
            pointer-events: none;
            white-space: nowrap;
            text-transform: uppercase;
            font-family: Arial Black, sans-serif;
        }
    `;
    document.head.appendChild(style);

    const mod = document.createElement('div');
    mod.id = 'xented-mod';
    mod.innerHTML = `
        <button id="xented-fs">FULLSCREEN</button>
        <div id="xented-slider-wrap">
            <input type="range" id="xented-zoom" min="0.1" max="2.0" step="0.01" value="0.67">
            <span id="xented-watermark">MOD BY XENTED</span>
        </div>
    `;
    document.body.appendChild(mod);

    document.getElementById('xented-fs').addEventListener('click', function() {
        if (document.​​​​​​​​​​​​​​​​
