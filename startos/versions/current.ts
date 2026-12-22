import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.3:0',
  releaseNotes: {
    en_US:
      'Initial release on the Community registry. Bazarr connects to Sonarr and Radarr on your server and saves subtitles next to your media.\n\n[Release notes](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    es_ES:
      'Versión inicial en el registro de la comunidad. Bazarr se conecta a Sonarr y Radarr en tu servidor y guarda los subtítulos junto a tus archivos multimedia.\n\n[Notas de la versión](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    de_DE:
      'Erstveröffentlichung in der Community-Registry. Bazarr verbindet sich mit Sonarr und Radarr auf deinem Server und speichert Untertitel neben deinen Medien.\n\n[Versionshinweise](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    pl_PL:
      'Pierwsze wydanie w rejestrze społeczności. Bazarr łączy się z Sonarr i Radarr na Twoim serwerze i zapisuje napisy obok multimediów.\n\n[Informacje o wydaniu](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    fr_FR:
      'Version initiale dans le registre communautaire. Bazarr se connecte à Sonarr et Radarr sur votre serveur et enregistre les sous-titres à côté de vos médias.\n\n[Notes de version](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
