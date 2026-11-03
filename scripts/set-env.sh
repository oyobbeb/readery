#!/usr/bin/env bash
# Put one secret into .env without it showing on screen, in shell history or in the process list.
#   bash scripts/set-env.sh READERY_D1_TOKEN       (checked with Cloudflare before it is written)
#   bash scripts/set-env.sh READERY_DEPLOY_HOOK
# Replaces only that key, keeps every other line, leaves a .bak copy, and makes both files owner-only.
set -euo pipefail
KEY="${1:?usage: bash scripts/set-env.sh KEY [path/to/.env]}"
ENV_FILE="${2:-$(cd "$(dirname "$0")/.." && pwd)/.env}"
[[ "$KEY" =~ ^[A-Z][A-Z0-9_]*$ ]] || { echo "키 이름은 대문자·숫자·밑줄만 써요: $KEY" >&2; exit 1; }

read -rsp "$KEY (입력이 보이지 않아요): " VALUE
echo
[[ -n "$VALUE" ]] || { echo "값이 비어 있어요. 아무것도 쓰지 않았어요." >&2; exit 1; }

if [[ "$KEY" == READERY_D1_TOKEN ]]; then
  ACCOUNT_ID=$(sed -n 's/^READERY_CF_ACCOUNT_ID=//p' "$ENV_FILE" 2>/dev/null | tail -1)
  verify() { curl -s -o /dev/null -w '%{http_code}' -H @- "$1" <<<"Authorization: Bearer $VALUE"; }
  status=$(verify "https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID:-none}/tokens/verify")
  [[ "$status" == 200 ]] || status=$(verify "https://api.cloudflare.com/client/v4/user/tokens/verify")
  [[ "$status" == 200 ]] || { echo "토큰 확인 실패(HTTP $status). 아무것도 쓰지 않았어요." >&2; exit 1; }
fi

umask 077
touch "$ENV_FILE"
cp "$ENV_FILE" "$ENV_FILE.bak-$(date +%Y%m%d%H%M%S)"
tmp=$(mktemp)
grep -v -E "^${KEY}=" "$ENV_FILE" > "$tmp" || true
{ cat "$tmp"; printf '%s=%s\n' "$KEY" "$VALUE"; } > "$ENV_FILE"
rm -f "$tmp"
chmod 600 "$ENV_FILE"
unset VALUE
echo "$KEY 를 $ENV_FILE 에 넣었어요. 이전 파일은 .bak 으로 남겼어요."
