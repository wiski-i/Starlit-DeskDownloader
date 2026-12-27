#!/bin/bash
set -eu
for app in /Applications/StarlitDeskDownloader.app "$HOME/Applications/StarlitDeskDownloader.app"; do
    host="$app/Contents/MacOS/StarlitDeskDownloaderBrowserHost"
    if [ -x "$host" ]; then
        "$host" --register-browser-host
        printf '\nChrome kaydı tamamlandı. Chrome eklentisini yeniden açabilirsin.\n'
        exit 0
    fi
done
printf 'Önce StarlitDeskDownloader.app uygulamasını /Applications veya ~/Applications klasörüne taşı.\n' >&2
exit 1
