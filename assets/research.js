(()=>{const src=new URL("../data/research.json",document.currentScript.src);const nodes=document.querySelectorAll("[data-research-project]");fetch(src,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("fetch");return r.json()}).then(d=>{nodes.forEach(n=>{n.replaceChildren();const p=d.projects.find(x=>x.id===n.dataset.researchProject);if(!p){n.textContent="미확인";return}for(const s of ["자료 확인일: "+d.checkedDate,"연구 기록: "+(p.statusAvailable?"조회 확인":"미확인"),"PDF 원본: "+(p.reportVerified?"검증 완료 · "+p.reportDate:"미확인"),"Drive 목록 대조: "+(p.driveMatch?"일치":"미확인"),"미디어 목록: "+(p.mediaAvailable?"조회 확인":"미확인"),(p.publication==="public_summary_private_original"?"공개용 PDF: 제공 · 누적 원본은 비공개":"원본: 비공개 (공개 승인 후 제공)")]){const el=document.createElement("p");el.textContent=s;n.append(el)}})}).catch(()=>{nodes.forEach(n=>n.textContent="자료 조회 실패 — 현재 상태 미확인")})})();

/* ACRO public-safe synchronization feed. No raw private data or injected HTML. */
(()=>{
  const url=new URL("../data/automation.json",document.currentScript.src);
  const main=document.querySelector("main");
  if(!main)return;
  const page=location.pathname.split("/").filter(Boolean).pop()||"";
  const overview=["progress.html","updates.html","reports.html","research.html"].includes(page);
  const projectMatch=location.pathname.match(/\/projects\/([1-7]|4-[0-5])\.html$/);
  if(!overview&&!projectMatch)return;
  const make=(tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};
  const section=document.createElement("section");section.className="reading";section.id="acro-automatic-sync";main.append(section);
  make("h2",overview?"자동 연동 연구 기록":"자동 연동 연구 기록",section);
  const state=make("p","연동 자료 확인 중…",section);state.className="muted";
  fetch(url,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("fetch");return r.json();}).then(d=>{
    if(d.schema!==1||!/^\d{4}-\d{2}-\d{2}$/.test(d.checkedDate)||!Array.isArray(d.projects)||!Array.isArray(d.approvedUpdates))throw Error("schema");
    state.textContent="자료 조회 기준일: "+d.checkedDate+" · 실험 실행일 또는 검증 완료일이 아닙니다.";
    const rows=d.projects.filter(p=>p&&typeof p.id==="string"&&/^[1-7]$/.test(p.id)&&(overview||p.id===projectMatch[1]));
    const label=v=>v===true?"목록 조회 확인":v===false?"미등록":"미확인";
    if(rows.length){
      const wrap=document.createElement("div");wrap.className="scroll";section.append(wrap);
      const table=document.createElement("table");table.className="status-table";wrap.append(table);
      const head=table.createTHead().insertRow();["프로젝트","연구 상태 자료","미디어 색인","보고서 목록"].forEach(s=>make("th",s,head));
      const body=table.createTBody();
      rows.forEach(p=>{const tr=body.insertRow();["Project "+p.id,label(p.recordAvailable),label(p.mediaIndexAvailable),label(p.reportListed)].forEach(s=>make("td",s,tr));});
    }
    const items=d.approvedUpdates.filter(u=>u&&typeof u.id==="string"&&/^[A-Za-z0-9_-]{1,80}$/.test(u.id)&&/^(?:[1-7]|4-[0-5])$/.test(u.projectId)&&/^\d{4}-\d{2}-\d{2}$/.test(u.date)&&typeof u.title==="string"&&typeof u.summary==="string"&&typeof u.limitations==="string"&&(overview||u.projectId===projectMatch[1])).sort((a,b)=>b.date.localeCompare(a.date));
    if(!items.length)make("p","새로 공개 승인된 연구 기록이 없습니다. 기존 공개 보고서와 역사 기록은 그대로 유지됩니다.",section);
    for(const u of items){const a=document.createElement("article");a.className="section-card";section.append(a);make("h3",u.title,a);make("p","Project "+u.projectId+" · 연구 기준일 "+u.date,a).className="muted";make("p",u.summary,a);make("p","한계: "+u.limitations,a).className="visual-note";}
    make("p","자료 목록의 존재는 실제 실험 성공을 의미하지 않습니다. 비공개 원본과 미승인 결과는 게시하지 않습니다.",section).className="visual-note";
  }).catch(()=>{state.textContent="자동 연동 자료 조회 실패 — 이전 공개 기록을 참고하세요.";});
})();
