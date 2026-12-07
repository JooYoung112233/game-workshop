"use strict";
(async () => {
  const $ = (id) => document.getElementById(id);
  const bytes = (n) => { const u = ["B", "KB", "MB", "GB"]; let i = 0; while (n >= 1024 && i < 3) { n /= 1024; i++; } return `${n.toFixed(i ? 1 : 0)} ${u[i]}`; };
  // GitHub 배포(카탈로그)에서는 초대 코드 안내를 숨긴다.
  if (window.WORKSHOP_MODE === "catalog") {
    document.querySelectorAll(".server-only").forEach((n) => { n.hidden = true; });
    document.querySelectorAll(".catalog-only").forEach((n) => { n.hidden = false; });
  }
  try {
    const res = await fetch(window.WORKSHOP_LAUNCHER_INFO || "/download/info", { cache: "no-store" });
    $("loading").hidden = true;
    if (!res.ok) { $("none").hidden = false; return; }
    const r = await res.json();
    const d = new Date(r.publishedAt);
    $("version").textContent = r.version;
    $("meta").textContent = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} · ${bytes(r.size)} · zip`;
    $("sha").textContent = r.sha256;
    if (r.notes) { $("notes").textContent = r.notes; $("notes").hidden = false; }
    $("download").href = r.downloadUrl;
    $("ready").hidden = false;
  } catch {
    $("loading").textContent = "런처 정보를 읽지 못했습니다. 잠시 뒤 다시 열어 주세요.";
  }
})();
