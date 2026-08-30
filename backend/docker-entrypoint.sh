#!/bin/sh
set -eu
node scripts/migrate.js
exec node src/server.js
