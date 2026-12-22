<div align="center">

# Instagram Followers Control Panel by Maslyon

[English](README.md) · [Türkçe](README.tr.md) · **Deutsch** · [Français](README.fr.md) · [Español](README.es.md) · [中文](README.zh.md) · [Русский](README.ru.md)

![License: MIT](https://img.shields.io/badge/license-MIT-e1306c) ![Version](https://img.shields.io/badge/version-2.0.0-8a3ab9) ![Chrome extension](https://img.shields.io/badge/Chrome-Manifest%20V3-f9a03f) ![Languages](https://img.shields.io/badge/languages-7-1f883d) ![No tracking](https://img.shields.io/badge/tracking-none-555)

</div>

Kostenlose Open-Source-Chrome-Erweiterung, die zeigt, **wer dir auf Instagram nicht zurückfolgt**, **wer dir entfolgt ist**, wer deine Fans sind, und mit der du sicher entfolgen kannst. Deine Daten bleiben bei dir.

<p align="center"><a href="https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip"><b>⬇ Hier klicken, um die Erweiterung herunterzuladen (ZIP)</b></a></p>

<p align="center"><img src="docs/images/panel-overview.png" alt="Instagram Followers Control Panel by Maslyon" width="380"></p>

<sub>Die Screenshots verwenden erfundene Demo-Konten (`sample_user_001`, ...). Es wird kein echtes Instagram-Konto gezeigt.</sub>

## Auf einen Blick

- **Kein Follow-back**: Konten, denen du folgst und die dir nicht folgen, mit Suche, Filtern und Ein-Klick-Kopieren
- **Wer hat entfolgt**: vergleicht jeden Scan mit dem vorigen und listet verlorene Follower, neue Follower und verschwundene Konten
- **Andere Konten**: Benutzernamen eingeben, ein anderes Konto analysieren, Scans getrennt speichern und beim nächsten Mal die Änderungen sehen
- **Sicheres Entfolgen**: entfolgt einzeln mit zufälligen Pausen und stoppt selbst, wenn Instagram bremst
- **Privat von Grund auf**: alles bleibt in deinem Browser, kein Server, kein Tracking, keine Werbung
- **7 Sprachen**: English, Türkçe, Deutsch, Français, Español, 中文, Русский
- **Open Source (MIT)**: kein Build-Schritt, kein minimierter Code, jede Zeile lesbar

## Neu in 2.0

- **Andere Konten analysieren**: Benutzernamen eingeben oder Profil-Link einfügen und sehen, wer diesem Konto nicht zurückfolgt, wer seine Fans sind und was sich geändert hat
- **Eigener Verlauf für jedes Konto**: Jedes Konto behält seine eigenen Scans, sodass der nächste Scan neue und verlorene Follower zeigt
- **Neuer Startbildschirm**: dein Konto und die anderen gescannten Konten mit ihren letzten Zahlen an einem Ort
- **Vollständige Listen**: Folge-Listen mit mehr als einer Seite lassen keine Konten mehr aus. Kann eine Liste nicht vollständig gelesen werden, wird nichts gespeichert und das Panel weist darauf hin
- **Klare Meldungen** für Konten, die nicht existieren, privat oder zu groß zum Scannen sind
- **Sicherer**: Entfolgen ist nur für dein eigenes Konto verfügbar
- **Export und Löschen aller Daten** umfassen jetzt alle Konten

**Update von 1.x:** Deine gespeicherten Scans bleiben erhalten, wenn du die Dateien im selben Ordner ersetzt und die Erweiterung neu lädst. Vor 1.0.3 gespeicherte Folge-Listen können unvollständig sein, daher kann der erste Vergleich Konten fälschlich als neu gefolgt anzeigen.

Vollständige Liste: [CHANGELOG](CHANGELOG.md) (Englisch)

## Installation (Schritt für Schritt)

Die Erweiterung wird aus einem Ordner installiert (kein Chrome-Web-Store-Konto nötig). Das dauert etwa eine Minute.

### 1. Code herunterladen

[**Hier klicken, um das ZIP herunterzuladen**](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip). Du kannst auch die Repository-Seite öffnen, auf **Code** und dann auf **Download ZIP** klicken. Entpacke die Datei an einen Ort, den du behältst, zum Beispiel in Dokumente.

<p align="center"><img src="docs/images/install-step1.png" alt="Schritt 1: ZIP von GitHub herunterladen" width="760"></p>

### 2. Chrome-Erweiterungen öffnen und Entwicklermodus aktivieren

Gib `chrome://extensions` in die Adressleiste ein und drücke Enter. Aktiviere oben rechts den **Entwicklermodus**.

<p align="center"><img src="docs/images/install-step2.png" alt="Schritt 2: Entwicklermodus auf chrome://extensions aktivieren" width="760"></p>

### 3. Erweiterungsordner laden

Klicke auf **Entpackte Erweiterung laden** und wähle den entpackten Ordner, also den mit `manifest.json`. Die Erweiterungskarte erscheint in der Liste.

<p align="center"><img src="docs/images/install-step3.png" alt="Schritt 3: Entpackte Erweiterung laden" width="760"></p>

### 4. Anheften und das Panel auf Instagram öffnen

Öffne instagram.com und melde dich an. Klicke auf das Puzzle-Symbol, hefte die Erweiterung an, klicke darauf und dann auf **Panel öffnen**. Für den ersten Scan drücke **Jetzt scannen**.

<p align="center"><img src="docs/images/install-step4.png" alt="Schritt 4: Erweiterung anheften und Panel öffnen" width="760"></p>

Lösche oder verschiebe den Ordner nach der Installation nicht: Chrome führt die Erweiterung von dort aus. Andere Chromium-Browser (Edge, Brave, Opera) sollten genauso funktionieren, getestet wurde aber nur Chrome.

### Aktualisieren und deinstallieren

Zum Aktualisieren [lade das neue ZIP herunter](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip), ersetze den Inhalt des alten Ordners und klicke auf der Erweiterungskarte in `chrome://extensions` auf Neu laden. Zum Deinstallieren klicke auf dieser Karte auf **Entfernen**. Dabei werden auch die gespeicherten Scan-Einträge gelöscht.

## Funktionen

### Scan starten

Der Startbildschirm zeigt dein eigenes Konto und die anderen gescannten Konten. Drücke für den ersten Scan **Jetzt scannen**, später **Scannen** auf einer Karte. Folge- und Follower-Liste werden gelesen und verglichen. Während des Scans ändert sich an deinem Konto nichts.

<p align="center"><img src="docs/images/panel-welcome.png" alt="Startbildschirm mit Feld für den Benutzernamen, eigenem Konto und anderen gescannten Konten" width="340"></p>

### Ein anderes Konto ansehen

Gib einen Benutzernamen ein und drücke **Scannen**. Das Konto erscheint unter **Andere Konten**, seine Scans werden getrennt gespeichert. Scanne es an einem anderen Tag erneut, um neue und verlorene Follower zu sehen. Du kannst öffentliche Konten und private Konten, denen du folgst, scannen.

<p align="center"><img src="docs/images/panel-account.png" alt="Übersicht eines anderen Kontos mit eigenen Zahlen, Diagramm und Änderungen" width="340"></p>

### Übersicht

Follower-, Folge-ich- und Gegenseitig-Zahlen, ein Zeitdiagramm und die wichtigsten Zahlen auf einen Blick.

<p align="center"><img src="docs/images/panel-overview.png" alt="Tab Übersicht mit Follower-, Folge-ich- und Gegenseitig-Zahlen und Zeitdiagramm" width="340"></p>

### Kein Follow-back

Suche, filtere nach verifiziert, privat oder ohne Profilbild, **blende** uninteressante Konten **aus**, **kopiere** Benutzernamen oder wähle Konten zum Entfolgen. Der Tab **Fans** zeigt die Gegenliste: Konten, die dir folgen, denen du aber nicht folgst.

<p align="center"><img src="docs/images/panel-nonfollowers.png" alt="Liste der Konten ohne Follow-back mit Suche und Filtern" width="340"></p>

### Sicheres Entfolgen

Wähle Konten aus und drücke **Entfolgen**. Die Konten werden einzeln mit kurzen, zufälligen Pausen verarbeitet. Meldet Instagram ein Anfragelimit oder eine Sicherheitsprüfung, stoppt der Vorgang automatisch und nennt den Grund.

<p align="center"><img src="docs/images/panel-unfollow.png" alt="Bestätigungsdialog vor dem Entfolgen ausgewählter Konten" width="340"></p>

### Änderungen zwischen Scans

Sieh, wer dir entfolgt ist, deine neuen Follower, aus deiner Folge-Liste verschwundene Konten und neu gefolgte Konten. Nicht mehr auffindbare Konten werden markiert, denn sie können deaktiviert, gelöscht sein oder dich blockiert haben.

<p align="center"><img src="docs/images/panel-changes.png" alt="Tab Änderungen: entfolgt, neue Follower, verschwunden, neu gefolgt" width="340"></p>

### Verlauf

Jeder Scan wird mit Datum gespeichert. Diagramm und Tabelle zeigen, wie sich deine Zahlen über die Zeit entwickeln.

<p align="center"><img src="docs/images/panel-history.png" alt="Tab Verlauf mit Diagramm und Tabelle aller Scans" width="340"></p>

### Popup in der Symbolleiste

Eine schnelle Zusammenfassung aus der Symbolleiste und eine Schaltfläche, die das Panel mit einem Klick öffnet.

<p align="center"><img src="docs/images/popup.png" alt="Symbolleisten-Popup mit den neuesten Zahlen und Schaltfläche Panel öffnen" width="260"></p>

### Geschwindigkeitsprofile und Einstellungen

Wähle **Sicher**, **Ausgewogen** (Standard) oder **Schnell**. Erweiterte Zeiten lassen sich einzeln anpassen.

<p align="center"><img src="docs/images/panel-settings.png" alt="Geschwindigkeitseinstellungen mit den Profilen Sicher, Ausgewogen und Schnell" width="340"></p>

### 7 Sprachen

Wechsle die Sprache in der Panel-Kopfzeile oder auf der Einstellungsseite. Standard ist Englisch.

<p align="center"><img src="docs/images/panel-language.png" alt="Sprachauswahl mit sieben Sprachen" width="340"></p>

### Einstellungsseite

Exportiere deinen Scan-Verlauf als JSON, importiere ihn auf einem anderen Computer, lösche einzelne Scans oder alles.

<p align="center"><img src="docs/images/settings-page.png" alt="Einstellungsseite: Geschwindigkeit, Sprache, Verlauf, Export und Import, Datenschutz" width="560"></p>

### Geschwindigkeitsprofile

| Profil | Scan-Verzögerung | Entfolgen-Verzögerung | Pause | Limit pro Durchlauf |
|---|---|---|---|---|
| Sicher | 0,6-1,2 s | 6-10 s | 90 s alle 8 Aktionen | 60 |
| **Ausgewogen** (Standard) | 0,4-0,9 s | 4-8 s | 60 s alle 10 Aktionen | 100 |
| Schnell | 0,25-0,5 s | 2,5-5 s | 45 s alle 15 Aktionen | 150 |

Schnellere Profile erhöhen die Wahrscheinlichkeit, dass Instagram dein Konto vorübergehend einschränkt.

## Datenschutz und Sicherheit

- Kein Server: die Erweiterung hat keinen
- Alle Einträge bleiben auf deinem Gerät, im Erweiterungsspeicher von Chrome
- Kein Analyse-, Tracking- oder Werbecode; nichts wird hochgeladen
- Die einzigen Netzwerkanfragen gehen an `instagram.com` und nutzen die bereits geöffnete Sitzung
- Dein Passwort wird weder abgefragt noch gelesen oder gespeichert
- Angeforderte Berechtigungen sind nur `storage`, `unlimitedStorage` und `https://www.instagram.com/*`
- Kein minimierter oder verschleierter Code, nichts wird von außen geladen, kein Build-Schritt

## Häufige Fragen

<details>
<summary><b>Ist das sicher? Kann mein Konto gesperrt werden?</b></summary>

Die Erweiterung spricht nur mit instagram.com, über deine eigene geöffnete Sitzung, und verteilt ihre Anfragen zeitlich. Instagram kann Konten, die schnell viele Aktionen ausführen, trotzdem einschränken. Bleib daher bei **Ausgewogen** oder **Sicher** und entfolge nicht hunderten Konten an einem Tag. Kein Werkzeug kann null Risiko versprechen.

</details>

<details>
<summary><b>Braucht sie mein Passwort?</b></summary>

Nein. Sie fragt dein Passwort nie ab, liest es nicht und speichert es nicht. Sie arbeitet im Instagram-Tab, in dem du bereits angemeldet bist.

</details>

<details>
<summary><b>Wo werden meine Daten gespeichert?</b></summary>

Nur im Erweiterungsspeicher deines Browsers auf deinem Gerät. Nichts wird an einen Server gesendet. In den Einstellungen kannst du sie exportieren oder löschen.

</details>

<details>
<summary><b>Ist sie kostenlos? Ist sie Open Source?</b></summary>

Ja. Sie ist kostenlos und Open Source unter der MIT-Lizenz.

</details>

<details>
<summary><b>Warum ist sie nicht im Chrome Web Store?</b></summary>

Sie wird aus dem Quellordner installiert, damit du genau lesen kannst, was läuft. Eine Web-Store-Version steht auf der Roadmap.

</details>

<details>
<summary><b>Warum ist „Änderungen“ nach dem ersten Scan leer?</b></summary>

Änderungen vergleichen einen Scan mit dem vorigen, du brauchst also mindestens zwei Scans. Scanne später erneut, dann füllen sich die Listen.

</details>

<details>
<summary><b>Was bedeutet „Nicht gefunden“ bei einem Konto?</b></summary>

Instagram liefert dieses Profil nicht mehr. Das Konto kann deaktiviert, gelöscht sein oder dich blockiert haben. Instagram erlaubt es nicht, das zu unterscheiden.

</details>

<details>
<summary><b>Funktioniert es mit privaten Konten?</b></summary>

Ja. Private Konten, denen du folgst, erscheinen mit einem Privat-Tag. Um ein privates Konto selbst zu scannen, musst du ihm folgen; sonst liefert Instagram eine leere Liste und es wird nichts gespeichert. Auch sehr große Konten lassen sich nicht scannen, weil Instagram nur einen kleinen Teil ihrer Liste zeigt.

</details>

<details>
<summary><b>Wie lange dauert ein Scan?</b></summary>

Das hängt davon ab, wie vielen Konten du folgst, und vom Geschwindigkeitsprofil. Bei großen Konten kann es einige Minuten dauern, weil die Anfragen absichtlich gedrosselt sind.

</details>

<details>
<summary><b>Kann ich es am Handy nutzen?</b></summary>

Nein. Es ist eine Chrome-Erweiterung für den Desktop.

</details>

<details>
<summary><b>Funktioniert es in Edge, Brave oder Firefox?</b></summary>

Chromium-Browser (Edge, Brave, Opera) sollten funktionieren, sind aber ungetestet. Firefox wird noch nicht unterstützt.

</details>

<details>
<summary><b>Gehört es zu Instagram oder Meta?</b></summary>

Nein. Es ist ein unabhängiges Projekt.

</details>

<details>
<summary><b>Wie füge ich eine Übersetzung hinzu oder korrigiere sie?</b></summary>

Die Übersetzungen liegen in `lib/lang/`. Kopiere eine vorhandene Datei, übersetze die Texte und öffne einen Pull Request. Siehe CONTRIBUTING.md.

</details>

## Fehlerbehebung

- **Das Panel öffnet sich nicht**: Lade den Instagram-Tab nach Installation oder Update der Erweiterung neu (F5) und klicke erneut auf **Panel öffnen**.
- **Entfolgen tut nichts oder stoppt**: Instagram hat die Sitzung eventuell gedrosselt. Warte eine Weile, wechsle zum Profil **Sicher** und versuche es mit weniger Konten erneut. Schlägt es weiter fehl, eröffne ein Issue: Instagram ändert seine Web-API von Zeit zu Zeit.
- **Ein Scan liefert nichts oder wirkt zu klein**: In diesem Fall wird der Scan nicht gespeichert, dein Verlauf bleibt intakt. Lade instagram.com neu, prüfe deine Anmeldung und scanne erneut.
- **Zahlen wirken bei großen Konten falsch**: Scanne später erneut; wurde der erste Versuch gedrosselt, wird das unvollständige Ergebnis verworfen.

## Roadmap-Ideen

- Veröffentlichung im Chrome Web Store
- Firefox-Version
- CSV-Export des gesamten Verlaufs
- Geschützte Liste „Nie entfolgen“
- Helles Design
- Automatisierte Tests und CI
- Weitere Sprachen (Pull Requests willkommen)

## Mitwirken

Beiträge sind willkommen: Fehlerberichte, Ideen, Übersetzungen und Pull Requests. Lies zuerst [CONTRIBUTING.md](CONTRIBUTING.md). Sicherheitsprobleme melde bitte privat, wie in [SECURITY.md](SECURITY.md) beschrieben.

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE). Copyright (c) 2026 Ibrahim Gökberk Demir (Maslyon). Du darfst diese Software nutzen, kopieren, ändern und weitergeben, solange der Copyright-Hinweis und der Lizenztext erhalten bleiben. Die Software wird ohne Gewährleistung bereitgestellt.

## Haftungsausschluss

Dieses Projekt steht in keiner Verbindung zu Instagram oder Meta. Es dient dazu, dein eigenes Konto und Follower-Listen, die Instagram dir ohnehin zeigt, in deinem eigenen Browser anzusehen. Respektiere die Privatsphäre anderer. Die Nutzung erfolgt auf eigene Verantwortung, und du musst die Bedingungen von Instagram einhalten.

---

**Entwickelt von Maslyon** · [GitHub](https://github.com/Maslyon) · [LinkedIn](https://www.linkedin.com/in/ibrahim-g%C3%B6kberk-demir) · [Instagram](https://www.instagram.com/ibo.boi/)

Wenn dir das hilft, ist ein Stern für das Repository das schönste Dankeschön.

<sub>instagram follower, wer hat mir auf instagram entfolgt, instagram nicht zurückfolgen, follower tracker, chrome erweiterung, open source, datenschutz</sub>
