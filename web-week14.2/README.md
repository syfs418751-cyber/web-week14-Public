# 개인 방명록 웹사이트 — Web Week 14

## 공개 주소

- GitHub 저장소: `https://github.com/syfs418751-cyber/web-week14-Public`
- GitHub Pages: `https://syfs418751-cyber.github.io/web-week14-Public/`

> `YOUR_GITHUB_ID`를 본인의 GitHub 아이디로 변경한 뒤, 제출 화면에 두 줄로 붙여 넣으세요.

## 실행 방법

1. 이 저장소를 다운로드하거나 클론합니다.
2. `config.example.json`을 복사하여 같은 폴더에 `config.json`을 만듭니다.
3. `config.json`에 아래 값을 입력합니다.
   - `API_BASE_URL`: 강의에서 제공한 Supabase 서버 주소
   - `API_PUBLIC_KEY`: 강의에서 제공한 공개 키
   - `BOOK_ID`: 본인이 선택한 방명록 태그. 예: `zhoujie`, `주걸`, `독서회A조`
4. VS Code에서 `Live Server` 확장 프로그램으로 `index.html`을 열거나, 터미널에서 아래 명령을 실행합니다.

```bash
python -m http.server 8000
```

5. 브라우저에서 `http://localhost:8000`으로 접속합니다.

> `config.json`, `.env`, 실제 키는 GitHub에 업로드하지 마세요. `.gitignore`에 `config.json`이 포함되어 있습니다.

## 주요 기능

### 공통 기능

- 홈(`index.html`), 자기소개(`about.html`), 방명록(`guestbook.html`)의 3개 페이지
- 창 너비 375px 이하에서 햄버거 메뉴로 전환되는 반응형 내비게이션
- 한국어/영어 인사말 전환
- 인사말 직접 변경
- 다크 모드/라이트 모드 전환 및 `localStorage` 저장
- 클릭 카운터 및 `localStorage` 저장
- 모바일과 데스크톱 모두에서 사용할 수 있는 반응형 레이아웃

### 방명록 기능

- 새 글 작성(`POST /rest/v1/guestbook`)
- 전체 목록 불러오기(`GET /rest/v1/guestbook?book_id=...`)
- 글 번호(id)로 단건 조회
- 글 수정(`PATCH /rest/v1/guestbook?id=...`)
- 글 삭제(`DELETE /rest/v1/guestbook?id=...`)
- 삭제 후 같은 번호로 조회하면 빈 배열 `[]`이 표시됨
- 새로고침 후에도 Supabase에 저장된 글은 유지됨
- 사용자 입력을 HTML로 삽입하기 전 이스케이프 처리

## 코드 설명

- `index.html`: 홈 페이지. 인사말, 다크 모드, 클릭 카운터, 페이지 이동 카드를 포함합니다.
- `about.html`: 자기소개 페이지. 이름과 소개 내용을 본인의 내용으로 수정할 수 있습니다.
- `guestbook.html`: 방명록 페이지. 작성 폼, 목록, 번호 조회, 수정/삭제 패널을 포함합니다.
- `css/style.css`: 라이트/다크 테마, 반응형 내비게이션, 카드, 폼, 목록 스타일을 관리합니다.
- `js/main.js`: 모든 페이지에서 공통으로 사용하는 메뉴, 언어 전환, 테마, 클릭 카운터를 처리합니다.
- `js/load-config.js`: 로컬 `config.json`에서 Supabase 주소, 공개 키, `BOOK_ID`를 읽어옵니다.
- `js/guestbook.js`: Supabase REST API를 사용한 방명록 CRUD를 처리합니다.
- `config.example.json`: GitHub에 올릴 수 있는 설정 예시 파일입니다. 실제 `config.json`은 업로드하지 않습니다.

## 해결한 문제

1. **GitHub Pages에는 `config.json`을 올리지 못하는 문제**
   - `config.example.json`을 제공하고, 실제 설정은 로컬에만 두도록 했습니다.
   - 설정 파일이 없으면 방명록 페이지가 원인을 안내하고 저장 버튼을 비활성화합니다.

2. **작은 화면에서 메뉴가 넘치는 문제**
   - 768px 이하에서 내비게이션 링크를 햄버거 메뉴로 접히도록 구현했습니다.
   - 375px 화면에서도 버튼과 입력창이 화면 폭에 맞게 늘어나도록 했습니다.

3. **다크 모드와 클릭 수가 새로고침 후 사라지는 문제**
   - `localStorage`에 테마, 언어, 클릭 수를 저장하도록 했습니다.

4. **삭제 후 목록 상태를 확인하기 어려운 문제**
   - 삭제 확인 창을 거친 뒤 자동으로 같은 글 번호를 조회하도록 했습니다.
   - 글이 없으면 화면에 `[]`을 표시합니다.

5. **사용자 입력으로 인한 HTML 삽입 위험**
   - 방명록 이름과 메시지를 렌더링하기 전에 `escapeHtml()`로 특수문자를 이스케이프합니다.

## 스크린샷

아래 세 장은 과제 제출 전에 직접 촬영하여 `screenshots/` 폴더에 저장하세요.

1. `screenshots/01-dark-counter.png`
   - 다크 모드 화면과 클릭 카운터가 보이는 스크린샷

2. `screenshots/02-new-message-id.png`
   - 새로 작성한 방명록 글과 그 글 번호(id)가 보이는 스크린샷

3. `screenshots/03-updated-or-deleted.png`
   - 같은 글을 수정한 뒤 목록에 반영된 화면, 또는 삭제 후 원래 번호로 조회한 결과 `[]`이 보이는 화면

## 데모 영상 촬영 순서

`demo-checklist.md` 파일에 2~3분 데모 영상 촬영 순서를 정리해 두었습니다.

## 제출 전 확인

- [ ] GitHub 저장소에 `config.json`, `.env`, 실제 키가 올라가지 않았는지 확인
- [ ] GitHub Pages 주소가 정상적으로 열리는지 확인
- [ ] 375px 폭에서 메뉴가 접히는지 확인
- [ ] 언어 전환, 인사말 변경, 다크 모드, 클릭 카운터를 시연
- [ ] localhost에서 방명록 작성 → 목록/새로고침 → 수정 → 삭제 → 번호 조회 `[]`을 시연
- [ ] 스크린샷 3장을 `screenshots/`에 추가
- [ ] 2~3분 영상을 ZIP으로 압축하여 과제에 첨부
