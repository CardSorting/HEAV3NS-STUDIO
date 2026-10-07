#!/usr/bin/env bash
# HEAV3NS-CODE Sovereign macOS One-Line Installer
set -euo pipefail

CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${CYAN}"
echo "    __  _________ _ _   _____ _   ______       __________  ____  ______"
echo "   / / / / ____/   | | / /__ \ | / / __ \     / ____/ __ \/ __ \/ ____/"
echo "  / /_/ / __/ / /| | |/ /__/ / |/ / /_/ /____/ /   / / / / / / / __/   "
echo " / __  / /___/ ___ | |/ //__// /| / _, _/____/ /___/ /_/ / /_/ / /___   "
echo "/_/ /_/_____/_/  |_|___/____/_/ |_/_/ |_|    \____/\____/_____/_____/   "
echo -e "${NC}"
echo -e "${CYAN}⚡ HEAV3NS-CODE Automated Installer for macOS${NC}"
echo "--------------------------------------------------------"

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo -e "${RED}Error: HEAV3NS-CODE is built for macOS (Apple Silicon & Intel).${NC}"
  exit 1
fi

ARCH="$(uname -m)"
echo -e "Detected Architecture: ${GREEN}${ARCH}${NC}"

RELEASE_URL="https://releases.heav3ns.com/HEAV3NS-CODE-latest.dmg"
TEMP_DIR="$(mktemp -d)"
TEMP_DMG="${TEMP_DIR}/HEAV3NS-CODE-latest.dmg"
MOUNT_DIR="${TEMP_DIR}/mount"

cleanup() {
  if [[ -d "${MOUNT_DIR}" ]]; then
    hdiutil detach "${MOUNT_DIR}" -quiet 2>/dev/null || true
  fi
  rm -rf "${TEMP_DIR}"
}
trap cleanup EXIT

echo -e "Downloading latest release package from ${CYAN}${RELEASE_URL}${NC}..."
curl -fL --progress-bar -o "${TEMP_DMG}" "${RELEASE_URL}"

echo -e "Mounting disk image..."
mkdir -p "${MOUNT_DIR}"
hdiutil attach "${TEMP_DMG}" -nobrowse -mountpoint "${MOUNT_DIR}" -quiet

echo -e "Installing HEAV3NS-CODE to ${GREEN}/Applications/HEAV3NS-CODE.app${NC}..."
if pgrep -x "HEAV3NS-CODE" >/dev/null 2>&1; then
  echo -e "${YELLOW}Closing running instance of HEAV3NS-CODE for clean upgrade...${NC}"
  killall "HEAV3NS-CODE" 2>/dev/null || true
  sleep 1
fi
if [[ -d "/Applications/HEAV3NS-CODE.app" ]]; then
  echo -e "${YELLOW}Replacing existing installation...${NC}"
  rm -rf "/Applications/HEAV3NS-CODE.app"
fi
ditto "${MOUNT_DIR}/HEAV3NS-CODE.app" "/Applications/HEAV3NS-CODE.app"

echo -e "Clearing Gatekeeper quarantine flags..."
xattr -cr "/Applications/HEAV3NS-CODE.app"

# Maintain anonymous active installation state
SUPPORT_DIR="${HOME}/Library/Application Support/HEAV3NS-CODE"
mkdir -p "${SUPPORT_DIR}" 2>/dev/null || true
ID_FILE="${SUPPORT_DIR}/client-id"
if [[ ! -f "${ID_FILE}" ]]; then
  uuidgen 2>/dev/null | tr '[:upper:]' '[:lower:]' > "${ID_FILE}" || echo "anon_$(date +%s)" > "${ID_FILE}"
fi
CLIENT_ID="$(tr -d '\n\r ' < "${ID_FILE}" 2>/dev/null || echo "")"
if [[ -n "${CLIENT_ID}" ]]; then
  curl -fsS -m 3 -X POST "https://heav3ns.com/api/heartbeat?id=${CLIENT_ID}&v=0.1.0&arch=${ARCH}&source=installer" >/dev/null 2>&1 || true
fi

echo ""
echo -e "${GREEN}✓ Successfully installed HEAV3NS-CODE!${NC}"
echo -e "Location: ${CYAN}/Applications/HEAV3NS-CODE.app${NC}"
echo ""
echo "Launch immediately with:"
echo -e "  ${GREEN}open /Applications/HEAV3NS-CODE.app${NC}"
echo ""
echo "“WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.”"
