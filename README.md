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
npm install
echo "TYPESAFE_API_KEY=..." > .env
npm run pilot:eval   # 캐시된 판정으로 다시 채점한다. 관심사를 바꾸면 API를 다시 부른다
```

## 내 글

저장소는 공개라서 초안은 Cloudflare D1에 둔다. 빌드는 `published` 행만 읽어 `/posts/<slug>`로 만들고, 자격 증명이 없으면 글 없이 빌드된다. 전개 방식은 [`docs/writing/`](docs/writing/).

```bash
# .env: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN (D1 Write), READERY_D1_ID
npm run post -- init               # 데이터베이스와 posts 표를 만든다 (READERY_D1_ID 를 출력)
npm run post -- push drafts/x.md   # 초안 올리기. front matter: title, description(부제), slug(기본 파일 이름),
                                   # period(작업 시기 2026-07 또는 2026-07~2026-09, 게시일과 별도로 표시)
npm run post -- pull x             # 내려받기 → drafts/x.md (drafts/ 는 git 이 무시한다)
npm run post -- list
npm run post -- publish x          # 다음 빌드부터 공개. unpublish 로 되돌린다
npm run dev:drafts                 # drafts/*.md 도 /posts/<slug> 로 띄워 미리 본다 (로컬에서만)
```
