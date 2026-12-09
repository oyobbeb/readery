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

## 위키

내 지식 저장소다. 개념마다 한 문서이고, 다 쓴 글이 아니라 계속 고쳐 쓴다. 문서끼리는 `[[제목]]` 또는 `[[제목|보이는 글]]`로 잇는다. 출처는 GFM 각주(`…정의한다[^rfc9110].`, 끝에 `[^rfc9110]: 기관, [제목](URL), 날짜.`)로 달고, 각주는 문서 끝 「참고 자료」가 된다. 제목이나 별칭(aliases)으로 찾고, 없는 문서로 가는 링크는 회색으로 남는다. 빌드할 때 모든 문서를 한 번에 읽어 링크를 풀고, 문서마다 「이 문서를 가리키는 문서」를 만든다. 링크에 마우스를 2초 올리면 대상 문서의 요약이 뜬다. 올릴 때마다 판이 쌓이고, 공개 문서는 `/wiki/<slug>/history/`에서 판마다 메모와 더하고 뺀 줄을 보여 준다. 공개하기 전 초안 판은 보이지 않는다.

문서는 헤드리스 CMS처럼 Cloudflare D1에 둔다. 초안도 공개 문서도 D1에 있고, 저장소는 공개라 문서는 git을 거치지 않는다. 빌드는 `published` 행만 읽어 `/wiki/<slug>`로 만들고, 자격 증명이 없으면 빈 위키로 빌드된다.

배포는 Cloudflare Workers Builds가 한다. `main`에 push하면 잠금 파일(`pnpm-lock.yaml`)을 보고 pnpm으로 설치한 뒤, 대시보드에 적힌 `npm run build`와 `npx wrangler deploy`로 readery.dev에 나간다. 문서를 공개·비공개하거나 공개된 문서를 고치면 배포 훅을 불러 다시 빌드한다.

```bash
# .env 와 Workers Builds 빌드 변수: READERY_CF_ACCOUNT_ID, READERY_D1_TOKEN(D1), READERY_D1_ID
#   (CLOUDFLARE_API_TOKEN 이라는 이름은 쓰지 않는다 — wrangler 가 배포 인증으로 읽는 이름이다)
# .env 에만: READERY_DEPLOY_HOOK (Workers Builds 배포 훅 주소)
pnpm wiki init                     # 데이터베이스와 표(위키·모은 글·취향·판정)를 만든다 (READERY_D1_ID 를 출력)
pnpm wiki push drafts/wiki/x.md -m "무엇을 고쳤나"
                                   # 올리기. slug = 파일 이름. front matter: title, aliases, keywords,
                                   # summary(미리보기 카드 글), created, updated, drafted_by. -m 메모는 바뀐 내역에 보인다
pnpm wiki pull x                   # 내려받기 → drafts/wiki/x.md (drafts/ 는 git 이 무시한다), --rev N 이면 그 이력
pnpm wiki pull x drafts/wiki/me    # 내 문체판 시작: AI 판을 drafts/wiki/me/x.md 로 받아 내 말로 고친다
pnpm wiki push drafts/wiki/me/x.md -m "내 문체로"
                                   # me/ 안의 파일은 내 문체판으로 따로 쌓인다(AI 판은 그대로). 사이트는 내 문체판을 보여 주고
                                   # /wiki/x/ai/ 에 AI 초안을 두어 둘을 오간다. 바뀐 내역에는 AI 초안에서 고친 곳이 남는다
pnpm wiki history x                # 올릴 때마다 남는 수정 이력
pnpm wiki list
pnpm wiki publish x y z            # 다음 빌드부터 공개(여러 편이어도 빌드는 한 번). unpublish 로 되돌린다
pnpm dev:drafts                    # drafts/wiki/*.md 도 /wiki/<slug> 로 띄워 미리 본다 (로컬에서만)
```

## 모은 글과 취향

모은 글(`items`), 내 취향(`profile_revisions`), 글마다의 판정(`judgments`)도 같은 D1에 둔다. 읽고 쓰는 곳은 `scripts/lib/store.ts` 하나다. 취향은 고칠 때마다 한 줄씩 쌓여 이력이 된다.

```bash
pnpm collect              # 소스에서 새 글을 모은다
pnpm judge                # 아직 판정 없는 글을 Jev로 판정한다
pnpm run profile          # 지금 취향
pnpm run profile pull     # drafts/profile.json 으로 내려받아 고친 뒤
pnpm run profile push     # 올리면 바뀐 것만 이력에 남고, 사이트를 다시 빌드한다
pnpm run profile history  # 취향 업데이트 이력
```

GitHub Actions(`.github/workflows/collect.yml`)가 매시 17분에 `collect` → `judge` 를 돌리고, 새 판정이 있으면 배포 훅으로 사이트를 다시 빌드한다. 저장소 Actions secrets 에 `READERY_CF_ACCOUNT_ID`, `READERY_D1_TOKEN`, `READERY_D1_ID`, `READERY_DEPLOY_HOOK`, `TYPESAFE_API_KEY` 가 있어야 한다. 공개 저장소는 60일 동안 활동이 없으면 GitHub 가 예약 실행을 멈춘다.
