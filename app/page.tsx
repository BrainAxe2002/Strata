export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;800;900&family=DM+Sans:wght@400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --ink:#0C1118;--amber:#C8821A;--amber-bright:#E8A020;--amber-pale:#FEF3C7;
          --teal:#0C8A7D;--teal-pale:#CCFBF1;--white:#FFFFFF;--off-white:#FAFAF8;
          --gray-50:#F8F6F2;--gray-100:#EEE9E0;--gray-200:#D8D1C4;--gray-400:#9D9080;
          --gray-500:#6B6055;--gray-700:#3D3428;--gray-900:#1A1208;
          --green:#0A7B5A;--green-pale:#D1FAE5;
          --font-display:'Fraunces',Georgia,serif;
          --font-body:'DM Sans',-apple-system,system-ui,sans-serif;
        }
        html{scroll-behavior:smooth}
        body{font-family:var(--font-body);font-size:15px;color:var(--gray-700);background:var(--white);line-height:1.6;overflow-x:hidden}
        .btn{display:inline-flex;align-items:center;gap:7px;padding:10px 20px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;text-decoration:none;border:1.5px solid transparent;transition:all .17s;white-space:nowrap;font-family:var(--font-body)}
        .btn-lg{padding:14px 28px;font-size:15px;border-radius:16px}
        .btn-amber{background:var(--amber);color:#fff;border-color:var(--amber)}
        .btn-amber:hover{background:#A86A10}
        .btn-ink{background:var(--ink);color:#fff;border-color:var(--ink)}
        .btn-ghost{color:rgba(255,255,255,.7);border-color:rgba(255,255,255,.18);background:transparent}
        .btn-ghost:hover{color:#fff;background:rgba(255,255,255,.09)}
        .btn-outline{background:transparent;color:var(--gray-700);border-color:var(--gray-200)}
        .btn-outline:hover{background:var(--gray-50)}
        .tag{font-size:11px;font-weight:600;padding:3px 9px;border-radius:100px;border:1px solid transparent;white-space:nowrap}
        .tag-amber{background:var(--amber-pale);color:#92400E;border-color:#FDE68A}
        .tag-teal{background:var(--teal-pale);color:#0F766E;border-color:#99F6E4}
        .tag-gray{background:var(--gray-50);color:var(--gray-500);border-color:var(--gray-200)}
        .tag-green{background:var(--green-pale);color:#065F46;border-color:#A7F3D0}
        .tag-red{background:#FEE2E2;color:#991B1B;border-color:#FECACA}
        .verified{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:var(--green);background:var(--green-pale);padding:3px 9px;border-radius:100px}
        nav{position:sticky;top:0;z-index:200;background:rgba(12,17,24,.96);backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.07)}
        .nav-inner{max-width:1160px;margin:0 auto;padding:0 24px;height:62px;display:flex;align-items:center}
        .logo{display:flex;align-items:center;gap:10px;text-decoration:none;flex-shrink:0;margin-right:32px}
        .logo-layers{display:flex;flex-direction:column;gap:2.5px;padding:5px 4px;width:28px}
        .ll{border-radius:2px;height:4px}
        .ll1{background:#C8821A;width:100%}
        .ll2{background:#7A7060;width:78%}
        .ll3{background:#565048;width:62%}
        .ll4{background:#3D3830;width:88%}
        .logo-text{font-family:var(--font-display);font-size:18px;font-weight:900;color:#fff;letter-spacing:-0.5px}
        .logo-em{color:var(--amber-bright)}
        .nav-links{display:flex;gap:2px;flex:1}
        .nav-link{color:rgba(255,255,255,.58);font-size:14px;padding:7px 13px;border-radius:6px;text-decoration:none;transition:color .15s,background .15s;font-weight:500}
        .nav-link:hover{color:#fff;background:rgba(255,255,255,.07)}
        .nav-actions{display:flex;gap:10px;align-items:center;margin-left:auto}
        .hero{background:var(--ink);min-height:580px;padding:86px 24px 96px;position:relative;overflow:hidden}
        .hero-texture{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.04) 1px,transparent 1px);background-size:26px 26px;pointer-events:none}
        .hero-glow{position:absolute;top:-160px;right:-200px;width:700px;height:700px;background:radial-gradient(circle,rgba(200,130,26,.07) 0%,transparent 65%);pointer-events:none}
        .stl{position:absolute;left:0;right:0}
        .stl1{bottom:0;height:60px;background:linear-gradient(90deg,rgba(200,130,26,.05),rgba(200,130,26,.08),rgba(200,130,26,.04));border-top:1px solid rgba(200,130,26,.1)}
        .stl2{bottom:44px;height:30px;background:rgba(12,138,125,.04);border-top:1px solid rgba(12,138,125,.08)}
        .stl3{bottom:64px;height:20px;background:rgba(255,255,255,.015);border-top:1px solid rgba(255,255,255,.04)}
        .hero-inner{max-width:1160px;margin:0 auto;position:relative;z-index:2;display:grid;grid-template-columns:1fr 440px;gap:48px;align-items:center}
        .hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(200,130,26,.12);border:1px solid rgba(200,130,26,.28);color:#EFC97A;font-size:11px;font-weight:700;padding:5px 13px;border-radius:100px;margin-bottom:26px;letter-spacing:.8px;text-transform:uppercase}
        .hero-dot{width:6px;height:6px;background:var(--amber-bright);border-radius:50%;animation:pulse 2s infinite}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        .hero-title{font-family:var(--font-display);font-size:clamp(36px,5.5vw,60px);font-weight:900;line-height:1.04;letter-spacing:-1.5px;color:#fff;margin-bottom:20px}
        .hero-title-em{color:var(--amber-bright)}
        .hero-sub{font-size:17px;color:rgba(255,255,255,.56);line-height:1.68;margin-bottom:40px;max-width:520px}
        .hero-ctas{display:flex;gap:13px;flex-wrap:wrap;margin-bottom:56px}
        .hero-stats{display:flex;gap:0}
        .hero-stat{padding-right:32px;border-right:1px solid rgba(255,255,255,.1);margin-right:32px}
        .hero-stat:last-child{border-right:none;margin-right:0;padding-right:0}
        .hero-stat-num{font-family:var(--font-display);font-size:24px;font-weight:800;color:#fff;line-height:1}
        .hero-stat-label{font-size:12px;color:rgba(255,255,255,.4);margin-top:4px}
        .hero-card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:28px;backdrop-filter:blur(8px)}
        .hero-card-title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.9px;color:rgba(255,255,255,.4);margin-bottom:18px}
        .hjp{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);border-radius:16px;padding:16px;margin-bottom:12px;cursor:pointer}
        .hjp:last-child{margin-bottom:0}
        .hjp:hover{border-color:rgba(200,130,26,.4)}
        .hjp-top{display:flex;align-items:center;gap:12px;margin-bottom:10px}
        .hjp-logo{width:36px;height:36px;border-radius:8px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:rgba(255,255,255,.7);flex-shrink:0}
        .hjp-title{font-size:14px;font-weight:600;color:#fff;line-height:1.3}
        .hjp-company{font-size:12px;color:rgba(255,255,255,.45)}
        .hjp-tags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}
        .hjp-tag{font-size:10px;font-weight:600;padding:2px 8px;border-radius:100px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.1)}
        .hjp-tag-amber{background:rgba(200,130,26,.15);color:#EFC97A;border-color:rgba(200,130,26,.25)}
        .hjp-footer{display:flex;justify-content:space-between;align-items:center}
        .hjp-salary{font-size:12px;font-weight:600;color:rgba(255,255,255,.7)}
        .hjp-match-green{font-size:11px;font-weight:700;color:#34D399}
        .hjp-match-amber{font-size:11px;font-weight:700;color:#EFC97A}
        .trust-bar{background:var(--gray-50);border-top:1px solid var(--gray-200);border-bottom:1px solid var(--gray-200);padding:16px 24px}
        .trust-inner{max-width:1160px;margin:0 auto;display:flex;align-items:center;flex-wrap:wrap;gap:16px}
        .trust-label{font-size:11px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.9px;white-space:nowrap;margin-right:16px}
        .trust-logos{display:flex;align-items:center;gap:28px;flex-wrap:wrap}
        .trust-logo{font-size:13px;font-weight:600;color:var(--gray-400)}
        .section-label{display:inline-block;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:var(--amber);margin-bottom:12px}
        .section-title{font-family:var(--font-display);font-size:clamp(28px,4vw,42px);font-weight:800;line-height:1.1;letter-spacing:-0.5px;color:var(--gray-900);margin-bottom:14px}
        .section-sub{font-size:16px;color:var(--gray-500);max-width:560px;line-height:1.72;margin-bottom:52px}
        section{padding:88px 24px}
        .inner{max-width:1160px;margin:0 auto}
        .center{text-align:center}
        .center .section-sub{margin-left:auto;margin-right:auto}
        .problem-section{background:var(--gray-900)}
        .prob-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
        .prob-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:28px;transition:border-color .2s}
        .prob-card:hover{border-color:rgba(200,130,26,.3)}
        .prob-icon{font-size:22px;margin-bottom:14px}
        .prob-card h3{font-size:14px;font-weight:700;color:#fff;margin-bottom:8px}
        .prob-card p{font-size:13px;color:rgba(255,255,255,.48);line-height:1.65}
        .hiw-tab-bar{display:flex;gap:6px;background:var(--gray-100);padding:5px;border-radius:16px;width:fit-content;margin:0 auto 44px}
        .hiw-tab{padding:9px 22px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;border:none;background:transparent;color:var(--gray-500);transition:all .2s;font-family:var(--font-body)}
        .hiw-tab-active{background:var(--white);color:var(--gray-900);box-shadow:0 1px 4px rgba(0,0,0,.08)}
        .hiw-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1px;background:var(--gray-200);border:1px solid var(--gray-200);border-radius:24px;overflow:hidden}
        .hiw-step{background:var(--white);padding:32px}
        .hiw-step-num{width:34px;height:34px;background:var(--amber-pale);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;color:var(--amber);margin-bottom:18px;font-family:var(--font-display)}
        .hiw-step h3{font-size:15px;font-weight:700;color:var(--gray-900);margin-bottom:8px}
        .hiw-step p{font-size:13px;color:var(--gray-500);line-height:1.65}
        .jobs-bg{background:var(--off-white)}
        .filter-bar{display:flex;gap:8px;margin-bottom:24px;flex-wrap:wrap}
        .filter-chip{padding:7px 16px;border-radius:100px;font-size:13px;font-weight:600;cursor:pointer;border:1.5px solid var(--gray-200);background:var(--white);color:var(--gray-500);transition:all .15s;font-family:var(--font-body)}
        .filter-chip-active{background:var(--amber);color:#fff;border-color:var(--amber)}
        .jobs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px;margin-bottom:28px}
        .job-card{background:var(--white);border:1px solid var(--gray-200);border-radius:16px;padding:22px;cursor:pointer;transition:box-shadow .2s,border-color .2s}
        .job-card:hover{box-shadow:0 6px 24px rgba(0,0,0,.08);border-color:var(--gray-300,#C8C1B4)}
        .job-card-top{display:flex;align-items:flex-start;gap:14px;margin-bottom:12px}
        .co-logo{width:44px;height:44px;border-radius:10px;border:1px solid var(--gray-200);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;flex-shrink:0}
        .jt{font-size:15px;font-weight:700;color:var(--gray-900);margin-bottom:2px}
        .jc{font-size:13px;color:var(--gray-500)}
        .job-tags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px}
        .job-meta-line{font-size:12px;color:var(--gray-400);margin-bottom:14px;line-height:1.5}
        .job-footer{display:flex;align-items:center;justify-content:space-between;padding-top:14px;border-top:1px solid var(--gray-100)}
        .job-salary{font-size:13px;font-weight:700;color:var(--gray-900)}
        .match-green{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:700;color:var(--green)}
        .match-amber{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:700;color:var(--amber)}
        .mp-dot-green{width:6px;height:6px;border-radius:50%;background:var(--green)}
        .mp-dot-amber{width:6px;height:6px;border-radius:50%;background:var(--amber)}
        .feat-pill{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;padding:2px 8px;background:var(--amber);color:#fff;border-radius:100px}
        .cand-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
        .cand-card{background:var(--white);border:1px solid var(--gray-200);border-radius:16px;padding:24px;transition:box-shadow .2s;cursor:pointer}
        .cand-card:hover{box-shadow:0 6px 24px rgba(0,0,0,.08)}
        .cand-top{display:flex;align-items:center;gap:14px;margin-bottom:16px}
        .avatar{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800;color:#fff;flex-shrink:0;font-family:var(--font-display)}
        .cand-name{font-size:15px;font-weight:700;color:var(--gray-900)}
        .cand-role{font-size:13px;color:var(--gray-500)}
        .cand-stats{display:grid;grid-template-columns:1fr 1fr 1fr;padding:12px 0;border-top:1px solid var(--gray-100);border-bottom:1px solid var(--gray-100);margin-bottom:14px;text-align:center}
        .cstat{border-right:1px solid var(--gray-100)}
        .cstat:last-child{border-right:none}
        .cstat-num{font-family:var(--font-display);font-size:18px;font-weight:800;color:var(--gray-900)}
        .cstat-label{font-size:11px;color:var(--gray-400);margin-top:2px}
        .cand-tags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px}
        .cand-footer{display:flex;align-items:center;justify-content:space-between}
        .ow-active{font-size:12px;font-weight:600;color:var(--green)}
        .ow-open{font-size:12px;font-weight:600;color:var(--amber)}
        .match-section{background:var(--ink)}
        .match-layout{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
        .match-pt{display:flex;align-items:flex-start;gap:14px;margin-bottom:22px}
        .match-icon{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
        .match-pt-title{font-size:14px;font-weight:700;color:#fff;margin-bottom:4px}
        .match-pt-desc{font-size:13px;color:rgba(255,255,255,.48);line-height:1.6}
        .match-box{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:24px;padding:32px}
        .match-top{display:flex;align-items:center;justify-content:center;gap:20px;margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,.08)}
        .match-circle{width:88px;height:88px;border-radius:50%;border:3px solid rgba(255,255,255,.08);display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}
        .match-arc{position:absolute;inset:0;border-radius:50%;border:3px solid transparent;border-top-color:#10B981;border-right-color:#10B981;border-bottom-color:#10B981;transform:rotate(-36deg)}
        .match-num{font-family:var(--font-display);font-size:26px;font-weight:900;color:#fff;line-height:1}
        .match-denom{font-size:11px;color:rgba(255,255,255,.4)}
        .match-badge{background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.25);color:#34D399;font-size:12px;font-weight:700;padding:6px 16px;border-radius:100px}
        .match-bars{display:flex;flex-direction:column;gap:12px}
        .mbar-row{display:flex;align-items:center;gap:12px}
        .mbar-label{font-size:12px;color:rgba(255,255,255,.55);width:150px;flex-shrink:0}
        .mbar-track{flex:1;height:5px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden}
        .mbar-fill{height:100%;border-radius:3px}
        .mbar-score{font-size:11px;font-weight:600;color:rgba(255,255,255,.4);width:38px;text-align:right}
        .match-pair{font-size:11px;color:rgba(255,255,255,.3);text-align:center;margin-top:18px;padding-top:18px;border-top:1px solid rgba(255,255,255,.07)}
        .feat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
        .feat-item{padding:28px;border:1px solid var(--gray-200);border-radius:16px;background:var(--white);transition:border-color .2s}
        .feat-item:hover{border-color:var(--amber)}
        .feat-icon{width:42px;height:42px;background:var(--amber-pale);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:19px;margin-bottom:16px}
        .feat-item h3{font-size:15px;font-weight:700;color:var(--gray-900);margin-bottom:7px}
        .feat-item p{font-size:13px;color:var(--gray-500);line-height:1.65}
        .test-bg{background:var(--gray-50)}
        .test-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
        .test-card{background:var(--white);border:1px solid var(--gray-200);border-radius:16px;padding:28px}
        .test-stars{color:var(--amber);font-size:15px;margin-bottom:14px}
        .test-quote{font-size:14px;color:var(--gray-700);line-height:1.72;margin-bottom:22px;font-style:italic}
        .test-author{display:flex;align-items:center;gap:12px}
        .test-name{font-size:13px;font-weight:700;color:var(--gray-900)}
        .test-role{font-size:12px;color:var(--gray-400)}
        .price-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:18px;max-width:900px;margin:0 auto}
        .price-card{background:var(--white);border:1.5px solid var(--gray-200);border-radius:24px;padding:32px;position:relative}
        .price-card-popular{border-color:var(--amber);background:var(--off-white)}
        .pop-badge{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:var(--amber);color:#fff;font-size:11px;font-weight:700;padding:4px 14px;border-radius:100px;text-transform:uppercase;letter-spacing:.5px;white-space:nowrap}
        .price-tier{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.9px;color:var(--amber);margin-bottom:7px}
        .price-name{font-family:var(--font-display);font-size:22px;font-weight:800;color:var(--gray-900);margin-bottom:6px}
        .price-amount{font-family:var(--font-display);font-size:34px;font-weight:900;color:var(--gray-900);line-height:1;margin-bottom:4px}
        .price-amount-sub{font-size:15px;font-weight:500;color:var(--gray-400);font-family:var(--font-body)}
        .price-desc{font-size:13px;color:var(--gray-500);margin-bottom:22px;padding-bottom:22px;border-bottom:1px solid var(--gray-200)}
        .price-feats{display:flex;flex-direction:column;gap:10px;margin-bottom:26px}
        .price-feat{display:flex;align-items:flex-start;gap:9px;font-size:13px;color:var(--gray-700)}
        .pf-check{color:var(--green);flex-shrink:0;line-height:1.5;font-size:14px}
        .price-ppp{margin-top:24px;padding:18px 24px;background:var(--gray-50);border:1px solid var(--gray-200);border-radius:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;max-width:900px;margin-left:auto;margin-right:auto}
        .cta-section{background:var(--amber)}
        .cta-layout{max-width:1160px;margin:0 auto;padding:80px 24px;display:grid;grid-template-columns:1fr 440px;gap:48px;align-items:center}
        .cta-h2{font-family:var(--font-display);font-size:clamp(26px,4vw,38px);font-weight:900;color:#fff;line-height:1.1;margin-bottom:14px}
        .cta-sub{font-size:16px;color:rgba(255,255,255,.75);margin-bottom:30px}
        .cta-btns{display:flex;gap:12px;flex-wrap:wrap}
        .btn-white{background:#fff;color:var(--amber);border-color:#fff;font-weight:700}
        .btn-white:hover{background:var(--amber-pale)}
        .cta-box{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.24);border-radius:24px;padding:30px}
        .cta-box h3{font-size:16px;font-weight:700;color:#fff;margin-bottom:16px}
        .cta-row{display:flex;gap:10px}
        .cta-input{flex:1;padding:11px 14px;border:1.5px solid rgba(255,255,255,.3);border-radius:10px;background:rgba(255,255,255,.15);color:#fff;font-size:14px;outline:none;font-family:var(--font-body)}
        .cta-input::placeholder{color:rgba(255,255,255,.5)}
        .cta-perks{display:flex;flex-direction:column;gap:9px;margin-top:16px}
        .cta-perk{display:flex;align-items:center;gap:8px;font-size:13px;color:rgba(255,255,255,.85)}
        footer{background:var(--gray-900);color:rgba(255,255,255,.5);padding:56px 24px 36px}
        .foot-inner{max-width:1160px;margin:0 auto}
        .foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;padding-bottom:44px;border-bottom:1px solid rgba(255,255,255,.08);margin-bottom:28px}
        .foot-brand p{font-size:13px;line-height:1.7;margin-top:11px;max-width:280px;color:rgba(255,255,255,.4)}
        .foot-col h4{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.9px;color:rgba(255,255,255,.3);margin-bottom:14px}
        .foot-link{display:block;color:rgba(255,255,255,.5);font-size:13px;text-decoration:none;margin-bottom:9px;transition:color .15s}
        .foot-link:hover{color:rgba(255,255,255,.85)}
        .foot-bottom{display:flex;justify-content:space-between;align-items:center;font-size:12px;flex-wrap:wrap;gap:10px}
        .foot-copy{color:rgba(255,255,255,.3)}
        @media(max-width:900px){
          .hero-inner{grid-template-columns:1fr}
          .hero-card{display:none}
          .match-layout{grid-template-columns:1fr}
          .cta-layout{grid-template-columns:1fr}
          .foot-grid{grid-template-columns:1fr 1fr}
        }
        @media(max-width:640px){
          .nav-links{display:none}
          .hero{padding:60px 20px 72px}
          .cta-row{flex-direction:column}
          .foot-grid{grid-template-columns:1fr}
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-inner">
          <a href="/" className="logo">
            <div className="logo-layers">
              <div className="ll ll1"></div>
              <div className="ll ll2"></div>
              <div className="ll ll3"></div>
              <div className="ll ll4"></div>
            </div>
            <span className="logo-text">STR<span className="logo-em">A</span>TA</span>
          </a>
          <div className="nav-links">
            <a href="#jobs" className="nav-link">Browse Jobs</a>
            <a href="#candidates" className="nav-link">Find Talent</a>
            <a href="#how-it-works" className="nav-link">How it Works</a>
            <a href="#pricing" className="nav-link">Pricing</a>
          </div>
          <div className="nav-actions">
            <a href="/login" className="btn btn-ghost">Log in</a>
            <a href="/signup" className="btn btn-amber">Get started →</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-texture"></div>
        <div className="hero-glow"></div>
        <div className="stl stl3"></div>
        <div className="stl stl2"></div>
        <div className="stl stl1"></div>
        <div className="hero-inner">
          <div>
            <div className="hero-badge">
              <div className="hero-dot"></div>
              Africa&apos;s first geoscience talent platform
            </div>
            <h1 className="hero-title">
              The hiring platform<br />built for<br />
              <span className="hero-title-em">earth scientists</span>
            </h1>
            <p className="hero-sub">Strata connects geologists, geophysicists, and earth science professionals with mining companies, exploration firms, and consultancies — using matching logic that actually speaks the language of your industry.</p>
            <div className="hero-ctas">
              <a href="/signup?role=candidate" className="btn btn-amber btn-lg" style={{fontSize:'16px',padding:'16px 32px'}}>I&apos;m a geoscientist →</a>
              <a href="/signup?role=employer" className="btn btn-ghost btn-lg" style={{fontSize:'16px',padding:'16px 32px'}}>I&apos;m hiring talent</a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><div className="hero-stat-num">2 400+</div><div className="hero-stat-label">Geo professionals</div></div>
              <div className="hero-stat"><div className="hero-stat-num">340+</div><div className="hero-stat-label">Active roles</div></div>
              <div className="hero-stat"><div className="hero-stat-num">180+</div><div className="hero-stat-label">Companies hiring</div></div>
              <div className="hero-stat"><div className="hero-stat-num">38 days</div><div className="hero-stat-label">Avg. time-to-hire</div></div>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-title">Live matches for you</div>
            <div className="hjp">
              <div className="hjp-top">
                <div className="hjp-logo" style={{background:'rgba(200,130,26,.2)',color:'#EFC97A'}}>IVN</div>
                <div><div className="hjp-title">Senior Exploration Geologist</div><div className="hjp-company">Ivanhoe Mines · Limpopo</div></div>
              </div>
              <div className="hjp-tags">
                <span className="hjp-tag hjp-tag-amber">PGMs</span>
                <span className="hjp-tag">Leapfrog</span>
                <span className="hjp-tag">SAMREC</span>
                <span className="hjp-tag">FIFO 6/3</span>
              </div>
              <div className="hjp-footer"><div className="hjp-salary">R780k – R950k/yr</div><div className="hjp-match-green">92% match</div></div>
            </div>
            <div className="hjp">
              <div className="hjp-top">
                <div className="hjp-logo" style={{background:'rgba(12,138,125,.2)',color:'#34D399'}}>KAK</div>
                <div><div className="hjp-title">Exploration Geologist (Copper)</div><div className="hjp-company">Kamoa-Kakula JV · DRC</div></div>
              </div>
              <div className="hjp-tags">
                <span className="hjp-tag hjp-tag-amber">Copper</span>
                <span className="hjp-tag hjp-tag-amber">Cobalt</span>
                <span className="hjp-tag">Leapfrog Edge</span>
              </div>
              <div className="hjp-footer"><div className="hjp-salary">USD $90k – $115k/yr</div><div className="hjp-match-green">88% match</div></div>
            </div>
            <div className="hjp">
              <div className="hjp-top">
                <div className="hjp-logo">SRK</div>
                <div><div className="hjp-title">Senior Hydrogeologist</div><div className="hjp-company">SRK Consulting · Cape Town</div></div>
              </div>
              <div className="hjp-tags">
                <span className="hjp-tag">Hydrogeology</span>
                <span className="hjp-tag">Modflow</span>
                <span className="hjp-tag">ArcGIS</span>
              </div>
              <div className="hjp-footer"><div className="hjp-salary">R55k – R75k/mo</div><div className="hjp-match-amber">74% match</div></div>
            </div>
          </div>
        </div>
      </div>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-inner">
          <span className="trust-label">Trusted by teams at</span>
          <div className="trust-logos">
            <span className="trust-logo">Anglo American</span>
            <span className="trust-logo">Gold Fields</span>
            <span className="trust-logo">Ivanhoe Mines</span>
            <span className="trust-logo">SRK Consulting</span>
            <span className="trust-logo">AngloGold Ashanti</span>
            <span className="trust-logo">Mintek</span>
          </div>
        </div>
      </div>

      {/* PROBLEM */}
      <section className="problem-section">
        <div className="inner">
          <span className="section-label">The problem</span>
          <h2 className="section-title" style={{color:'#fff',maxWidth:'560px'}}>Generic job boards don&apos;t speak geoscience</h2>
          <p className="section-sub" style={{color:'rgba(255,255,255,.5)'}}>LinkedIn doesn&apos;t know PGMs from gold from copper. Recruiters send the wrong CVs. Good candidates get buried. The earth science industry deserves better.</p>
          <div className="prob-grid">
            {[
              {icon:'🧭',title:'No commodity filtering',desc:"Generic boards can't distinguish gold from PGMs from copper. Every search returns noise."},
              {icon:'📄',title:'CV stacks nobody reads',desc:'Exploration managers get 200 CVs per role. Most are wrong. Great candidates disappear.'},
              {icon:'🔄',title:'Rotational work ignored',desc:"Generic platforms can't handle FIFO, DIDO, or site-based rotations."},
              {icon:'🏅',title:'Credentials unverified',desc:'SACNASP, Pr.Sci.Nat, MHSA competencies — no mainstream platform validates these.'},
              {icon:'🌍',title:'Africa is an afterthought',desc:'DRC, Botswana, Zambia, Zimbabwe — rich mining destinations ignored by global platforms.'},
              {icon:'💻',title:'Software not searchable',desc:"You can't filter for Leapfrog + Micromine + QGIS anywhere. Strata was built for exactly that."},
            ].map((c) => (
              <div className="prob-card" key={c.title}>
                <div className="prob-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works">
        <div className="inner center">
          <span className="section-label">How it works</span>
          <h2 className="section-title">A smarter way to hire and be hired</h2>
          <p className="section-sub">Whether you&apos;re a geologist or an exploration manager — Strata makes it fast, targeted, and transparent.</p>
          <div className="hiw-tab-bar">
            <button className="hiw-tab hiw-tab-active">For Geoscientists</button>
            <button className="hiw-tab">For Employers</button>
          </div>
          <div className="hiw-steps">
            {[
              {n:'1',h:'Build your geo profile',p:'Commodity exposure, software skills, certifications, rotation preferences — fields that actually matter in mining.'},
              {n:'2',h:'Get matched instantly',p:'Our engine surfaces roles aligned with your experience, location, rotation availability, and career goals.'},
              {n:'3',h:'Let employers approach you',p:'Keep your profile private. Employers send intro requests and you control every conversation.'},
              {n:'4',h:'Land your next role',p:'View salary benchmarks, company profiles, and compare offers — all in Strata.'},
            ].map((s) => (
              <div className="hiw-step" key={s.n}>
                <div className="hiw-step-num">{s.n}</div>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOBS */}
      <section className="jobs-bg" id="jobs">
        <div className="inner">
          <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:'20px',marginBottom:'36px',flexWrap:'wrap'}}>
            <div>
              <span className="section-label">Live opportunities</span>
              <h2 className="section-title" style={{marginBottom:'6px'}}>340 roles posted this week</h2>
              <p style={{color:'var(--gray-500)',fontSize:'15px'}}>All geoscience. Zero noise.</p>
            </div>
            <a href="/jobs" className="btn btn-outline btn-lg">View all roles →</a>
          </div>
          <div className="filter-bar">
            {['All roles','Exploration','Mine geology','Environmental','GIS / Remote sensing','Hydrogeology'].map((f,i) => (
              <button key={f} className={`filter-chip${i===0?' filter-chip-active':''}`}>{f}</button>
            ))}
          </div>
          <div className="jobs-grid">
            {[
              {logo:'IVN',logoBg:'#FEF3C7',logoColor:'#92400E',title:'Senior Exploration Geologist',company:'Ivanhoe Mines · Limpopo, South Africa',tags:[{l:'PGMs',t:'amber'},{l:'Platinum',t:'amber'},{l:'Leapfrog Geo',t:'teal'},{l:'SAMREC',t:'gray'},{l:'FIFO 6/3',t:'gray'}],meta:'8+ yrs · BSc Geology · Bushveld Complex · Pr.Sci.Nat adv.',salary:'R780k – R950k/yr',match:'92%',matchType:'green',age:'2d ago',featured:true},
              {logo:'GFI',logoBg:'#FEF9C3',logoColor:'#713F12',title:'Resource Geologist',company:'Gold Fields · West Wits, Gauteng',tags:[{l:'Gold',t:'amber'},{l:'Surpac',t:'teal'},{l:'Datamine',t:'teal'},{l:'SAMREC',t:'gray'},{l:'Permanent',t:'green'}],meta:'5–8 yrs · Deep-level gold · Geostatistics · Underground',salary:'R620k – R750k/yr',match:'88%',matchType:'green',age:'1d ago',featured:false},
              {logo:'SRK',logoBg:'#E0F2FE',logoColor:'#0369A1',title:'Senior Hydrogeologist',company:'SRK Consulting · Cape Town (hybrid)',tags:[{l:'Hydrogeology',t:'teal'},{l:'Modflow',t:'teal'},{l:'ArcGIS Pro',t:'teal'},{l:'EIA',t:'gray'},{l:'Hybrid',t:'green'}],meta:'6+ yrs · Water licences · Pumping tests · SANS 10400',salary:'R55k – R75k/mo',match:'74%',matchType:'amber',age:'3d ago',featured:false},
              {logo:'AAL',logoBg:'#F0FDF4',logoColor:'#166534',title:'GIS / Remote Sensing Specialist',company:'Anglo American · Johannesburg (office)',tags:[{l:'QGIS',t:'teal'},{l:'Earth Engine',t:'teal'},{l:'Python',t:'teal'},{l:'ENVI',t:'teal'},{l:'Permanent',t:'green'}],meta:'4+ yrs · Multi-spectral analysis · Exploration targeting',salary:'R540k – R680k/yr',match:'79%',matchType:'amber',age:'Today',featured:false},
              {logo:'KAK',logoBg:'#FFF7ED',logoColor:'#9A3412',title:'Exploration Geologist (DRC)',company:'Kamoa-Kakula JV · Kolwezi, DRC',tags:[{l:'Copper',t:'amber'},{l:'Cobalt',t:'amber'},{l:'Leapfrog Edge',t:'teal'},{l:'FIFO 4/4',t:'red'}],meta:'3–6 yrs · Sediment-hosted Cu · RC + diamond drilling · JORC',salary:'USD $85k – $110k/yr',match:'91%',matchType:'green',age:'5d ago',featured:false},
              {logo:'WOR',logoBg:'#EFF6FF',logoColor:'#1D4ED8',title:'Environmental Geologist',company:'Worley · Pretoria (hybrid)',tags:[{l:'Environmental',t:'teal'},{l:'ArcGIS Pro',t:'teal'},{l:'Mine closure',t:'gray'},{l:'Contract 12mo',t:'green'}],meta:'5+ yrs · EIA/EMPr · NEMA/MPRDA · TSF assessment',salary:'R480k – R580k/yr',match:'71%',matchType:'amber',age:'2d ago',featured:false},
            ].map((j) => (
              <div className="job-card" key={j.title}>
                <div className="job-card-top">
                  <div className="co-logo" style={{background:j.logoBg,color:j.logoColor}}>{j.logo}</div>
                  <div>
                    <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'2px'}}>
                      <div className="jt">{j.title}</div>
                      {j.featured && <span className="feat-pill">Featured</span>}
                    </div>
                    <div className="jc">{j.company}</div>
                  </div>
                </div>
                <div className="job-tags">
                  {j.tags.map((t) => <span key={t.l} className={`tag tag-${t.t}`}>{t.l}</span>)}
                </div>
                <div className="job-meta-line">{j.meta}</div>
                <div className="job-footer">
                  <div className="job-salary">{j.salary}</div>
                  <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
                    <span className={j.matchType==='green'?'match-green':'match-amber'}>
                      <span className={j.matchType==='green'?'mp-dot-green':'mp-dot-amber'}></span>
                      {j.match} match
                    </span>
                    <span style={{fontSize:'12px',color:'var(--gray-400)'}}>{j.age}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center'}}>
            <a href="/jobs" className="btn btn-outline btn-lg">Browse all 340 roles →</a>
          </div>
        </div>
      </section>

      {/* CANDIDATES */}
      <section id="candidates">
        <div className="inner">
          <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:'20px',marginBottom:'40px',flexWrap:'wrap'}}>
            <div>
              <span className="section-label">Talent directory</span>
              <h2 className="section-title" style={{marginBottom:'6px'}}>2 400+ verified geoscientists</h2>
              <p style={{color:'var(--gray-500)',fontSize:'15px'}}>Searchable by commodity, software, experience, and location.</p>
            </div>
            <a href="/candidates" className="btn btn-ink btn-lg">Search candidates →</a>
          </div>
          <div className="cand-grid">
            {[
              {initials:'NS',bg:'#7C3AED',name:'Nomvula S.',role:'Senior Exploration Geologist · Cape Town',yrs:'11',comm:'3',soft:'6',tags:[{l:'Gold',t:'amber'},{l:'PGMs',t:'amber'},{l:'Leapfrog',t:'teal'},{l:'QGIS',t:'teal'},{l:'SAMREC',t:'gray'},{l:'Pr.Sci.Nat',t:'gray'}],status:'active'},
              {initials:'TM',bg:'#0369A1',name:'Themba M.',role:'Mine Geologist / Grade Control · Rustenburg',yrs:'7',comm:'2',soft:'4',tags:[{l:'PGMs',t:'amber'},{l:'Chrome',t:'amber'},{l:'Surpac',t:'teal'},{l:'Vulcan',t:'teal'},{l:'Underground',t:'gray'}],status:'open'},
              {initials:'LV',bg:'#0F766E',name:'Liesl V.',role:'Hydrogeologist · Pretoria',yrs:'9',comm:'4',soft:'5',tags:[{l:'Hydrogeology',t:'teal'},{l:'Modflow',t:'teal'},{l:'ArcGIS',t:'teal'},{l:'Pumping tests',t:'gray'},{l:'NEMA',t:'gray'}],status:'active'},
            ].map((c) => (
              <div className="cand-card" key={c.name}>
                <div className="cand-top">
                  <div className="avatar" style={{background:c.bg}}>{c.initials}</div>
                  <div><div className="cand-name">{c.name}</div><div className="cand-role">{c.role}</div></div>
                </div>
                <div className="cand-stats">
                  <div className="cstat"><div className="cstat-num">{c.yrs}</div><div className="cstat-label">Years exp</div></div>
                  <div className="cstat"><div className="cstat-num">{c.comm}</div><div className="cstat-label">Commodities</div></div>
                  <div className="cstat"><div className="cstat-num">{c.soft}</div><div className="cstat-label">Software</div></div>
                </div>
                <div className="cand-tags">
                  {c.tags.map((t) => <span key={t.l} className={`tag tag-${t.t}`}>{t.l}</span>)}
                </div>
                <div className="cand-footer">
                  <div className="verified">✓ Verified</div>
                  {c.status==='active'
                    ? <div className="ow-active">● Actively looking</div>
                    : <div className="ow-open">◐ Open to offers</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MATCH ENGINE */}
      <section className="match-section">
        <div className="inner">
          <div className="match-layout">
            <div>
              <span className="section-label">The matching engine</span>
              <h2 className="section-title" style={{color:'#fff'}}>A score built on how mining actually works</h2>
              <p className="section-sub" style={{color:'rgba(255,255,255,.5)'}}>Not just keywords. Strata weighs commodity experience, software proficiency, project stage, and rotation compatibility.</p>
              {[
                {bg:'rgba(200,130,26,.15)',icon:'⚡',title:'Mandatory filters first',desc:'Work auth, rotation availability, and minimum experience are hard gates — no weak matches surface.'},
                {bg:'rgba(12,138,125,.15)',icon:'🎯',title:'Weighted scoring on 8 dimensions',desc:'Commodity (25%), software (20%), role (15%), project stage, deposit type, location, standards, certs.'},
                {bg:'rgba(10,123,90,.15)',icon:'✓',title:'Transparent — no black box',desc:'Every score is explained. Candidates and employers see the same breakdown.'},
              ].map((p) => (
                <div className="match-pt" key={p.title}>
                  <div className="match-icon" style={{background:p.bg}}>{p.icon}</div>
                  <div><div className="match-pt-title">{p.title}</div><div className="match-pt-desc">{p.desc}</div></div>
                </div>
              ))}
            </div>
            <div className="match-box">
              <div className="match-top">
                <div className="match-circle">
                  <div className="match-arc"></div>
                  <div className="match-num">91</div>
                  <div className="match-denom">/ 100</div>
                </div>
                <div className="match-badge">⭐ Excellent Match</div>
              </div>
              <div className="match-bars">
                {[
                  {label:'Commodity exposure',w:'96%',color:'#C8821A',score:'24/25'},
                  {label:'Software skills',w:'90%',color:'#0C8A7D',score:'18/20'},
                  {label:'Role specialisation',w:'100%',color:'#7C3AED',score:'15/15'},
                  {label:'Project stage',w:'80%',color:'#C8821A',score:'8/10'},
                  {label:'Location / relocation',w:'100%',color:'#10B981',score:'10/10'},
                  {label:'Reporting standards',w:'80%',color:'#0369A1',score:'4/5'},
                  {label:'Certifications',w:'60%',color:'#6B7280',score:'3/5'},
                ].map((b) => (
                  <div className="mbar-row" key={b.label}>
                    <div className="mbar-label">{b.label}</div>
                    <div className="mbar-track"><div className="mbar-fill" style={{width:b.w,background:b.color}}></div></div>
                    <div className="mbar-score">{b.score}</div>
                  </div>
                ))}
              </div>
              <div className="match-pair">Nomvula S. ↔ Senior Exploration Geologist · Ivanhoe Mines</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section>
        <div className="inner center">
          <span className="section-label">Platform features</span>
          <h2 className="section-title">Every feature shaped by how geoscience hiring works</h2>
          <p className="section-sub">From RC chip logging tags to SAMREC verification — Strata speaks the language of the mine floor and the exploration camp.</p>
          <div className="feat-grid">
            {[
              {icon:'🪨',title:'Commodity-specific profiles',desc:'Tag every commodity with years of experience — gold, PGMs, copper, coal, lithium, rare earths.'},
              {icon:'💻',title:'Software skill matching',desc:'Leapfrog, Surpac, Vulcan, Micromine, QGIS, Oasis montaj, Python — proficiency-rated and searchable.'},
              {icon:'🔄',title:'Rotational work support',desc:'FIFO, DIDO, resident, office. Specify your schedule and match with roles that suit your life.'},
              {icon:'📋',title:'Reporting standards filter',desc:'SAMREC, JORC, NI 43-101, PERC. Employers require standards. Candidates display familiarity.'},
              {icon:'✅',title:'Professional verification',desc:'Strata verifies SACNASP, Pr.Sci.Nat, MHSA competencies, and degree credentials.'},
              {icon:'🌍',title:'Africa-first, globally capable',desc:'Work authorizations for SA, Botswana, DRC, Zambia, Zimbabwe. Australia and Canada next.'},
              {icon:'📊',title:'Salary benchmarking',desc:'See where you sit in the market by role, commodity, experience, and region.'},
              {icon:'🤝',title:'Private profile, warm intros',desc:'Control who sees you. Employers send intro requests — you decide. No cold calls, ever.'},
              {icon:'📄',title:'CV parsing and upload',desc:'Upload your PDF CV and our AI extracts your experience into your structured geo profile.'},
            ].map((f) => (
              <div className="feat-item" key={f.title}>
                <div className="feat-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="test-bg">
        <div className="inner center">
          <span className="section-label">Stories</span>
          <h2 className="section-title">What the industry is saying</h2>
          <p className="section-sub">From site geologists to exploration managers — Strata is changing how geoscience professionals find opportunity.</p>
          <div className="test-grid">
            {[
              {initials:'KD',bg:'#7C3AED',quote:'"After 8 years in gold exploration I wanted to move into copper. LinkedIn had no idea what that meant. Strata matched me to 3 copper roles in the DRC within 48 hours of creating my profile."',name:'Kagiso D.',role:'Senior Exploration Geologist · Kolwezi, DRC'},
              {initials:'JW',bg:'#0369A1',quote:'"We\'d spent 3 months trying to find a Leapfrog-proficient resource geologist with PGM experience. I posted on Strata on Tuesday and had 4 qualified candidates to interview by Thursday."',name:'James W.',role:'Exploration Manager · Junior Mining Company'},
              {initials:'TN',bg:'#0F766E',quote:'"As a specialist geoscience recruiter, Strata has changed everything. Filtering by Surpac + SAMREC + gold + Western Cape saves me hours every week."',name:'Thandi N.',role:'Director · Specialist Mining Recruitment Firm'},
            ].map((t) => (
              <div className="test-card" key={t.name}>
                <div className="test-stars">★★★★★</div>
                <p className="test-quote">{t.quote}</p>
                <div className="test-author">
                  <div className="avatar" style={{background:t.bg,width:'40px',height:'40px',fontSize:'14px'}}>{t.initials}</div>
                  <div><div className="test-name">{t.name}</div><div className="test-role">{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing">
        <div className="inner center">
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Simple, transparent pricing</h2>
          <p className="section-sub">Candidates are always free. Employers start with a free trial — no credit card required.</p>
          <div className="price-grid">
            {[
              {tier:'Candidate',name:'Professional',amount:'R0',sub:'/ always',desc:'Free forever. Your profile, your career, your control.',feats:['Full geo-specific profile builder','Browse and apply to all jobs','Match alerts by email','Salary benchmarking','CV upload and AI parsing','Profile visibility controls'],href:'/signup?role=candidate',btnClass:'btn-outline',btnText:'Create your profile →',popular:false},
              {tier:'Employer',name:'Growth',amount:'R3 999',sub:'/ month',desc:'For active mining companies and exploration firms hiring regularly.',feats:['10 active job postings','Full candidate search and filters','Match scoring with breakdowns','Direct messaging to candidates','Company profile page','2 team seats included'],href:'/signup?role=employer',btnClass:'btn-ink',btnText:'Start free trial →',popular:true},
              {tier:'Recruiter',name:'Agency',amount:'R7 999',sub:'/ month',desc:'For specialist recruitment firms managing multiple client roles.',feats:['Unlimited job postings','Full candidate database access','Multi-client pipeline tools','5 team seats included','2 featured listing credits/mo','Priority support'],href:'/contact',btnClass:'btn-outline',btnText:'Talk to us →',popular:false},
            ].map((p) => (
              <div key={p.name} className={`price-card${p.popular?' price-card-popular':''}`}>
                {p.popular && <div className="pop-badge">Most popular</div>}
                <div className="price-tier">{p.tier}</div>
                <div className="price-name">{p.name}</div>
                <div className="price-amount">{p.amount} <span className="price-amount-sub">{p.sub}</span></div>
                <div className="price-desc">{p.desc}</div>
                <div className="price-feats">
                  {p.feats.map((f) => <div key={f} className="price-feat"><span className="pf-check">✓</span>{f}</div>)}
                </div>
                <a href={p.href} className={`btn ${p.btnClass} btn-lg`} style={{width:'100%',justifyContent:'center'}}>{p.btnText}</a>
              </div>
            ))}
          </div>
          <div className="price-ppp">
            <div>
              <div style={{fontSize:'15px',fontWeight:700,color:'var(--gray-900)',marginBottom:'4px'}}>Just need to post one job?</div>
              <div style={{fontSize:'14px',color:'var(--gray-500)'}}>Pay-per-post at R799 per listing — no subscription. Featured placement for R499 extra.</div>
            </div>
            <a href="/post-job" className="btn btn-outline btn-lg">Post a single job →</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="cta-section">
        <div className="cta-layout">
          <div>
            <h2 className="cta-h2">Ready to find your place in the earth sciences?</h2>
            <p className="cta-sub">Join 2 400+ geoscience professionals and 180+ companies already on Strata.</p>
            <div className="cta-btns">
              <a href="/signup?role=candidate" className="btn btn-white btn-lg">Create your profile →</a>
              <a href="/signup?role=employer" className="btn btn-lg" style={{background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,.5)'}}>Post your first role</a>
            </div>
          </div>
          <div className="cta-box">
            <h3>Get early access updates</h3>
            <div className="cta-row">
              <input className="cta-input" type="email" placeholder="your@email.com" />
              <button className="btn btn-white" style={{flexShrink:0,fontSize:'13px'}}>Notify me</button>
            </div>
            <div className="cta-perks">
              <div className="cta-perk"><span>✓</span> Always free for candidates</div>
              <div className="cta-perk"><span>✓</span> Free employer trial — no credit card</div>
              <div className="cta-perk"><span>✓</span> Built for South Africa, expanding globally</div>
              <div className="cta-perk"><span>✓</span> 100% geoscience — zero noise</div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="foot-inner">
          <div className="foot-grid">
            <div className="foot-brand">
              <div className="logo" style={{cursor:'default'}}>
                <div className="logo-layers">
                  <div className="ll ll1"></div><div className="ll ll2"></div>
                  <div className="ll ll3"></div><div className="ll ll4"></div>
                </div>
                <span className="logo-text">STR<span className="logo-em">A</span>TA</span>
              </div>
              <p>The specialized hiring marketplace for geologists, geophysicists, hydrogeologists, and earth science professionals. Launched Cape Town, 2025.</p>
            </div>
            <div className="foot-col">
              <h4>For Geoscientists</h4>
              <a href="/signup?role=candidate" className="foot-link">Create your profile</a>
              <a href="/jobs" className="foot-link">Browse jobs</a>
              <a href="/salary" className="foot-link">Salary benchmarks</a>
              <a href="/verify" className="foot-link">Get verified</a>
            </div>
            <div className="foot-col">
              <h4>For Employers</h4>
              <a href="/post-job" className="foot-link">Post a job</a>
              <a href="/candidates" className="foot-link">Search candidates</a>
              <a href="/pricing" className="foot-link">Pricing</a>
              <a href="/recruiter" className="foot-link">Recruiter plans</a>
            </div>
            <div className="foot-col">
              <h4>Company</h4>
              <a href="/about" className="foot-link">About Strata</a>
              <a href="/blog" className="foot-link">Blog</a>
              <a href="/contact" className="foot-link">Contact us</a>
              <a href="/privacy" className="foot-link">Privacy policy</a>
              <a href="/terms" className="foot-link">Terms of service</a>
            </div>
          </div>
          <div className="foot-bottom">
            <span className="foot-copy">© 2025 Strata Technologies (Pty) Ltd · Cape Town, South Africa</span>
            <span className="foot-copy">Built for earth scientists, by people who love the industry.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
