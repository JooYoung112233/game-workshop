"use strict";
(async () => {
  const $ = (id) => document.getElementById(id);
  const bytes = (n) => { const u = ["B", "KB", "MB", "GB"]; let i = 0; while (n >= 1024 && i < 3) { n /= 1024; i++; } return `${n.toFixed(i ? 1 : 0)} ${u[i]}`; };
  try {
    const res = await fetch(window.WORKSHOP_LAUNCHER_INFO || "/download/info", { cache: "no-store" });
    $("loading").hidden = true;
    if (!res.ok) { $("none").hidden = false; return; }
    const r = await res.json();
    const d = new Date(r.publishedAt);
    $("version").textContent = r.version;
    $("meta").textContent = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} · ${bytes(r.size)} · ${/\.zip($|\?)/i.test(r.downloadUrl || "") ? "zip" : "exe 파일 하나"}`;
    $("sha").textContent = r.sha256;
    if (r.notes) { $("notes").textContent = r.notes; $("notes").hidden = false; }
    $("download").href = r.downloadUrl;
    $("ready").hidden = false;
  } catch {
    $("loading").textContent = "런처 정보를 읽지 못했습니다. 잠시 뒤 다시 열어 주세요.";
  }
})();
