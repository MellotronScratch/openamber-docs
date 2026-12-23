<!--
  FirmwareInstaller: zet OpenAmber via USB op een bord.
  1. Verbinden: de pagina leest welke chip op het bord zit (esptool-js) en kiest in het
     keuzemenu de firmware voor die chip. Je kunt zelf een andere kiezen.
  2. Installeren: het venster van ESP Web Tools opent met alleen de gekozen firmware. Daarin
     gaan ook het wissen, het schrijven en de WiFi-stap via Improv (zie firmwareManifest.js).
  Het manifest en de firmware komen van openamber.nl; elke download wordt tegen de
  sha256 van de GitHub-release gecontroleerd.
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { bewaakDownloads, laadManifest } from './firmwareManifest.js'

const MANIFEST = 'https://openamber.nl/openamber.manifest.json'

// Het bord bij elke chip. Een chip die hier niet staat, krijgt de chipnaam als label.
const BORDEN = {
  ESP32: 'Amber Control Module',
  'ESP32-S3': 'Waveshare ESP32-S3 Touch LCD 5 inch',
  'ESP32-P4': 'Waveshare ESP32-P4 Touch LCD 7 inch',
}

const status = ref('laden')
const manifest = ref(null)
const ondersteund = ref(true)
const veilig = ref(true)

const poort = ref(null)
const verbinden = ref(false)
const chip = ref('')
const chipFout = ref('')
const gekozen = ref('')
const venster = ref(false)

let stopBewaking = () => {}
let manifestUrl = ''
let serieel

const builds = computed(() => manifest.value?.builds ?? [])
const bordNaam = (chipFamily) => BORDEN[chipFamily] ?? chipFamily
const keuze = computed(() => builds.value.find((b) => b.chipFamily === gekozen.value))
const past = computed(() => !chip.value || chip.value === gekozen.value)
const geenFirmware = computed(() => chip.value && !builds.value.some((b) => b.chipFamily === chip.value))

onMounted(async () => {
  try {
    // ESP Web Tools kent ook WebUSB voor Chrome op Android; die keuze nemen we over.
    serieel = await import('esp-web-tools/dist/util/serial.js')
    ondersteund.value = serieel.isSerialSupported()
    veilig.value = window.isSecureContext
    const geladen = await laadManifest(MANIFEST)
    // ESP Web Tools controleert de firmware niet zelf: dat doen wij bij het downloaden.
    stopBewaking = bewaakDownloads(geladen.hashes)
    manifest.value = geladen.manifest
    status.value = 'klaar'
  } catch (e) {
    console.error(e)
    status.value = 'fout'
  }
})

onBeforeUnmount(() => {
  stopBewaking()
  if (manifestUrl) URL.revokeObjectURL(manifestUrl)
})

// Vraagt de browser om de poort en leest de chip uit. Het bord gaat daarvoor even in de
// downloadmodus en start daarna opnieuw op; er wordt niets geschreven.
const verbind = async () => {
  let port
  try {
    port = await serieel.requestSerialPort()
  } catch {
    return // geen poort gekozen
  }
  if (!port) return
  poort.value = port
  chip.value = ''
  chipFout.value = ''
  verbinden.value = true
  const { ESPLoader, Transport } = await import('esptool-js')
  const transport = new Transport(port)
  const loader = new ESPLoader({ transport, baudrate: 115200 })
  try {
    await loader.main()
    chip.value = loader.chip.CHIP_NAME
    if (builds.value.some((b) => b.chipFamily === chip.value)) gekozen.value = chip.value
  } catch (e) {
    console.error(e)
    chipFout.value = 'De chip kon niet worden gelezen.'
  } finally {
    // Zelfde herstart als ESP Web Tools na het flashen.
    try {
      await transport.setRTS(true)
      await new Promise((r) => setTimeout(r, 100))
      await loader.after()
    } catch {}
    await transport.disconnect().catch(() => {})
    verbinden.value = false
  }
}

