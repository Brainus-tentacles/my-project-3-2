#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const ANDROID = path.join(ROOT, 'android');
const APP_DIR = path.join(ANDROID, 'app');
const MAIN_DIR = path.join(APP_DIR, 'src', 'main');

if (!fs.existsSync(MAIN_DIR)) {
  console.error('Android project not found. Run "npx cap add android" first.');
  process.exit(1);
}

// 1. Patch AndroidManifest.xml (cleartext LAN support + network state + notification permissions)
const manifestPath = path.join(MAIN_DIR, 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let xml = fs.readFileSync(manifestPath, 'utf8');
  if (!xml.includes('android.permission.ACCESS_NETWORK_STATE')) {
    xml = xml.replace(
      '<uses-permission android:name="android.permission.INTERNET" />',
      '<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />'
    );
  }
  if (!xml.includes('android.permission.POST_NOTIFICATIONS')) {
    xml = xml.replace(
      '<uses-permission android:name="android.permission.INTERNET" />',
      '<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />'
    );
  }
  if (!xml.includes('android.permission.VIBRATE')) {
    xml = xml.replace(
      '<uses-permission android:name="android.permission.INTERNET" />',
      '<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.VIBRATE" />'
    );
  }
  if (!xml.includes('android:usesCleartextTraffic')) {
    xml = xml.replace('<application', '<application\n        android:usesCleartextTraffic="true"');
  }
  fs.writeFileSync(manifestPath, xml, 'utf8');
  console.log('Patched AndroidManifest.xml');
}

// 2. Patch MainActivity.java to allow third-party cookies (for embedded Aria/Bonded) & smooth WebView storage
const mainActivityPath = path.join(MAIN_DIR, 'java', 'com', 'hearthscale', 'family', 'MainActivity.java');
if (fs.existsSync(mainActivityPath)) {
  const javaSrc = `package com.hearthscale.family;

import android.os.Bundle;
import android.webkit.CookieManager;
import android.webkit.WebSettings;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            WebSettings settings = webView.getSettings();
            settings.setDomStorageEnabled(true);
            settings.setDatabaseEnabled(true);
            settings.setAllowFileAccess(true);
            settings.setMediaPlaybackRequiresUserGesture(false);
            CookieManager.getInstance().setAcceptCookie(true);
            CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);
        }
    }
}
`;
  fs.writeFileSync(mainActivityPath, javaSrc, 'utf8');
  console.log('Configured MainActivity.java WebView settings');
}

// 3. Copy HearthScale PNG launcher icons into Android mipmap directories
const resDir = path.join(MAIN_DIR, 'res');
const icon512 = path.join(ROOT, 'icons', 'icon-512.png');
const icon192 = path.join(ROOT, 'icons', 'icon-192.png');
const iconMaskable = path.join(ROOT, 'icons', 'icon-maskable-512.png');

if (fs.existsSync(resDir) && fs.existsSync(icon512)) {
  for (const entry of fs.readdirSync(resDir)) {
    if (!entry.startsWith('mipmap-')) continue;
    const dir = path.join(resDir, entry);
    if (!fs.statSync(dir).isDirectory()) continue;
    if (entry === 'mipmap-anydpi-v26') continue;

    const srcIcon = entry.includes('mdpi') || entry.includes('hdpi') ? icon192 : icon512;
    for (const targetName of ['ic_launcher.png', 'ic_launcher_round.png']) {
      const targetPath = path.join(dir, targetName);
      if (fs.existsSync(targetPath)) {
        fs.copyFileSync(srcIcon, targetPath);
      }
    }
    const fgPath = path.join(dir, 'ic_launcher_foreground.png');
    if (fs.existsSync(fgPath) && fs.existsSync(iconMaskable)) {
      fs.copyFileSync(iconMaskable, fgPath);
    }
  }

  const bgColorXml = path.join(resDir, 'values', 'ic_launcher_background.xml');
  if (fs.existsSync(bgColorXml)) {
    fs.writeFileSync(
      bgColorXml,
      `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#2C6E63</color>\n</resources>\n`,
      'utf8'
    );
  }
  console.log('Updated Android launcher icons');
}

// 4. Bump versionCode / versionName in build.gradle if GITHUB_RUN_NUMBER is present
const gradlePath = path.join(APP_DIR, 'build.gradle');
const runNumber = Number(process.env.GITHUB_RUN_NUMBER || 0);
if (fs.existsSync(gradlePath) && runNumber > 0) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${runNumber}`);
  gradle = gradle.replace(/versionName\s+"[^"]+"/, `versionName "1.0.${runNumber}"`);
  fs.writeFileSync(gradlePath, gradle, 'utf8');
  console.log(`Updated Android version to 1.0.${runNumber} (code ${runNumber})`);
}
