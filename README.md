# Readery

기술 글을 모아 한국어로 요약하고, 모르는 용어는 여백 각주로 풀어 주는 개인 읽기 공간. 읽은 글은 내 위키(Obsidian 볼트)와 그래프로 이어진다.

> 만드는 중. 지금은 관심 필터 파일럿만 있다.

## 관심 필터 파일럿

피드 글 100개(한국어 46 · 영어 54)를 [TypeSafe](https://typesafe.ai) Jev로 판정해 라벨과 비교했다. 관심사는 프론트엔드 · 백엔드 · 시스템 디자인 · 웹 · 오픈소스.

| | 한국어 | 영어 |
|---|---|---|
| 정확도 (통과·걸러짐으로 판정한 글 기준) | 91% | 100% |
| 놓친 관심 글 | 0 / 17 | 0 / 8 |

라벨은 사용자가 맡겨 Claude가 붙인 대리 라벨이다. 전체 수치는 [`data/pilot/pilot-report.txt`](data/pilot/pilot-report.txt).

```bash
pnpm install
echo "TYPESAFE_API_KEY=..." > .env
pnpm pilot:eval   # 캐시된 판정으로 다시 채점한다. 관심사를 바꾸면 API를 다시 부른다
```

## 내 글

글은 헤드리스 CMS처럼 Cloudflare D1에 둔다. 초안도 공개 글도 D1에 있고, 저장소는 공개라 글은 git을 거치지 않는다. 빌드는 `published` 행만 읽어 `/posts/<slug>`로 만들고, 자격 증명이 없으면 글 없이 빌드된다. 전개 방식은 [`docs/writing/`](docs/writing/).

배포는 Cloudflare Workers Builds가 한다. `main`에 push하면 잠금 파일(`pnpm-lock.yaml`)을 보고 pnpm으로 설치한 뒤, 대시보드에 적힌 `npm run build`와 `npx wrangler deploy`로 readery.dev에 나간다. 글을 공개·비공개하거나 공개된 글을 고치면 배포 훅을 불러 다시 빌드한다.

```bash
# .env 와 Workers Builds 빌드 변수: READERY_CF_ACCOUNT_ID, READERY_D1_TOKEN(D1), READERY_D1_ID
#   (CLOUDFLARE_API_TOKEN 이라는 이름은 쓰지 않는다 — wrangler 가 배포 인증으로 읽는 이름이다)
# .env 에만: READERY_DEPLOY_HOOK (Workers Builds 배포 훅 주소)
pnpm post init               # 데이터베이스와 posts·post_revisions 표를 만든다 (READERY_D1_ID 를 출력)
pnpm post push drafts/x.md   # 초안 올리기. front matter: title, description(부제), slug(기본 파일 이름),
                                   # period(작업 시기 2026-07 또는 2026-07~2026-09, 게시일과 별도로 표시)
pnpm post pull x             # 내려받기 → drafts/x.md (drafts/ 는 git 이 무시한다), --rev N 이면 그 이력
pnpm post history x          # 올릴 때마다 남는 수정 이력
pnpm post list
pnpm post publish x          # 다음 빌드부터 공개. unpublish 로 되돌린다
pnpm dev:drafts                 # drafts/*.md 도 /posts/<slug> 로 띄워 미리 본다 (로컬에서만)
```
