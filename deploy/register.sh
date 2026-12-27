#!/usr/bin/env bash
# =============================================================================
# Déclare le portfolio auprès du reverse proxy partagé (idempotent).
#   sudo PLATFORM_CONF_DIR=… PLATFORM_DIR=… deploy/register.sh
#
# Aucune sauvegarde à enregistrer : le site est entièrement reconstruit depuis Git.
# =============================================================================
set -Eeuo pipefail

DEPLOY_DIR="$(cd "$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")" && pwd)"
readonly DEPLOY_DIR
readonly ENV_FILE="${DEPLOY_DIR}/.env"
# Emplacements propres au serveur, à fournir en variables d'environnement.
readonly PLATFORM_CONF_DIR="${PLATFORM_CONF_DIR:-/etc/plateforme}"
readonly PLATFORM_DIR="${PLATFORM_DIR:-/srv/plateforme}"
readonly SITES_DIR="${PLATFORM_CONF_DIR}/caddy-sites"
readonly EDGE_COMPOSE="${PLATFORM_DIR}/edge/compose.yml"

log() { printf '==> %s\n' "$*"; }
fail() { printf 'Erreur : %s\n' "$*" >&2; exit 1; }
read_env() { sed -n "s/^$1=//p" "${ENV_FILE}" | tail -1; }

# 1. Vérifications
[[ ${EUID} -eq 0 ]] || fail "lancer avec sudo."
[[ -d "${SITES_DIR}" ]] || fail "${SITES_DIR} introuvable (définir PLATFORM_CONF_DIR ?)."
[[ -r "${EDGE_COMPOSE}" ]] || fail "${EDGE_COMPOSE} introuvable (définir PLATFORM_DIR ?)."
[[ -r "${ENV_FILE}" ]] || fail "${ENV_FILE} introuvable (copier deploy/.env.example)."
SITE_DOMAIN="$(read_env SITE_DOMAIN)"
SITE_WWW="$(read_env SITE_WWW)"
[[ "${SITE_DOMAIN}" =~ ^[a-z0-9.-]+\.[a-z]{2,}$ ]] || fail "SITE_DOMAIN invalide dans ${ENV_FILE}."

# 2. Site
log "Site ${SITE_DOMAIN}"
{
  cat <<SITE
# Généré par ${DEPLOY_DIR}/register.sh — ne pas modifier à la main.
${SITE_DOMAIN} {
	import site_defaults
	reverse_proxy portfolio-web:8080
}
SITE
  if [[ "${SITE_WWW}" == 1 ]]; then
    cat <<SITE

www.${SITE_DOMAIN} {
	import site_defaults
	redir https://${SITE_DOMAIN}{uri} permanent
}
SITE
  fi
} > "${SITES_DIR}/portfolio.caddy"
chmod 644 "${SITES_DIR}/portfolio.caddy"

# 3. Prise en compte par le reverse proxy
running="$(docker compose -f "${EDGE_COMPOSE}" ps --status running --services 2>/dev/null || true)"
if grep -qx caddy <<< "${running}"; then
  log "Rechargement du reverse proxy"
  docker compose -f "${EDGE_COMPOSE}" exec -T caddy caddy reload --config /etc/caddy/Caddyfile
else
  log "Reverse proxy arrêté : le site sera pris en compte à son démarrage."
fi
log "Portfolio enregistré."
