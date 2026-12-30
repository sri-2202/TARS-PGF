#!/bin/bash
set -e
rm -f work-t5-sub3/http-port
python -u work-t5-sub3/serve-http.py > work-t5-sub3/http-requests.log 2>&1 & server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
for i in {1..40}; do test -f work-t5-sub3/http-port && break; sleep 0.1; done
echo "Testing HTTP port $(cat work-t5-sub3/http-port)"
curl --noproxy '*' --max-time 5 -sS "http://127.0.0.1:$(cat work-t5-sub3/http-port)/data/content.json" | wc -c
TZ=Asia/Kolkata QT_QPA_PLATFORM=offscreen QT_QPA_PLATFORM_PLUGIN_PATH=/usr/lib/x86_64-linux-gnu/qt5/plugins/platforms QT_OPENGL=software QT_QUICK_BACKEND=software LIBGL_ALWAYS_SOFTWARE=1 QTWEBENGINE_DISABLE_SANDBOX=1 QTWEBENGINE_CHROMIUM_FLAGS="--disable-gpu --no-sandbox --no-proxy-server" /opt/slicer/5.12.4/Slicer --no-splash --no-main-window --disable-cli-modules --disable-loadable-modules --disable-scripted-loadable-modules --python-script "$(pwd)/work-t5-sub3/run-http-browser.py" > work-t5-sub3/browser-test-http.log 2>&1