// Opent het venster van ESP Web Tools met alleen de gekozen firmware, op de poort die al
// gekozen is: de browser vraagt dus niet nog een keer.
const installeer = async () => {
  await import('esp-web-tools/dist/install-dialog.js')
  if (manifestUrl) URL.revokeObjectURL(manifestUrl)
  const eigen = { ...manifest.value, builds: [keuze.value] }
  manifestUrl = URL.createObjectURL(new Blob([JSON.stringify(eigen)], { type: 'application/json' }))
  const port = poort.value
  try {
    await port.open({ baudRate: 115200, bufferSize: 8192 })
  } catch (e) {
    console.error(e)
    alert('Het bord is niet meer bereikbaar. Controleer de kabel en klik opnieuw op "Verbind met je bord".')
    poort.value = null
    return
  }
  const el = document.createElement('ewt-install-dialog')
  el.port = port
  el.manifestPath = manifestUrl
  el.addEventListener('closed', () => {
    port.close().catch(() => {})
    venster.value = false
  }, { once: true })
  venster.value = true
  document.body.appendChild(el)
}
</script>

<template>
  <div class="firmware-installer">
    <template v-if="status === 'klaar'">
      <p v-if="!veilig">Installeren kan alleen via een beveiligde verbinding (https).</p>
      <p v-else-if="!ondersteund">Deze browser kan geen firmware via USB installeren. Open deze pagina op een computer in Chrome, Edge of Firefox (versie 151 of nieuwer).</p>

      <template v-else-if="!poort">
        <button type="button" @click="verbind">Verbind met je bord</button>
        <p class="klein">Nieuwste versie: OpenAmber {{ manifest.version }}</p>
      </template>

      <p v-else-if="verbinden">Chip op het bord lezen…</p>

      <template v-else>
        <p v-if="geenFirmware" class="let-op">Gevonden: <strong>{{ chip }}</strong>. Daarvoor is geen OpenAmber-firmware.</p>
        <p v-else-if="chip">Gevonden: <strong>{{ chip }}</strong>. De firmware hieronder is daarop gekozen.</p>
        <p v-else class="let-op">{{ chipFout }} Kies zelf de firmware, of zie de tips hieronder.</p>

        <label>
          Firmware voor
          <select v-model="gekozen">
            <option disabled value="">Kies je bord</option>
            <option v-for="b in builds" :key="b.chipFamily" :value="b.chipFamily">
              {{ bordNaam(b.chipFamily) }} ({{ b.chipFamily }}){{ b.chipFamily === chip ? ' – aanbevolen' : '' }}
            </option>
          </select>
        </label>

        <p v-if="gekozen && !past" class="let-op">
          Deze firmware is voor een {{ gekozen }}, maar op je bord zit een {{ chip }}. Daarop start ze niet, dus installeren kan niet.
        </p>

        <div class="knoppen">
          <button type="button" :disabled="!keuze || !past || venster" @click="installeer">
            Installeer OpenAmber {{ manifest.version }}
          </button>
          <button type="button" class="tweede" :disabled="venster" @click="verbind">Ander bord verbinden</button>
        </div>
      </template>
    </template>
    <p v-else-if="status === 'fout'">De installatie kon niet worden geladen. Gebruik de handmatige methode hieronder.</p>
    <p v-else>Nieuwste versie ophalen…</p>
  </div>
</template>

<style scoped>
.firmware-installer {
  margin: 1.5rem 0;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid var(--c-border, #e2e8f0);
  border-radius: 8px;
  background: var(--c-bg-light, #f8fafc);
}

.firmware-installer p {
  margin: 0.5rem 0;
}

.klein {
  font-size: 0.9em;
  opacity: 0.8;
}

.let-op {
  color: var(--c-warning-text, #b45309);
}

label {
  display: block;
  margin: 1rem 0;
}

select {
  margin-left: 0.5rem;
  padding: 0.4rem 0.5rem;
  font: inherit;
  max-width: 100%;
}

.knoppen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
}

button {
  padding: 0.75rem 1.5rem;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: #1d4ed8;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background: #1e40af;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}

button.tweede {
  color: #1d4ed8;
  background: transparent;
  border: 1px solid #1d4ed8;
}

button.tweede:hover:not(:disabled) {
  background: rgba(29, 78, 216, 0.08);
}
</style>
