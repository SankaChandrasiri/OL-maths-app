#!/usr/bin/env bash
# Runs inside the emulator job: installs the release APK, opens it and checks that the first screen appears.
set -u
adb() { timeout 60 "$(type -P adb)" "$@"; }
mkdir -p try; adb install -r EduLab-OL-*.apk || exit 1
adb logcat -c; adb shell am start -W -n lk.olapp.maths/.MainActivity
ok=0
for i in $(seq 1 24); do
  sleep 5; adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; adb shell cat /sdcard/ui.xml > try/ui.xml 2>/dev/null
  if grep -q "EduLab OL" try/ui.xml && grep -qi "Continue" try/ui.xml; then ok=1; echo "First screen shown after about $((i * 5)) s"; break; fi
done
adb exec-out screencap -p > try/first-screen.png
sleep 10; adb shell pidof lk.olapp.maths >/dev/null || { echo "::error::The app closed by itself"; ok=0; }
adb logcat -d > try/logcat.txt; grep -E "FATAL EXCEPTION|lk.olapp.maths.*(crash|ANR)" try/logcat.txt && ok=0
grep -o 'text="[^"]\+"' try/ui.xml | head -12
[ $ok = 1 ] && echo "ANDROID OK" || { echo "::error::The first screen did not appear"; exit 1; }
