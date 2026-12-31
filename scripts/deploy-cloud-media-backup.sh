#!/usr/bin/env bash
set -euo pipefail

source_dir=$(realpath "${1:?Usage: deploy-cloud-media-backup.sh <verified staging directory>}")
service_dir=/srv/tg-site-media-backup
container=tg-site-media-backup
image=nginx:1.27-alpine
lock=/home/user1/.locks/cloudru-build-deploy.lock

if [[ $(hostname -s) != wedding-vps || $source_dir != /home/user1/.tg-site-media.* ]]; then
  echo 'Run on the Cloud.ru VPS with its dedicated media staging directory.' >&2
  exit 1
fi

exec 8>>"$lock"
flock -w 120 8
cd "$source_dir"
expected_files=$(wc -l < SHA256SUMS)
test "$expected_files" -gt 0
test "$(find . -maxdepth 1 -type f -name '*.mp4' | wc -l)" -eq "$expected_files"
grep -Eqv '^[a-f0-9]{64}  [a-zA-Z0-9_.-]+\.mp4$' SHA256SUMS && exit 1
sha256sum --strict -c SHA256SUMS
install -d -m 755 "$service_dir/files"
while read -r _ filename; do
  if [[ -e "$service_dir/files/$filename" ]]; then
    cmp "$filename" "$service_dir/files/$filename"
  else
    install -m 644 "$filename" "$service_dir/files/$filename.staging"
    mv "$service_dir/files/$filename.staging" "$service_dir/files/$filename"
  fi
done < SHA256SUMS
install -m 644 SHA256SUMS "$service_dir/SHA256SUMS"

cat > "$service_dir/nginx.conf" <<'NGINX'
server {
  listen 8080;
  server_name _;

  location ~ ^/site-media/([a-zA-Z0-9_.-]+\.mp4)$ {
    alias /srv/media/$1;
    types { video/mp4 mp4; }
    add_header Cache-Control "public, max-age=3600";
    limit_except GET { deny all; }
  }

  location / { return 404; }
}
NGINX

docker run --rm -v "$service_dir/nginx.conf:/etc/nginx/conf.d/default.conf:ro" "$image" nginx -t
if docker container inspect "$container" >/dev/null 2>&1; then
  docker exec "$container" nginx -s reload
else
  docker run -d --name "$container" --restart unless-stopped \
    --network eventbudjet_default --read-only \
    --tmpfs /var/cache/nginx:rw,nosuid,nodev,size=16m \
    --tmpfs /var/run:rw,nosuid,nodev,size=1m \
    -v "$service_dir/nginx.conf:/etc/nginx/conf.d/default.conf:ro" \
    -v "$service_dir/files:/srv/media:ro" \
    "$image"
fi
