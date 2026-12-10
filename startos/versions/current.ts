import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.20.0:0',
  releaseNotes: {
    en_US:
      'Updated Penpot to 2.20.0, which imports large .penpot files in Chrome again, runs imports and exports in the background with progress, and fixes security issues with password resets and page-limited share links. The first start after updating may take longer while Penpot upgrades its database. Full release notes: https://github.com/penpot/penpot/releases/tag/2.20.0',
    es_ES:
      'Penpot actualizado a 2.20.0, que vuelve a importar archivos .penpot grandes en Chrome, ejecuta las importaciones y exportaciones en segundo plano mostrando el progreso y corrige problemas de seguridad en el restablecimiento de contraseñas y en los enlaces compartidos limitados a algunas páginas. El primer arranque tras actualizar puede tardar más mientras Penpot actualiza su base de datos. Notas de la versión completas: https://github.com/penpot/penpot/releases/tag/2.20.0',
    de_DE:
      'Penpot auf 2.20.0 aktualisiert. Importiert große .penpot-Dateien in Chrome wieder, führt Importe und Exporte im Hintergrund mit Fortschrittsanzeige aus und behebt Sicherheitsprobleme beim Zurücksetzen von Passwörtern und bei auf einzelne Seiten beschränkten Freigabelinks. Der erste Start nach dem Update kann länger dauern, während Penpot seine Datenbank aktualisiert. Vollständige Versionshinweise: https://github.com/penpot/penpot/releases/tag/2.20.0',
    pl_PL:
      'Zaktualizowano Penpot do 2.20.0, który znów importuje duże pliki .penpot w Chrome, wykonuje import i eksport w tle z widocznym postępem oraz naprawia problemy bezpieczeństwa przy resetowaniu haseł i w linkach udostępniania ograniczonych do wybranych stron. Pierwsze uruchomienie po aktualizacji może potrwać dłużej, gdy Penpot aktualizuje swoją bazę danych. Pełne informacje o wydaniu: https://github.com/penpot/penpot/releases/tag/2.20.0',
    fr_FR: `Penpot mis à jour vers 2.20.0, qui importe de nouveau les gros fichiers .penpot dans Chrome, exécute les imports et exports en arrière-plan avec leur progression et corrige des failles de sécurité liées à la réinitialisation des mots de passe et aux liens de partage limités à certaines pages. Le premier démarrage après la mise à jour peut être plus long pendant que Penpot met à jour sa base de données. Notes de version complètes : https://github.com/penpot/penpot/releases/tag/2.20.0`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
