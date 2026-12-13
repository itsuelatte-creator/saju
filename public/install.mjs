const installButton = document.getElementById("install-app");
const guide = document.getElementById("install-guide");
const instructions = document.getElementById("install-instructions");
const standalone = matchMedia("(display-mode: standalone)");
let installPrompt;

function updateInstallButton() {
  installButton.hidden = standalone.matches || navigator.standalone === true;
}

updateInstallButton();
standalone.addEventListener("change", updateInstallButton);

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener("appinstalled", () => {
  installPrompt = undefined;
  installButton.hidden = true;
});

function showGuide() {
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  instructions.textContent = appleMobile
    ? "Safari에서 이 사이트를 열고 공유 버튼 → 홈 화면에 추가 → 추가를 선택하세요."
    : "Chrome 또는 Edge에서 이 사이트를 열고 주소창의 설치 아이콘이나 브라우저 메뉴의 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요. 이미 설치했다면 기기의 앱 목록에서 사주운세를 열 수 있어요.";
  guide.showModal();
}

installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    showGuide();
    return;
  }
  const prompt = installPrompt;
  installPrompt = undefined;
  installButton.disabled = true;
  try {
    const choice = await prompt.prompt();
    if (choice.outcome === "accepted") installButton.hidden = true;
  } catch {
    showGuide();
  } finally {
    installButton.disabled = false;
  }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(error => {
    console.warn("사주운세 오프라인 준비 실패", error);
  });
}
