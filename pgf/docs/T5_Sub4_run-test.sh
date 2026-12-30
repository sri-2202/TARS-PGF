#!/bin/bash
set -euo pipefail
mode=${1:?participant or admin}
[[ "$mode" == participant || "$mode" == admin ]]
runner_dir="$(cd "$(dirname "$0")" && pwd)"
export PGF_ROOT="${PGF_ROOT:-$runner_dir/..}"
export PGF_TEST_MODE="$mode"
export PGF_TEST_OUT="${PGF_TEST_OUT:-$runner_dir/$mode-results}"
mkdir -p "$PGF_TEST_OUT"
rm -f "$PGF_TEST_OUT/http-port"
python -u "$runner_dir/T5_Sub4_serve_http.py" > "$PGF_TEST_OUT/http-requests.log" 2>&1 & server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
for i in {1..40}; do test -f "$PGF_TEST_OUT/http-port" && break; sleep 0.1; done
echo "Testing $mode over HTTP port $(cat "$PGF_TEST_OUT/http-port")"
TZ=Asia/Kolkata QT_QPA_PLATFORM=offscreen QT_QPA_PLATFORM_PLUGIN_PATH=/usr/lib/x86_64-linux-gnu/qt5/plugins/platforms QT_OPENGL=software QT_QUICK_BACKEND=software LIBGL_ALWAYS_SOFTWARE=1 QTWEBENGINE_DISABLE_SANDBOX=1 QTWEBENGINE_CHROMIUM_FLAGS="--disable-gpu --no-sandbox --no-proxy-server" /opt/slicer/5.12.4/Slicer --no-splash --no-main-window --disable-cli-modules --disable-loadable-modules --disable-scripted-loadable-modules --python-script "$runner_dir/T5_Sub4_http_harness.py" > "$PGF_TEST_OUT/browser-test.log" 2>&1
