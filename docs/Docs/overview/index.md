---
appearance:
  table_of_contents: default
category:
  uri: Docs
content:
  excerpt: >-
    **CWR-JSON** is a JSON encoding of the [Common Works Registration
    (CWR)](https://www.cisac.org/formats) format, the global standard for
    registering musical works between publishers and collecting societies (PROs
    / MROs).  It preserves the full semantics of CWR EDI while replacing
    fixed-width ASCII records with a structured, human-readable JSON document.
    The result is a format that can be validated with JSON Schema, consumed
    directly by REST APIs, and read without a CWR parser.
position: 0
privacy:
  view: public
slug: overview
title: CWR-JSON Specification
---
<HTMLBlock>{`
<style>
  .cwrj-home { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin: 8px 0 24px; }
  .cwrj-btn, .cwrj-btn:hover, .cwrj-btn:focus { text-decoration: none !important; color: #0f172a; }
  .cwrj-btn { box-sizing: border-box; flex: 0 1 calc(50% - 8px); min-width: 280px; display: flex; align-items: center; gap: 18px; padding: 20px 22px; background: #fff; border: 1.5px solid #cfd8e3; border-radius: 18px; box-shadow: 0 6px 18px rgba(15, 23, 42, .08); transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease; }
  .cwrj-btn:hover { transform: translateY(-3px); border-color: #93b4e8; box-shadow: 0 12px 26px rgba(15, 23, 42, .14); }
  .cwrj-btn svg { flex: 0 0 104px; width: 104px; height: 87px; }
  .cwrj-text { display: block; min-width: 0; }
  .cwrj-title { display: block; margin: 0 0 10px; font-size: 22px; font-weight: 700; line-height: 1.15; letter-spacing: -.01em; color: #0f172a; }
  .cwrj-tags { display: flex; flex-wrap: wrap; gap: 6px; }
  .cwrj-tag { display: inline-block; padding: 5px 13px; border-radius: 999px; font-size: 14px; font-weight: 600; line-height: 1.2; color: #fff; }
  .cwrj-tag-dev { background: #0b7fc6; }
  .cwrj-tag-pub { background: #1db46c; }
  .cwrj-tag-soc { background: #12918a; }
  .cwrj-tag-self { background: #14987c; }
</style>
<div class="cwrj-home">
  <a class="cwrj-btn" href="/docs/cwr-json-schema" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 120 100" aria-hidden="true" fill="none" stroke="#1e3354" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M12 6h34l14 14v50H12z" fill="#eaf1fb"/>
      <path d="M46 6v14h14"/>
      <text x="20" y="42" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="16" font-weight="700" fill="#1e3354" stroke="none">{ }</text>
      <path d="M16 68v16a4 4 0 0 0 4 4h44a4 4 0 0 0 4-4V68H58v8H26v-8z" fill="#2f6fe0"/>
      <path d="M36 44h12v16h9L42 76 27 60h9z" fill="#4a8ef0"/>
      <rect x="86" y="6" width="9" height="9" rx="2" fill="#3b82f6" stroke-width="2"/>
      <path d="M90.5 15v7M74.5 22h32M74.5 22v4M90.5 22v4M106.5 22v4M90.5 35v9" stroke-width="2"/>
      <rect x="70" y="26" width="9" height="9" rx="2" fill="#fff" stroke-width="2"/>
      <rect x="86" y="26" width="9" height="9" rx="2" fill="#3b82f6" stroke-width="2"/>
      <rect x="102" y="26" width="9" height="9" rx="2" fill="#fff" stroke-width="2"/>
      <rect x="72" y="44" width="38" height="15" rx="3" fill="#4a8ef0" stroke-width="2"/>
      <text x="91" y="55.5" text-anchor="middle" font-family="inherit" font-size="9" font-weight="700" fill="#fff" stroke="none">JSON</text>
    </svg>
    <span class="cwrj-text">
      <span class="cwrj-title">CWR-JSON<br>Schema download</span>
      <span class="cwrj-tags"><span class="cwrj-tag cwrj-tag-pub">Publishers</span><span class="cwrj-tag cwrj-tag-soc">Societies</span></span>
    </span>
  </a>
  <a class="cwrj-btn" href="/docs/ai-coding-prompts">
    <svg viewBox="0 0 120 100" aria-hidden="true" fill="none" stroke="#1e3354" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="cwrj-spark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22c3d6"/><stop offset="1" stop-color="#7c6cf0"/></linearGradient></defs>
      <rect x="4" y="24" width="72" height="56" rx="5" fill="#1f3352"/>
      <path d="M4 34v-5a5 5 0 0 1 5-5h62a5 5 0 0 1 5 5v5z" fill="#e2e8f0"/>
      <g stroke="none">
        <circle cx="11" cy="29" r="2" fill="#ef5b5b"/><circle cx="17" cy="29" r="2" fill="#f5b942"/><circle cx="23" cy="29" r="2" fill="#22b8cf"/>
        <text x="12" y="46" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="9" font-weight="700" fill="#fff">&lt;/&gt;</text>
        <rect x="12" y="51" width="28" height="3" rx="1.5" fill="#3b82f6"/><rect x="43" y="51" width="14" height="3" rx="1.5" fill="#22b8cf"/>
        <rect x="16" y="57" width="22" height="3" rx="1.5" fill="#f5c542"/>
        <rect x="16" y="63" width="26" height="3" rx="1.5" fill="#7c6cf0"/>
        <rect x="16" y="69" width="22" height="3" rx="1.5" fill="#f5c542"/><rect x="41" y="69" width="10" height="3" rx="1.5" fill="#22b8cf"/>
      </g>
      <path d="M50 58h38a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H66l-6 8v-8H50a4 4 0 0 1-4-4V62a4 4 0 0 1 4-4z" fill="#eef3fb"/>
      <g stroke="none">
        <text x="53" y="70" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="8" font-weight="700" fill="#1e3354">&lt;/&gt;</text>
        <rect x="53" y="74" width="32" height="2.5" rx="1.25" fill="#7c6cf0"/><rect x="53" y="79" width="20" height="2.5" rx="1.25" fill="#7c6cf0"/>
      </g>
      <rect x="20" y="85" width="24" height="11" rx="2" fill="#3b82f6" stroke-width="2"/>
      <text x="32" y="93" text-anchor="middle" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="6.5" font-weight="700" fill="#fff" stroke="none">{&lt;/&gt;}</text>
      <path d="M90 6Q93 19 106 22Q93 25 90 38Q87 25 74 22Q87 19 90 6Z" fill="url(#cwrj-spark)" stroke-width="1.5"/>
      <path d="M70 1Q71.3 6.7 77 8Q71.3 9.3 70 15Q68.7 9.3 63 8Q68.7 6.7 70 1Z" fill="#22c3d6" stroke-width="1.5"/>
      <path d="M104 36Q105.4 42.6 112 44Q105.4 45.4 104 52Q102.6 45.4 96 44Q102.6 42.6 104 36Z" fill="#8b7cf6" stroke-width="1.5"/>
    </svg>
    <span class="cwrj-text">
      <span class="cwrj-title">AI Prompts<br>for Coding</span>
      <span class="cwrj-tags"><span class="cwrj-tag cwrj-tag-dev">Developers</span></span>
    </span>
  </a>
  <a class="cwrj-btn" href="https://cwr.alvdev.com/#/" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 120 100" aria-hidden="true" fill="none" stroke="#1e3354" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M6 6h28l10 10v44H6z" fill="#eef3fb"/>
      <path d="M34 6v10h10"/>
      <text x="11" y="22" font-family="inherit" font-size="9" font-weight="800" fill="#1e3354" stroke="none">EDI</text>
      <path d="M11 30h24M11 36h26M11 42h18M11 48h22" stroke="#94a3b8"/>
      <path d="M54 28h30l12 12v46H54z" fill="#fff"/>
      <path d="M84 28v12h12"/>
      <text x="79" y="61" text-anchor="middle" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="14" font-weight="700" fill="#1e3354" stroke="none">{ }</text>
      <path d="M54 72h42v14H54z" fill="#2f6fe0"/>
      <text x="75" y="82.5" text-anchor="middle" font-family="inherit" font-size="9" font-weight="700" fill="#fff" stroke="none">JSON</text>
      <path d="M48 10h26v12M70 18l4 5 4-5" stroke-width="2"/>
      <path d="M16 64v16h28M40 76l5 4-5 4" stroke-width="2"/>
      <path d="M14 54h9M18 60h8" stroke="#2bb673" stroke-width="3"/>
      <path d="M10 57h6" stroke="#22b8cf" stroke-width="3"/>
      <path d="M28 51h17v-6l12 11-12 11v-6H28z" fill="#3b82f6" stroke-width="2"/>
    </svg>
    <span class="cwrj-text">
      <span class="cwrj-title">CWR-JSON<br>Playground</span>
      <span class="cwrj-tags"><span class="cwrj-tag cwrj-tag-pub">Publishers</span><span class="cwrj-tag cwrj-tag-soc">Societies</span></span>
    </span>
  </a>
  <a class="cwrj-btn" href="https://docs.google.com/spreadsheets/d/1bqRCNafUSCka3eENqO-1M-54kfxanwcsuWaddakfUbw/edit?usp=sharing" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 120 100" aria-hidden="true" fill="none" stroke="#1e3354" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <rect x="4" y="30" width="58" height="46" rx="4" fill="#fff"/>
      <rect x="6" y="41" width="54" height="33" fill="#e3f3e8" stroke="none"/>
      <path d="M4 51h58M4 62h58M20 40v36M34 40v36M48 40v36" stroke="#9fd3b2" stroke-width="1.5"/>
      <path d="M4 40v-6a4 4 0 0 1 4-4h50a4 4 0 0 1 4 4v6z" fill="#1fa463"/>
      <rect x="4" y="30" width="58" height="46" rx="4"/>
      <path d="M44 28C46 16 56 12 70 14" stroke="#2bb673" stroke-width="5"/>
      <path d="M68 7l10 7-10 7z" fill="#2bb673" stroke="none"/>
      <path d="M44 78C46 88 56 90 70 88" stroke="#2bb673" stroke-width="5"/>
      <path d="M68 81l10 7-10 7z" fill="#2bb673" stroke="none"/>
      <path d="M80 4h20l8 8v28H80z" fill="#fff"/>
      <path d="M100 4v8h8"/>
      <text x="94" y="23" text-anchor="middle" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="10" font-weight="700" fill="#1e3354" stroke="none">{ }</text>
      <path d="M80 29h28v11H80z" fill="#12907a"/>
      <text x="94" y="37.5" text-anchor="middle" font-family="inherit" font-size="7" font-weight="700" fill="#fff" stroke="none">JSON</text>
      <path d="M80 56h20l8 8v28H80z" fill="#fff"/>
      <path d="M100 56v8h8"/>
      <text x="94" y="75" text-anchor="middle" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="10" font-weight="700" fill="#1e3354" stroke="none">{ }</text>
      <path d="M80 81h28v11H80z" fill="#12907a"/>
      <text x="94" y="89.5" text-anchor="middle" font-family="inherit" font-size="7" font-weight="700" fill="#fff" stroke="none">JSON</text>
    </svg>
    <span class="cwrj-text">
      <span class="cwrj-title">Google Sheet<br>for CWR-JSON</span>
      <span class="cwrj-tags"><span class="cwrj-tag cwrj-tag-self">Self-Published Author</span></span>
    </span>
  </a>
  <!--
  <a class="cwrj-btn" href="/reference">
    <svg viewBox="0 0 120 100" aria-hidden="true" fill="none" stroke="#1e3354" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <defs>
        <linearGradient id="cwrj-pipe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9c46a"/><stop offset=".5" stop-color="#22c3d6"/><stop offset="1" stop-color="#3b82f6"/></linearGradient>
        <linearGradient id="cwrj-pipe-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a8ef0"/><stop offset="1" stop-color="#22c3d6"/></linearGradient>
      </defs>
      <path d="M22 48a13 13 0 0 1 2-26 18 18 0 0 1 34-6 14 14 0 0 1 16 14 10 10 0 0 1-2 18z" fill="#eef3fb"/>
      <text x="45" y="41" text-anchor="middle" font-family="inherit" font-size="15" font-weight="800" fill="#1e3354" stroke="none">API</text>
      <rect x="70" y="4" width="24" height="30" rx="2" fill="#eef3fb"/>
      <path d="M64 10h18l6 6v26H64z" fill="#fff"/>
      <path d="M82 10v6h6"/>
      <text x="68" y="25" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="7" font-weight="700" fill="#1e3354" stroke="none">&lt;/&gt;</text>
      <path d="M68 31h16M68 36h11" stroke="#3b82f6" stroke-width="2"/>
      <rect x="40" y="48" width="10" height="20" fill="url(#cwrj-pipe-v)" stroke-width="2"/>
      <rect x="37" y="55" width="16" height="5" rx="1" fill="#cbd5e1" stroke-width="2"/>
      <rect x="4" y="68" width="94" height="12" rx="2" fill="url(#cwrj-pipe)" stroke-width="2"/>
      <path d="M8 74h22" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/>
      <rect x="18" y="65" width="5" height="18" rx="1" fill="#cbd5e1" stroke-width="2"/>
      <rect x="64" y="65" width="5" height="18" rx="1" fill="#cbd5e1" stroke-width="2"/>
      <path d="M98 52l14 5v12c0 9-6 15-14 19-8-4-14-10-14-19V57z" fill="#22a06b"/>
      <path d="M91 70l5 5 9-10" stroke="#fff" stroke-width="3"/>
    </svg>
    <span class="cwrj-text">
      <span class="cwrj-title">CWR-JSON API</span>
      <span class="cwrj-tags"><span class="cwrj-tag cwrj-tag-dev">Developers</span></span>
    </span>
  </a>
  -->
</div>
`}</HTMLBlock>

Please click at the bottom right to follow-through to the Introduction or jump directly to the Work metadata, Interested Parties or Sound recording sections below.

<Cards>
  <Card title="Work Metadata" href="/docs/work-metadata" icon="fa-duotone fa-rocket-launch">
    Work Object
  </Card>

  <Card title="Interested Parties" href="/docs/interested-parties" icon="fa-duotone fa-solid fa-users">
    Parties Object mapping in CWR-JSON
  </Card>

  <Card title="Sound Recordings" href="/docs/sound-recordings" icon="fa-duotone fa-light fa-music">
    Sound Recordings mapping
  </Card>
</Cards>

<HTMLBlock>{`
<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #3b82f6; border-radius: 6px; padding: 16px 20px; margin: 20px 0; font-family: inherit;">

  <!-- Header with Icon and Title -->
  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
    <span style="font-size: 20px; line-height: 1;">📣</span>
    <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #0f172a; border: none; padding: 0;">Sign Up</h3>
  </div>

  <!-- Content Container (Float wrapper) -->
  <div style="color: #334155; font-size: 15px; line-height: 1.6;">
    
    <!-- Floated Right Image -->
    <img 
      src="https://files.readme.io/29240446e48edd0752070fec4dd1bc609b22775898a23316cf6ba963faf4ca17-cwr-json-wde.png" 
      alt="Sign up illustration" 
      style="float: right; width: 200px; max-width: 40%; margin-left: 16px; margin-bottom: 12px; border-radius: 6px; object-fit: contain;" 
    />

    <p style="margin: 0 0 12px 0;">

      You are with a Music Publisher and want to finally solve OP-SP work data sharing? You are with a PRO/CMO and want to get high-quality work registrations and ISWC-ISRC links? You are a DSP and want to get the same ISWC-ISRC links on top of your Asset IDs?
    </p>

    <p style="margin: 0 0 16px 0;">

      Then sign-up here for a free Implementation Support service and Newsletter provided courtesy of ALV.
    </p>

    <!-- Clearfix to ensure container wraps floats correctly -->
    <div style="clear: both;"></div>

    <!-- Call to Action Link / Button -->
    <a 
      href="https://forms.gle/SQL7s4YSBNHPVFUC8" 
      target="_blank" 
      rel="noopener noreferrer"
      style="display: inline-block; background-color: #2563eb; color: #ffffff; padding: 8px 16px; border-radius: 6px; text-decoration: none; font-weight: 500; font-size: 14px;"
    >
      Click here to sign-up for free
    </a>

  </div>
</div>
`}</HTMLBlock>