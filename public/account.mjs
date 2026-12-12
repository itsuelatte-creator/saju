const signInButton = document.getElementById("sign-in");
const signOutButton = document.getElementById("sign-out");
const accountName = document.getElementById("account-name");
const status = document.getElementById("account-status");

const messages = {
  "auth/popup-closed-by-user": "로그인 창을 닫았어요. 다시 시도할 수 있어요.",
  "auth/popup-blocked": "브라우저에서 팝업을 허용한 뒤 다시 시도해 주세요.",
  "auth/unauthorized-domain": "이 사이트 주소를 Firebase의 승인된 도메인에 추가해 주세요.",
  "auth/operation-not-allowed": "Firebase에서 Google 로그인 방식을 활성화해 주세요.",
  "auth/network-request-failed": "연결 상태를 확인한 뒤 다시 시도해 주세요."
};

async function connectAccount() {
  const response = await fetch("./firebase-config.json");
  if (!response.ok) throw new Error("Firebase configuration unavailable");
  const config = await response.json();
  if (!config.apiKey || !config.authDomain || !config.projectId || !config.appId) {
    status.textContent = "Firebase 연결 후 Google 로그인을 사용할 수 있어요.";
    return;
  }

  const [{ initializeApp }, authSdk] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js")
  ]);
  const { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } = authSdk;
  const auth = getAuth(initializeApp(config));
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });

  onAuthStateChanged(auth, user => {
    accountName.textContent = user?.displayName || user?.email || "Google 계정";
    accountName.hidden = !user;
    signInButton.hidden = Boolean(user);
    signOutButton.hidden = !user;
    signInButton.disabled = false;
    status.textContent = "";
  });

  signInButton.addEventListener("click", async () => {
    signInButton.disabled = true;
    status.textContent = "";
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      status.textContent = messages[error.code] ?? "Google 로그인에 실패했어요. 다시 시도해 주세요.";
    } finally {
      signInButton.disabled = false;
    }
  });

  signOutButton.addEventListener("click", async () => {
    signOutButton.disabled = true;
    status.textContent = "";
    try {
      await signOut(auth);
    } catch {
      status.textContent = "로그아웃에 실패했어요. 다시 시도해 주세요.";
    } finally {
      signOutButton.disabled = false;
    }
  });
}

connectAccount().catch(() => {
  status.textContent = "Google 로그인 설정을 불러오지 못했어요.";
});
