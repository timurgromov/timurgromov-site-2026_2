#!/usr/bin/env bash
set -euo pipefail

source_dir=/srv/tg26-video/public
service_dir=/srv/tg26-wedding-media-https
container=tg26-wedding-media-https
image=caddy:2-alpine

if [[ $(hostname -s) != outstanding-blue ]]; then
  echo 'Run on the original wedding media host (outstanding-blue).' >&2
  exit 1
fi

videos=(
  live-music-showreel.mp4 timur-on-stage.mp4 manner-of-communication.mp4
  improvisation.mp4 guest-interaction.mp4
  KomoRF26.mp4 NemchinovkaRF28.mp4 ToscanaRF26.mp4 morozovkaRF24.mp4
  demo_{komoRF28,morozRF28_576,nemchRF28_576,toscanaRF28}.mp4
  materials_popup_{1,2,3,4,5,6}_20260617.mp4
  materials_webinar_online_razbor_20260707_browser.mp4
  review_{anton_kristina,katya_zhenya,russian_cuban,temur_margo}_RF.mp4
  tg26_advice_{wedding_laughter,awkward_toasts,wedding_chaos}_20260602.mp4
)

for video in "${videos[@]}"; do
  test -s "$source_dir/$video"
done

install -d -m 755 "$service_dir/public"
for video in "${videos[@]}"; do
  if [[ ! -e "$service_dir/public/$video" ]]; then
    ln -- "$source_dir/$video" "$service_dir/public/$video"
  fi
done

cat > "$service_dir/Caddyfile" <<'CADDY'
media.89-22-227-133.sslip.io:8443 {
  tls {
    issuer acme {
      disable_tlsalpn_challenge
    }
    issuer acme {
      dir https://acme.zerossl.com/v2/DV90
      disable_tlsalpn_challenge
    }
  }

  root * /srv/media
  header Cache-Control "public, max-age=3600"
  file_server
}
CADDY

docker run --rm -v "$service_dir/Caddyfile:/etc/caddy/Caddyfile:ro" "$image" \
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile

if docker container inspect "$container" >/dev/null 2>&1; then
  docker exec "$container" caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
else
  docker run -d --name "$container" --restart unless-stopped \
    -p 80:80 -p 8443:8443 \
    -v "$service_dir/Caddyfile:/etc/caddy/Caddyfile:ro" \
    -v "$service_dir/public:/srv/media:ro" \
    -v "$container-data:/data" \
    "$image"
fi
