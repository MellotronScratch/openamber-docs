---
title: Firmware flashen
---

# Firmware flashen

De eerste keer zet je de firmware via USB op het bord. Daarna gaan updates via het display of via WiFi.

## Eerste keer installeren via USB

Je hebt een computer met Chrome, Edge of Firefox (versie 151 of nieuwer) nodig en een USB-C-kabel die ook data doorgeeft (sommige laadkabels doen dat niet).

1. Sluit het bord met de USB-C-kabel aan op je computer.
2. Klik op **Verbind met je bord**:

   <FirmwareInstaller />

3. De browser vraagt welk apparaat je wilt gebruiken. Kies het bord, meestal iets met **USB** in de naam, en klik op **Verbinden**.
4. De pagina leest welke chip op het bord zit en kiest in het keuzemenu de firmware die daarbij hoort. Controleer of het juiste bord is gekozen; zo niet, kies dan zelf een ander.
5. Klik op **Installeer OpenAmber**. Er opent een venster: klik daarin op **Install OpenAmber** en bevestig met **Install**.
6. Wacht tot de installatie klaar is en laat de kabel zolang zitten. Het venster kijkt daarna nog even of het bord om WiFi kan vragen; dat kan tot 10 seconden duren.
7. Vraagt het venster om je WiFi-netwerk, kies het dan bij **Network**, vul het **Password** in en klik op **Connect**. Na **Device connected to the network!** is het bord online. Je hebt dan drie knoppen:
   - **Visit Device** opent de webinterface van het bord, op zijn IP-adres.
   - **Add to Home Assistant** voegt het bord toe aan Home Assistant.
   - **Logs & Console** toont wat het bord doet, handig als er iets niet werkt.

   Vraagt het venster niet om WiFi (de firmware ondersteunt dat pas na versie 1.0.0), of klik je op **Skip**, stel WiFi dan in [op het display of via het netwerk OpenAmber](./eerste-opstart.html#wifi-instellen).

De WiFi-gegevens gaan via de kabel naar het bord en niet via internet.

De knop installeert altijd de nieuwste stabiele versie.

::: warning Draait OpenAmber al?
De knop wist het hele bord, ook je instellingen. Gebruik voor een nieuwe versie [de update via het display](#updaten-en-updatekanaal).
:::

::: warning Alleen voor deze borden
Gebruik de knop alleen voor de Waveshare ESP32-S3 Touch LCD 5 inch, de Waveshare ESP32-P4 Touch LCD 7 inch en de Amber Control Module. De pagina herkent de chip, niet het type bord: zit dezelfde chip op een ander bord, dan werkt de voorgestelde firmware daar niet op.
:::

Tips:

- Kies een 2,4 GHz-netwerk; 5 GHz werkt niet.
- Maakt het bord geen verbinding? Controleer of wijzig het netwerk [op het display of via het netwerk OpenAmber](./eerste-opstart.html#wifi-instellen).
- Staat je bord niet in de lijst? Probeer eerst een andere kabel of USB-poort. Helpt dat niet, houd dan **BOOT** ingedrukt, druk kort op **RESET** en laat **BOOT** weer los.
- Blijft het scherm na de installatie zwart, druk dan op **RESET** of haal de kabel er even uit.
- Installeer bij voorkeur voordat je het bord in de regelmodule monteert.

## Handmatig flashen

Werkt de knop niet, dan kun je het bestand ook zelf downloaden en flashen.

1. Download de nieuwste release van [GitHub Releases](https://github.com/Jordi1990/openamber/releases). Kies het `*.factory.bin`-bestand dat bij je bord hoort:

   | Bord | Bestand |
   | :-- | :-- |
   | Waveshare ESP32-S3 Touch LCD 5 inch | `openamber-esp32s3.factory.bin` |
   | Waveshare ESP32-P4 Touch LCD 7 inch | `openamber-esp32p4.factory.bin` |
   | Amber Control Module | `openamber-esp32.factory.bin` |

2. Sluit het bord met een USB-C-kabel aan op je computer.
3. Open [ESPHome Web](https://web.esphome.io) in Chrome, Edge of Firefox (versie 151 of nieuwer), klik op **Connect** en kies de seriële poort van het bord.
4. Kies **Install**, selecteer het `factory.bin`-bestand en wacht tot het flashen klaar is.
5. Het bord start daarna op met OpenAmber.

Een `*.ota.bin` is alleen voor een update van een bord waar OpenAmber al op draait. Op een leeg bord gebruik je altijd het `factory.bin`-bestand.

## Zelf bouwen met ESPHome

Wil je de firmware aanpassen, bijvoorbeeld om eigen sensoren toe te voegen, dan kun je de bestanden uit de map `src` van de [OpenAmber-repository](https://github.com/Jordi1990/openamber) in je ESPHome-configuratiemap zetten en de firmware zelf bouwen en flashen met ESPHome Builder. Gebruik als basis het YAML-bestand van je bord (bijvoorbeeld `openamber-waveshare-display.yaml`).

## Updaten en updatekanaal

Draait OpenAmber al, dan update je via het display: tik in de navigatiebalk op **Systeem** en dan op **Controleer updates**. Is er een nieuwe versie, dan kun je de release-info lezen en de update installeren met **Update installeren**. Het bord herstart daarna vanzelf.

Met het **Updatekanaal** kies je welke versies je aangeboden krijgt:

| Instelling | Opties | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Updatekanaal** | Stabiel / Beta | Stabiel | `Updatekanaal` | `Stabiel` biedt alleen definitieve releases aan. `Beta` biedt nieuwe versies eerder aan, met meer kans op fouten; zodra de definitieve release uit is, krijg je die op het bètakanaal ook. Zet je een bètaversie terug op `Stabiel`, dan biedt het display **Stabiel installeren** aan om terug te gaan naar de laatste stabiele release. |

Nieuwe functies komen eerst in een bètaversie en pas later in een stabiele release.

Volgende stap: [Hardware aansluiten](./hardware-aansluiten.html).
