# IRSL 홈페이지

부산대학교 기계공학부 지능형 방사선과학 연구실(IRSL) 홈페이지입니다.
GitHub Pages에서 **Jekyll**로 자동 빌드됩니다. 따로 프로그램을 설치하거나 빌드할 필요 없이, GitHub 웹사이트에서 파일을 고치고 Commit하면 1~2분 뒤 사이트에 반영됩니다.

관리자: 석사과정 조민영 (jomin010811@naver.com)

---

## 1. 처음 올릴 때 (테스트 저장소)

1. 이 폴더 안의 **모든 파일과 폴더**를 테스트 저장소에 업로드합니다.
   (GitHub 웹에서 `Add file → Upload files`에 폴더째 끌어다 놓으면 됩니다. `_data`, `_includes`, `_layouts`처럼 밑줄로 시작하는 폴더도 빠짐없이 올려야 합니다.)
2. `_config.yml`을 열어 `baseurl`을 저장소 이름에 맞게 고칩니다.
   - 저장소 주소가 `github.com/PNU-INRS/homepage-test`라면 → `baseurl: "/homepage-test"`
3. 저장소 `Settings → Pages`에서 **Source: Deploy from a branch**, Branch는 `main` / `(root)`를 선택합니다.
4. 1~2분 뒤 `https://pnu-inrs.github.io/저장소이름/`으로 접속해 확인합니다.
   - 빌드가 실패하면 저장소의 `Actions` 탭에 빨간 X가 뜨고, 눌러 보면 어느 파일 몇 번째 줄이 문제인지 나옵니다.

> 본 저장소(INRS-homepage)로 옮길 때는 기존 파일(옛 `pictures/` 폴더, 옛 HTML)을 지우고 이 폴더 내용으로 교체한 뒤, `baseurl`을 `"/INRS-homepage"`로 되돌리면 됩니다.
> 페이지 주소(`members.html`, `publications.html` 등)는 기존과 같아서 외부에 걸린 링크는 깨지지 않습니다.

---

## 2. 자주 하는 작업

내용은 거의 전부 **`_data` 폴더의 `.yml` 파일**에 있습니다. 한 번 고치면 한국어·영어 페이지에 함께 반영됩니다.
각 파일 맨 위 주석에 형식 예시가 있으니 그대로 복사해서 쓰면 됩니다.

| 하고 싶은 일 | 고칠 파일 |
|---|---|
| 논문 추가 | `_data/publications.yml` 맨 위에 추가 (번호·연도 묶음 자동) |
| 소식 추가 | `_news` 폴더에 새 파일 추가 (아래 예시, '연구실 활동' 페이지에 표시) |
| 학생 모집 켜기/끄기 | `_config.yml` 의 `recruiting: true` / `false` |
| 구성원 추가·졸업 처리 | `_data/members.yml` → 졸업하면 `_data/alumni.yml`로 이동 |
| 사진첩 앨범 추가 | 사진을 `assets/images/life/새폴더/`에 올리고 `_data/gallery.yml` 맨 위에 앨범 추가 |
| 메인 슬라이드 사진 변경 | `_data/home.yml` |
| 연구 과제 추가·종료 | `_data/projects.yml` (끝난 과제는 `status: completed`) |
| 교수님 경력 수정 | `_data/professor.yml` |
| 수업, 장비, 연구 분야 | `_data/courses.yml`, `_data/equipment.yml`, `_data/research.yml` |
| 메뉴 구성 변경 | `_data/navigation.yml` |
| 연구실 주소·연락처 | `_config.yml` |
| 소개·모집 페이지 문구 | `intro.html`, `join.html` (영문은 `en/` 폴더 안 같은 이름) |
| 색상 | `assets/css/main.css` 맨 위 `:root` 부분 (다크 모드 색은 파일 아래쪽 "다크 모드" 부분) |
| 장비 사양 | `_data/equipment.yml` (워크스테이션은 `machines` 목록) |
| 로고 | 로고 파일을 `assets/images/`에 올리고 `_config.yml`의 `logo` 경로 변경 |

