#!/usr/bin/env bash
# Runs a Gradle build. The download site for build tools sometimes answers "Too many requests" (429) or drops a connection:
# only then wait and try again, up to 4 times. A real build error stops at once.
set -uo pipefail
cd "$(dirname "$0")/../../android"
log=$(mktemp)
for n in 1 2 3 4; do
  ./gradlew "$@" --no-daemon 2>&1 | tee "$log" && exit 0
  grep -qE "status code (429|50[0-9])|Too Many Requests|Could not (GET|HEAD)|Connection reset|timed out" "$log" || exit 1
  [ $n = 4 ] && exit 1
  echo "Download problem, try $n of 4. Waiting $((n * 60)) seconds."; sleep $((n * 60))
done
