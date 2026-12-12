# 사주운세

`public/`을 Firebase Hosting으로 배포하는 독립 웹사이트입니다. 양력·음력 사주 계산, 궁합, PDF 공유는 로그인 없이 사용할 수 있습니다. Google 로그인은 Firebase Authentication으로 처리하며 사주 입력값과 풀이 결과는 브라우저에서 처리합니다.

## Firebase 연결

1. Firebase Console에서 이 사이트에 사용할 프로젝트를 만들고 웹 앱을 추가합니다.
2. 프로젝트 설정의 웹 앱 SDK 구성에서 `firebaseConfig` 객체를 확인합니다. `public/firebase-config.json`에 키와 값을 JSON 형식으로 넣습니다. 웹 앱 구성은 브라우저에서 읽는 값입니다. 서비스 계정 키는 GitHub Actions Secret에만 등록합니다.
3. Authentication의 로그인 제공업체에서 Google을 활성화하고 지원 이메일을 선택합니다.
4. Authentication 설정의 승인된 도메인에 실제 Hosting 주소가 있는지 확인합니다. 로컬에서 Google 로그인을 시험한다면 `localhost`도 추가합니다.
5. Firebase CLI로 로그인한 환경에서 첫 배포를 확인할 수 있습니다.

```powershell
firebase deploy --only hosting --project <Firebase-프로젝트-ID>
```

## GitHub 자동 배포

1. GitHub 저장소를 만들고 이 폴더의 내용을 `main` 브랜치에 올립니다.
2. 저장소의 **Settings → Secrets and variables → Actions**에서 변수 `FIREBASE_PROJECT_ID`에 Firebase 프로젝트 ID를 등록합니다. Secret `FIREBASE_SERVICE_ACCOUNT`에는 해당 프로젝트의 Hosting 배포 권한이 있는 서비스 계정의 JSON을 등록합니다.
3. Actions에서 **Deploy to Firebase Hosting**을 한 번 실행해 확인합니다. 이후 `main` 브랜치에 푸시할 때 실행됩니다. 이 워크플로는 Firebase 프로젝트 변수가 등록되기 전에는 배포를 건너뜁니다.

- [Firebase Google 로그인 설정](https://firebase.google.com/docs/auth/web/google-signin)
- [Firebase Hosting 시작하기](https://firebase.google.com/docs/hosting/quickstart)
- [GitHub와 Firebase Hosting 연동](https://firebase.google.com/docs/hosting/github-integration)