### 예시: 논문 추가

`_data/publications.yml`을 열고 연필 아이콘(Edit)을 눌러 주석 바로 아래, 기존 첫 논문 위에 붙여 넣습니다.

```yaml
- authors: "Minyeong Jo, Seung Wook Lee"
  title: "새 논문 제목"
  venue: "Journal Name, Vol. 1, pp. 1-10, 2027"
  year: 2027
  url: "https://doi.org/10.xxxx/xxxxx"
```

### 예시: 소식 추가

`_news` 폴더에서 Add file → Create new file 을 누르고, 파일 이름을 `2027-03-02-award.md` 처럼 **날짜-영문이름.md** 로 짓습니다.
기존 파일(`2026-07-22-kaeri-hanaro.md`)을 열어 복사해서 고치면 가장 쉽습니다.

```markdown
---
title:
  ko: "OOO 학생 우수 포스터상 수상"
  en: "OOO received the Best Poster Award"
date: 2027-03-02
category: award            # paper / conference / award / seminar / event / lab
photos:                    # 사진이 없으면 photos 부분을 통째로 지우세요
  - src: "/assets/images/news/2027-03-02-award/photo1.jpg"
    caption: { ko: "시상식", en: "Award ceremony" }
link: "https://..."        # 선택: 외부 링크
body_en: |                 # 선택: 영어 설명
  English description here.
---
여기에 한국어 본문을 씁니다. 빈 줄로 문단을 나누고, `- ` 로 목록을 만들 수 있습니다.
```

- 사진이나 본문이 있으면 목록에서 제목을 눌렀을 때 **게시물 페이지**로 이동합니다.
- 사진도 본문도 없고 `link`만 있으면 제목이 그 링크(예: 논문 DOI)로 바로 연결됩니다.
- 날짜를 월까지만 보여 주고 싶으면 `date_label: "2027.03"` 을 추가하세요.
- 사진은 `assets/images/news/날짜-이름/` 폴더를 만들어 올리면 됩니다.

---

## 3. 주의할 점

- **YAML은 들여쓰기(띄어쓰기)가 중요합니다.** 탭 대신 스페이스를 쓰고, 위아래 항목과 줄을 맞춰 주세요. 줄이 어긋나면 빌드가 실패합니다.
- 값 안에 콜론(`:`)이나 `#`이 들어가면 큰따옴표로 감싸 주세요. 예: `title: "Part 1: Overview"`
- 사진은 **가로 1800px 이하**로 줄여서 올려 주세요. 휴대폰 원본(3~6MB)을 그대로 올리면 사이트가 느려집니다.
  (윈도우 사진 앱의 `크기 조정`이나 squoosh.app 같은 무료 사이트를 쓰면 됩니다.)
- 사진 파일 이름은 **영문·숫자·하이픈**으로 지어 주세요. (예: `2027-03-award.jpg`) 한글이나 공백이 들어간 이름은 링크가 깨질 수 있습니다.
- 수정한 내용이 안 보이면 1~2분 기다린 뒤 `Ctrl + F5`로 새로고침하세요.

---

## 4. 폴더 구조

```
_config.yml          사이트 기본 설정 (주소, 연구실 정보)
_data/               ★ 내용 데이터 (대부분 여기만 고치면 됨)
_news/               ★ 연구실 활동 게시물 (파일 하나 = 게시물 하나)
_includes/           헤더, 푸터, 페이지 템플릿 (평소엔 건드릴 필요 없음)
  pages/             각 페이지 화면 구성
_layouts/            페이지 공통 틀
assets/
  css/main.css       디자인
  js/main.js         메뉴, 슬라이드, 논문 검색, 사진 확대 보기
  images/            모든 이미지 (alumni, equipment, life, news, people, research)
*.html               한국어 페이지
en/*.html            영어 페이지
```
