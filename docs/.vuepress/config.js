import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { getDirname, path } from 'vuepress/utils'

const __dirname = getDirname(import.meta.url)

// The default VuePress slugify, but with ß written as ss, so German headings
// get plain ASCII anchors (umlauts already lose their dots in the default).
const slugify = (str) =>
  str
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()

export default defineUserConfig({
  base: '/',

  locales: {
    '/': {
      lang: 'nl-NL',
      title: 'OpenAmber',
      description: 'OpenAmber vervangt de WinCE-controller van je Itho Daalderop Amber-warmtepomp door een ESP32 op basis van ESPHome. Volledige controle over je warmtepomp, met Home Assistant, slim ontdooien en energiemanagement via EEBUS en SG Ready.',
    },
    '/en/': {
      lang: 'en-US',
      title: 'OpenAmber',
      description: 'OpenAmber replaces the WinCE controller of your Itho Daalderop Amber heat pump with an ESP32 running ESPHome. Full control of your heat pump, with Home Assistant, smart defrost and energy management through EEBUS and SG Ready.',
    },
    '/de/': {
      lang: 'de-DE',
      title: 'OpenAmber',
      description: 'OpenAmber ersetzt den WinCE-Controller deiner Itho Daalderop Amber-Wärmepumpe durch einen ESP32 mit ESPHome. Volle Kontrolle über deine Wärmepumpe, mit Home Assistant, intelligentem Abtauen und Energiemanagement über EEBUS und SG Ready.',
    },
  },

  theme: defaultTheme({
    // Gebruik het lokale logo in de public map
    logo: '/images/icon.png',

    repo: 'Jordi1990/openamber-docs',
    docsRepo: 'https://github.com/Jordi1990/openamber-docs',
    docsBranch: 'main',
    docsDir: 'docs',
    editLink: true,

    locales: {
      '/': {
        selectLanguageName: 'Nederlands',
        selectLanguageText: 'Taal',
        selectLanguageAriaLabel: 'Kies een taal',
        editLinkText: 'Bewerk deze pagina op GitHub',
        lastUpdatedText: 'Laatst bijgewerkt',
        contributorsText: 'Bijdragers',
        prev: 'Vorige',
        next: 'Volgende',
        backToHome: 'Terug naar home',
        notFound: ['Deze pagina bestaat niet.'],
        navbar: [
          { text: 'Home', link: '/' },
          { text: 'Wat is OpenAmber?', link: '/wat-is-openamber.html' },
          { text: 'Aan de slag', link: '/aan-de-slag.html' },
          { text: 'Installatie', link: '/installatie.html' },
          { text: 'Configuratie', link: '/configuratie.html' },
          { text: 'Home Assistant', link: '/home-assistant.html' },
          {
            text: 'Meer',
            children: [
              { text: 'Hardware', link: '/hardware.html' },
              { text: 'Ontdooien (defrost)', link: '/defrost.html' },
              { text: 'Vermogen en rendement', link: '/vermogen-en-rendement.html' },
              { text: 'Problemen & FAQ', link: '/troubleshooting.html' },
              { text: 'API-referentie (Modbus)', link: '/api.html' },
              { text: 'Bijdragen & Support', link: '/contributing.html' },
            ],
          },
        ],

        sidebar: {
          '/': [
            { text: 'Wat is OpenAmber?', link: '/wat-is-openamber.html' },
            {
              text: 'Aan de slag',
              link: '/aan-de-slag.html',
              children: [
                '/benodigdheden.html',
                {
                  text: 'Hardware',
                  link: '/hardware.html',
                  children: ['/waveshare-5-inch.html', '/leejoow.html'],
                },
              ],
            },
            {
              text: 'Installatie',
              link: '/installatie.html',
              children: [
                '/installatie/firmware-flashen.html',
                '/installatie/hardware-aansluiten.html',
                '/installatie/eerste-opstart.html',
                '/installatie/basiscontrole.html',
                '/installatie/verwarmen.html',
                '/installatie/tapwater.html',
                '/installatie/koelen.html',
                '/installatie/smartgrid.html',
                '/installatie/controle-na-eerste-week.html',
              ],
            },
            {
              text: 'Configuratie & instellingen',
              link: '/configuratie.html',
              children: [
                {
                  text: 'Algemeen',
                  link: '/configuratie-algemeen.html',
                  collapsible: true,
                  children: ['/configuratie-algemeen/systeem.html', '/configuratie-algemeen/display.html', '/configuratie-algemeen/mengventielen.html', '/configuratie-algemeen/sensor-kalibratie.html', '/configuratie-algemeen/stille-modus.html', '/configuratie-algemeen/opties.html', '/configuratie-algemeen/analytics.html'],
                },
                {
                  text: 'Thermostaat',
                  link: '/configuratie-thermostaat.html',
                  collapsible: true,
                  children: ['/configuratie-thermostaat/algemeen.html', '/configuratie-thermostaat/verwarmen.html', '/configuratie-thermostaat/koelen.html', '/configuratie-thermostaat/externe-thermostaat.html'],
                },
                {
                  text: 'Pomp',
                  link: '/configuratie-pomp.html',
                  collapsible: true,
                  children: ['/configuratie-pomp/algemeen.html', '/configuratie-pomp/pompsnelheid.html', '/configuratie-pomp/dynamisch-pwm-p0.html', '/configuratie-pomp/vorstbescherming.html'],
                },
                {
                  text: 'Verwarmen',
                  link: '/configuratie-verwarmen.html',
                  collapsible: true,
                  children: ['/configuratie-verwarmen/algemeen.html', '/configuratie-verwarmen/stooklijn-zone-1.html', '/configuratie-verwarmen/stooklijn-zone-2.html', '/configuratie-verwarmen/start-stop.html', '/configuratie-verwarmen/beveiliging.html', '/configuratie-verwarmen/noodbedrijf.html'],
                },
                {
                  text: 'Koelen',
                  link: '/configuratie-koelen.html',
                  collapsible: true,
                  children: ['/configuratie-koelen/algemeen.html', '/configuratie-koelen/setpoint.html'],
                },
                {
                  text: 'Tapwater',
                  link: '/configuratie-tapwater.html',
                  collapsible: true,
                  children: ['/configuratie-tapwater/algemeen.html', '/configuratie-tapwater/schema.html', '/configuratie-tapwater/legionella.html', '/configuratie-tapwater/winter.html', '/configuratie-tapwater/ontdooien.html'],
                },
                {
                  text: 'Bijverwarmen',
                  link: '/configuratie-bijverwarmen.html',
                  collapsible: true,
                  children: ['/configuratie-bijverwarmen/algemeen.html', '/configuratie-bijverwarmen/verwarmen.html', '/configuratie-bijverwarmen/tapwater.html'],
                },
                {
                  text: 'Energiebeheer (SG Ready en EEBUS)',
                  link: '/configuratie-smartgrid.html',
                  collapsible: true,
                  children: ['/configuratie-smartgrid/sg-ready.html', '/configuratie-smartgrid/eebus.html'],
                },
                {
                  text: 'Connectiviteit',
                  link: '/configuratie-connectiviteit.html',
                  collapsible: true,
                  children: ['/configuratie-connectiviteit/wifi.html', '/configuratie-connectiviteit/bluetooth.html'],
                },
                {
                  text: 'Geavanceerd',
                  link: '/configuratie-geavanceerd.html',
                  collapsible: true,
                  children: ['/configuratie-geavanceerd/pid-regeling.html', '/configuratie-geavanceerd/bodemplaatverwarming.html', '/configuratie-geavanceerd/defrost.html', '/configuratie-geavanceerd/compressor.html', '/configuratie-geavanceerd/ventilator.html', '/configuratie-geavanceerd/pomp.html'],
                },
                '/onderhoud.html',
              ],
            },
            {
              text: 'Achtergrond',
              children: ['/defrost.html', '/vermogen-en-rendement.html'],
            },
            { text: 'Integratie met Home Assistant', link: '/home-assistant.html' },
            { text: 'Problemen & FAQ', link: '/troubleshooting.html' },
            { text: 'API-referentie (Modbus)', link: '/api.html' },
            { text: 'Bijdragen & Support', link: '/contributing.html' },
          ],
        },
      },

      '/en/': {
        selectLanguageName: 'English',
        selectLanguageText: 'Language',
        selectLanguageAriaLabel: 'Select language',
        editLinkText: 'Edit this page on GitHub',
        lastUpdatedText: 'Last updated',
        contributorsText: 'Contributors',
        prev: 'Previous',
        next: 'Next',
        backToHome: 'Back to home',
        notFound: ['This page does not exist.'],
        navbar: [
          { text: 'Home', link: '/en/' },
          { text: 'What is OpenAmber?', link: '/en/what-is-openamber.html' },
          { text: 'Getting started', link: '/en/getting-started.html' },
          { text: 'Installation', link: '/en/installation.html' },
          { text: 'Configuration', link: '/en/configuration.html' },
          { text: 'Home Assistant', link: '/en/home-assistant.html' },
          {
            text: 'More',
            children: [
              { text: 'Hardware', link: '/en/hardware.html' },
              { text: 'Defrost', link: '/en/defrost.html' },
              { text: 'Power and efficiency', link: '/en/power-and-efficiency.html' },
              { text: 'Troubleshooting & FAQ', link: '/en/troubleshooting.html' },
              { text: 'API reference (Modbus)', link: '/en/api.html' },
              { text: 'Contributing & support', link: '/en/contributing.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'What is OpenAmber?', link: '/en/what-is-openamber.html' },
          {
            text: 'Getting started',
            link: '/en/getting-started.html',
            children: [
              '/en/what-you-need.html',
              {
                text: 'Hardware',
                link: '/en/hardware.html',
                children: ['/en/waveshare-5-inch.html', '/en/amber-control-module.html'],
              },
            ],
          },
          {
            text: 'Installation',
            link: '/en/installation.html',
            children: [
              '/en/installation/flash-firmware.html',
              '/en/installation/connect-hardware.html',
              '/en/installation/first-start.html',
              '/en/installation/basic-check.html',
              '/en/installation/heating.html',
              '/en/installation/hot-water.html',
              '/en/installation/cooling.html',
              '/en/installation/energy-management.html',
              '/en/installation/check-after-first-week.html',
            ],
          },
          {
            text: 'Configuration & settings',
            link: '/en/configuration.html',
            children: [
              {
                text: 'General',
                link: '/en/settings-general.html',
                collapsible: true,
                children: ['/en/settings-general/system.html', '/en/settings-general/display.html', '/en/settings-general/mixing-valves.html', '/en/settings-general/sensor-calibration.html', '/en/settings-general/silent-mode.html', '/en/settings-general/options.html', '/en/settings-general/analytics.html'],
              },
              {
                text: 'Thermostat',
                link: '/en/settings-thermostat.html',
                collapsible: true,
                children: ['/en/settings-thermostat/general.html', '/en/settings-thermostat/heating.html', '/en/settings-thermostat/cooling.html', '/en/settings-thermostat/external-thermostat.html'],
              },
              {
                text: 'Pump',
                link: '/en/settings-pump.html',
                collapsible: true,
                children: ['/en/settings-pump/general.html', '/en/settings-pump/pump-speed.html', '/en/settings-pump/dynamic-pwm-p0.html', '/en/settings-pump/frost-protection.html'],
              },
              {
                text: 'Heating',
                link: '/en/settings-heating.html',
                collapsible: true,
                children: ['/en/settings-heating/general.html', '/en/settings-heating/heating-curve-zone-1.html', '/en/settings-heating/heating-curve-zone-2.html', '/en/settings-heating/start-stop.html', '/en/settings-heating/protection.html', '/en/settings-heating/emergency-mode.html'],
              },
              {
                text: 'Cooling',
                link: '/en/settings-cooling.html',
                collapsible: true,
                children: ['/en/settings-cooling/general.html', '/en/settings-cooling/setpoint.html'],
              },
              {
                text: 'Hot water',
                link: '/en/settings-hot-water.html',
                collapsible: true,
                children: ['/en/settings-hot-water/general.html', '/en/settings-hot-water/schedule.html', '/en/settings-hot-water/legionella.html', '/en/settings-hot-water/winter.html', '/en/settings-hot-water/defrosting.html'],
              },
              {
                text: 'Auxiliary heating',
                link: '/en/settings-auxiliary-heating.html',
                collapsible: true,
                children: ['/en/settings-auxiliary-heating/general.html', '/en/settings-auxiliary-heating/heating.html', '/en/settings-auxiliary-heating/hot-water.html'],
              },
              {
                text: 'Energy management (SG Ready and EEBUS)',
                link: '/en/settings-energy-management.html',
                collapsible: true,
                children: ['/en/settings-energy-management/sg-ready.html', '/en/settings-energy-management/eebus.html'],
              },
              {
                text: 'Connectivity',
                link: '/en/settings-connectivity.html',
                collapsible: true,
                children: ['/en/settings-connectivity/wifi.html', '/en/settings-connectivity/bluetooth.html'],
              },
              {
                text: 'Advanced',
                link: '/en/settings-advanced.html',
                collapsible: true,
                children: ['/en/settings-advanced/pid-control.html', '/en/settings-advanced/base-plate-heater.html', '/en/settings-advanced/defrost.html', '/en/settings-advanced/compressor.html', '/en/settings-advanced/fan.html', '/en/settings-advanced/pump.html'],
              },
              '/en/maintenance.html',
            ],
          },
          {
            text: 'Background',
            children: ['/en/defrost.html', '/en/power-and-efficiency.html'],
          },
          { text: 'Home Assistant integration', link: '/en/home-assistant.html' },
          { text: 'Troubleshooting & FAQ', link: '/en/troubleshooting.html' },
          { text: 'API reference (Modbus)', link: '/en/api.html' },
          { text: 'Contributing & support', link: '/en/contributing.html' },
        ],
      },

      '/de/': {
        selectLanguageName: 'Deutsch',
        selectLanguageText: 'Sprache',
        selectLanguageAriaLabel: 'Sprache wählen',
        editLinkText: 'Diese Seite auf GitHub bearbeiten',
        lastUpdatedText: 'Zuletzt aktualisiert',
        contributorsText: 'Mitwirkende',
        prev: 'Zurück',
        next: 'Weiter',
        backToHome: 'Zurück zur Startseite',
        notFound: ['Diese Seite existiert nicht.'],
        navbar: [
          { text: 'Start', link: '/de/' },
          { text: 'Was ist OpenAmber?', link: '/de/was-ist-openamber.html' },
          { text: 'Erste Schritte', link: '/de/erste-schritte.html' },
          { text: 'Installation', link: '/de/installation.html' },
          { text: 'Konfiguration', link: '/de/konfiguration.html' },
          { text: 'Home Assistant', link: '/de/home-assistant.html' },
          {
            text: 'Mehr',
            children: [
              { text: 'Hardware', link: '/de/hardware.html' },
              { text: 'Abtauen (Defrost)', link: '/de/abtauen.html' },
              { text: 'Leistung und Effizienz', link: '/de/leistung-und-effizienz.html' },
              { text: 'Probleme & FAQ', link: '/de/fehlerbehebung.html' },
              { text: 'API-Referenz (Modbus)', link: '/de/api.html' },
              { text: 'Mitwirken & Support', link: '/de/mitwirken.html' },
            ],
          },
        ],
        sidebar: [
          { text: 'Was ist OpenAmber?', link: '/de/was-ist-openamber.html' },
          {
            text: 'Erste Schritte',
            link: '/de/erste-schritte.html',
            children: [
              '/de/was-du-brauchst.html',
              {
                text: 'Hardware',
                link: '/de/hardware.html',
                children: ['/de/waveshare-5-zoll.html', '/de/amber-control-module.html'],
              },
            ],
          },
          {
            text: 'Installation',
            link: '/de/installation.html',
            children: [
              '/de/installation/firmware-flashen.html',
              '/de/installation/hardware-anschliessen.html',
              '/de/installation/erster-start.html',
              '/de/installation/grundpruefung.html',
              '/de/installation/heizen.html',
              '/de/installation/warmwasser.html',
              '/de/installation/kuehlen.html',
              '/de/installation/energiemanagement.html',
              '/de/installation/pruefung-nach-erster-woche.html',
            ],
          },
          {
            text: 'Konfiguration & Einstellungen',
            link: '/de/konfiguration.html',
            children: [
              {
                text: 'Allgemein',
                link: '/de/einstellungen-allgemein.html',
                collapsible: true,
                children: ['/de/einstellungen-allgemein/system.html', '/de/einstellungen-allgemein/anzeige.html', '/de/einstellungen-allgemein/mischer.html', '/de/einstellungen-allgemein/fuehlerabgleich.html', '/de/einstellungen-allgemein/fluestermodus.html', '/de/einstellungen-allgemein/optionen.html', '/de/einstellungen-allgemein/analytics.html'],
              },
              {
                text: 'Thermostat',
                link: '/de/einstellungen-thermostat.html',
                collapsible: true,
                children: ['/de/einstellungen-thermostat/allgemein.html', '/de/einstellungen-thermostat/heizen.html', '/de/einstellungen-thermostat/kuehlen.html', '/de/einstellungen-thermostat/externer-thermostat.html'],
              },
              {
                text: 'Pumpe',
                link: '/de/einstellungen-pumpe.html',
                collapsible: true,
                children: ['/de/einstellungen-pumpe/allgemein.html', '/de/einstellungen-pumpe/pumpendrehzahl.html', '/de/einstellungen-pumpe/dynamisches-pwm-p0.html', '/de/einstellungen-pumpe/frostschutz.html'],
              },
              {
                text: 'Heizen',
                link: '/de/einstellungen-heizen.html',
                collapsible: true,
                children: ['/de/einstellungen-heizen/allgemein.html', '/de/einstellungen-heizen/heizkurve-zone-1.html', '/de/einstellungen-heizen/heizkurve-zone-2.html', '/de/einstellungen-heizen/start-stopp.html', '/de/einstellungen-heizen/schutz.html', '/de/einstellungen-heizen/notbetrieb.html'],
              },
              {
                text: 'Kühlen',
                link: '/de/einstellungen-kuehlen.html',
                collapsible: true,
                children: ['/de/einstellungen-kuehlen/allgemein.html', '/de/einstellungen-kuehlen/sollwert.html'],
              },
              {
                text: 'Warmwasser',
                link: '/de/einstellungen-warmwasser.html',
                collapsible: true,
                children: ['/de/einstellungen-warmwasser/allgemein.html', '/de/einstellungen-warmwasser/zeitplan.html', '/de/einstellungen-warmwasser/legionellen.html', '/de/einstellungen-warmwasser/winter.html', '/de/einstellungen-warmwasser/abtauen.html'],
              },
              {
                text: 'Zusatzheizung',
                link: '/de/einstellungen-zusatzheizung.html',
                collapsible: true,
                children: ['/de/einstellungen-zusatzheizung/allgemein.html', '/de/einstellungen-zusatzheizung/heizen.html', '/de/einstellungen-zusatzheizung/warmwasser.html'],
              },
              {
                text: 'Energiemanagement (SG Ready und EEBUS)',
                link: '/de/einstellungen-energiemanagement.html',
                collapsible: true,
                children: ['/de/einstellungen-energiemanagement/sg-ready.html', '/de/einstellungen-energiemanagement/eebus.html'],
              },
              {
                text: 'Verbindung',
                link: '/de/einstellungen-verbindung.html',
                collapsible: true,
                children: ['/de/einstellungen-verbindung/wlan.html', '/de/einstellungen-verbindung/bluetooth.html'],
              },
              {
                text: 'Erweitert',
                link: '/de/einstellungen-erweitert.html',
                collapsible: true,
                children: ['/de/einstellungen-erweitert/pid-regelung.html', '/de/einstellungen-erweitert/bodenwannenheizung.html', '/de/einstellungen-erweitert/abtauen.html', '/de/einstellungen-erweitert/kompressor.html', '/de/einstellungen-erweitert/luefter.html', '/de/einstellungen-erweitert/pumpe.html'],
              },
              '/de/wartung.html',
            ],
          },
          {
            text: 'Hintergrund',
            children: ['/de/abtauen.html', '/de/leistung-und-effizienz.html'],
          },
          { text: 'Home-Assistant-Integration', link: '/de/home-assistant.html' },
          { text: 'Probleme & FAQ', link: '/de/fehlerbehebung.html' },
          { text: 'API-Referenz (Modbus)', link: '/de/api.html' },
          { text: 'Mitwirken & Support', link: '/de/mitwirken.html' },
        ],
      },
    },
  }),

  // Language switch that knows the page slugs of each language.
  alias: {
    '@theme/useNavbarSelectLanguage': path.resolve(__dirname, './useNavbarSelectLanguage.js'),
  },

  markdown: {
    anchor: { slugify },
    headers: { slugify },
    toc: { slugify },
  },

  bundler: viteBundler(),
})
