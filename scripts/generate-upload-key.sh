#!/usr/bin/env bash
set -euo pipefail
umask 077
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
KEY_DIR="$PROJECT_DIR/android/app"
KEY="$KEY_DIR/nityasadhna-upload-key.jks"
CREDS="$KEY_DIR/credentials.txt"
ALIAS=nityasadhna-upload
TS=$(date +%Y%m%d-%H%M%S)
if [[ ! -d "$KEY_DIR" ]]; then
  echo "Run npx expo prebuild --platform android first." >&2
  exit 1
fi
if [[ -e "$KEY" || -e "$CREDS" ]]; then
  if [[ "${1:-}" != "--rotate" ]]; then
    echo "Existing key or credentials found. Reuse them. Use --rotate only for intentional replacement." >&2
    exit 1
  fi
fi
TMP=$(mktemp -d "$KEY_DIR/.upload.XXXXXXXX")
trap 'rm -f "$TMP/upload.jks" "$TMP/credentials.txt"; rmdir "$TMP"' EXIT
export PASS="$(openssl rand -hex 12)"
[[ ${#PASS} == 24 ]]
keytool -genkeypair -v -storetype PKCS12 \
  -keystore "$TMP/upload.jks" -alias "$ALIAS" \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass:env PASS -keypass:env PASS \
  -dname "CN=shubhamlilawala, EMAILADDRESS=shubhamlilawala691@gmail.com, OU=multicodegenius, O=multicodegenius, L=Surat, ST=Gujarat, C=IN"
cat > "$TMP/credentials.txt" <<EOF
NITYASADHNA_UPLOAD_STORE_FILE=$KEY
NITYASADHNA_UPLOAD_STORE_PASSWORD=$PASS
NITYASADHNA_UPLOAD_KEY_ALIAS=$ALIAS
NITYASADHNA_UPLOAD_KEY_PASSWORD=$PASS
EOF
unset PASS
chmod 600 "$TMP/upload.jks" "$TMP/credentials.txt"
if [[ "${1:-}" == "--rotate" ]]; then
  for file in "$KEY" "$CREDS"; do
    backup="$PROJECT_DIR/${file##*/}.bak.$TS"
    if [[ -f "$file" ]]; then
      [[ ! -e "$backup" ]]
      mv "$file" "$backup"
      chmod 600 "$backup"
      echo "Backup: $backup"
    fi
  done
fi
mv -n "$TMP/upload.jks" "$KEY"
mv -n "$TMP/credentials.txt" "$CREDS"
echo "Created $KEY and $CREDS. Back up both securely outside the project."
