# Bewegungsplan v0.2 – Intro „Reiche der Sonne“ (Richtung C)

Stand 14.12.2026 · Grundlage: Storyboard v0.2 (freigegeben) · Bau: HyperFrames 0.10.43 (GSAP: set/to/fromTo; opacity, x, y, scale, rotation, width, height)

## Kurzfassung
- **Länge 54,4 s** (freigegeben 14.12.2026): das Titel-Standbild hält bis 54,4, damit die Unterzeile ihre 3,0 s Lesezeit hat. Jede Szene endet mit mindestens 1,0 s stillem Halten.
- **Zwei Welten, je eine Art Wechsel.** 01–04 und 08–09 sind *ein* Chronikblatt, über das die Kamera von Station zu Station fährt (spatial-pan-stations); dort gibt es keine Schnitte, nur Kamerafahrten. 05–07 sind Spielaufnahmen, dort ist der **harte Schnitt auf Bewegung** die eine Art Wechsel (Brand-Film-Regel). Übergänge zwischen den Welten tragen immer der rote Rand oder der rote Pfad.
- **Größte Konflikte mit der Bibliothek** (Abschnitt „Konflikte“): Storyboard sah langsames Hineinfahren auf stehenden Bildern vor (01, 08) → gestrichen, Halte sind still. Szene 07 beschleunigt jetzt nach Plan (1,6 s → 0,8 s je Einstellung).
- **Ton:** Musik aus Suno (Prompts in `music-prompts.md`), eine harte Musikpause in 06, vier echte Geräusche (Tonplan unten). Kein Ton auf Text oder Logo.

## Zeitleiste
| # | Szene | War | Jetzt | Form (Bibliothek) | Rhythmus |
|---|---|---|---|---|---|
| 01 | Vier Welten | 0,0–5,5 | 0,0–5,5 | kinetic-type-beats (Sonnen erlöschen im Takt) | ruhig, 4 Schläge |
| 02 | Fünfte Sonne | 5,5–10,0 | 5,5–10,0 | logo-assemble (Scheibe entsteht) | feierlich |
| 03 | Aus dem See | 10,0–16,0 | 10,0–16,0 | spatial-pan-stations | Schritte im Takt |
| 04 | Arbeit und Handel | 16,0–22,0 | 16,0–22,0 | camera-journey (Hineinfahren ins Feld) → Spielclip | lebendig |
| 05 | Jeder will mehr | 22,0–29,0 | 22,0–29,0 | Spielclips, harter Schnitt | treibend |
| 06 | Zeichen | 29,0–32,0 | 29,0–32,0 | Stopp (einmal im Film) | Stille |
| 07 | Die Fremden | 32,0–44,0 | 32,0–44,0 | comparison-split + beschleunigende Einheiten | immer schneller |
| 08 | Leeres Blatt | 44,0–49,5 | 44,0–49,5 | titlecard-reveal (eine ruhige Bewegung, dann Halten) | still |
| 09 | Titel | 49,5–54,0 | 49,5–54,4 | logo-assemble-lockup | Abschluss |

## Hausregeln für diesen Film
- **Zeilen:** eine Heimatposition: Bildmitte, Oberkante 490–500 px (45–46 %), zentriert, 58 px Georgia (eine Größe im ganzen Film). Auf Pergament Tinte #1b120a, auf Spiel und auf dunklem Pergament hell #f3e4c2 mit weichem dunklem Schatten. Ankunft: **ganze Zeile**, Deckkraft 0→1 und y +12→0 in 0,35 s `power2.out`. Bei hartem Schnitt schneidet die Zeile mit dem Bild, die neue Zeile kommt 0,2 s später. Abgang: nur mit der Kamera oder auf dem Schnitt; Ausnahme 06 (Zeile bleibt in die Stille hinein stehen).
- **Lesezeiten** (1,0 s + 0,045 s/Zeichen): 01 2,6 s · 02 2,6 s · 03 2,1 s · 05 2,5 s · 06 2,5 s · 07 2,5 s · 08 2,7 s · Titel 1,7 s, Unterzeile 3,0 s. Alle eingehalten (Tabellen unten).
- **Kamera:** eine virtuelle Kamera über dem Chronikblatt (eine große Ebene 5760×3240 px, Kamera = Verschiebung + Maßstab der Ebene). Gleiten `power2.inOut`, Zoom auf ein Ziel `power3.inOut`, Ankommen/Zurückziehen `expo.out`. Fahrten 1,0–1,6 s, keine über 2,5 s.
- **Tiefe:** die zweite Reihe des Blatts liegt 4 px unscharf und auf 0,55 Deckkraft; sie wird scharf, wenn die Kamera dort ankommt (Unschärfe vorher vollständig entfernt).
- **Halte sind still.** Keine Drift, kein Atmen. Ausnahmen: Spielclips behalten ihre eigene Kamerafahrt (Aufnahme); der Jaguarkrieger in 08 wendet sich einmal (Spiel, kein Treiben).
- **Federn:** keine. Einzige Überschwinger-Ausnahme: die Scheibe rastet in 09 auf der Pyramide ein (gezeichnetes Objekt, `back.out(1.4)`), keine Schrift.
- **Kleine Ecktexte:** keine.
- **Spielbilder:** immer bildfüllend mit dünnem rotem Strichrand (inset 18 px, 4 px, 85 %). Kein zusätzlicher Push auf Clips; sie bringen ihre Bewegung mit (Spieltempo 0,5×).
- **Unterer Bereich:** keine Schrift unter 60 % der Höhe; Bilder dürfen bis an den Rand.
- **Höchstens zwei Bewegungen mit gleicher Kurve pro Szene.**

## Innerhalb jeder Szene

### 01 Vier Welten — 0,0–5,5 s (5,5 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 0,00 | Dunkles Pergament, das Feld mit den vier Sonnen (mx5) steht schon da; untere Reihe unscharf | Stille am Anfang | – |
| 0,60 | Zeile „Vier Welten sind schon untergegangen.“ (hell) | ganze Zeile | 0,35 · `power2.out` |
| 1,40 / 2,00 / 2,60 / 3,20 | Sonne 1–4 erlöschen: jede Sonne im Bild wird grau und dunkel (Deckkraft-Maske je Viertel des Feldes) | kinetic-type-beats, Takt 0,6 s | je 0,5 · `sine.inOut` |
| 3,40 | Eine helle Tintenlinie zieht die Sonnenscheibe über dem Feld, Kreis zuerst, dann 12 Strahlen | Zeichnen (SVG-Strich) | 1,1 · `none` (gleichmäßig wie ein Pinsel) |
| 4,50–5,50 | Halten: Zeile 3,9 s sichtbar (braucht 2,6) | Halten ≥ 1,0 s | – |

### 02 Fünfte Sonne — 5,5–10,0 s (4,5 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 5,50 | (Übergang) Scheibe füllt sich gold, Strahlen rot; das Pergament wird hell (Dunkelschicht 0,82→0) | Carry: die Scheibe | 0,8 · `power2.inOut` |
| 5,50 | Kamera fährt mit der Scheibe nach oben auf die Station Sonnenpyramide (mx5) | Gleiten | 1,2 · `power2.inOut` |
| 6,70 | Scheibe steigt 120 px über die Pyramide und kommt zur Ruhe | Ankommen | 0,9 · `expo.out` |
| 6,90 | Zeile „Dies ist die Zeit der Fünften Sonne.“ (Tinte) | ganze Zeile | 0,35 · `power2.out` |
| 7,60–10,00 | Halten; Zeile 3,1 s sichtbar (braucht 2,6) | Halten | – |

### 03 Aus dem See — 10,0–16,0 s (6,0 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 10,00 | (Übergang) Kamera fährt abwärts in die zweite Reihe; mx1-Wanderung wird scharf | Gleiten nach unten | 1,0 · `power3.inOut` |
| 10,00 | Zeile 02 verlässt das Bild mit der Fahrt (gleiche Kurve, ohne Größenänderung) | Abgang mit der Kamera | 1,0 · `power3.inOut` |
| 11,00 | Zeile „Unter ihr wachsen Reiche.“ – liegt auf dem Blatt, erst wenn die Kamera steht (Test v0.1: bei 10,3 lag sie kurz über dem Feld) | ganze Zeile | 0,35 · `power2.out` |
| 10,60 | Der rote Pfad zeichnet sich aus dem Feld heraus über das leere Pergament | Strich zeichnen | 1,8 · `power1.inOut` |
| 12,80 | Erste Codex-Figur tritt über den Feldrand und wird zur Spielfigur (Speerkämpfer); dann alle 0,35 s eine: Jaguar, Adler, Dorfbewohner | stetiger Aufbau (einzeln lesbar) | je Schritt 0,4 · `power2.out` (kleiner Hüpfer y −6) |
| 13,40 | Kamera schwenkt mit den Figuren nach rechts, dem Pfad nach; die Zeile geht mit dem Blatt links hinaus (sichtbar 11,35–13,9 = 2,5 s, braucht 2,1). Test v0.1: bildfest lief eine Figur durch die Zeile | Folgen | 1,4 · `power2.inOut` |
| 14,80–16,00 | Halten: Figuren stehen auf dem Pfad, rechts das Codex-Feld mit dem Spiel (erstes Bild von g1; der Clip läuft ab 15,1) | Halten ≥ 1,0 s | – |

### 04 Arbeit und Handel — 16,0–22,0 s (6,0 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 16,00 | (Übergang) Die Figuren laufen in ein neues Codex-Feld; darin läuft schon Clip g1 (Mexica-Stadt) | Carry: Pfad und Figuren | 0,9 · `power2.in` |
| 16,40 | Kamera fährt in das Feld hinein, bis das Spiel das Bild füllt; der Feldrand liegt dann 18 px innen wie der rote Bildrand | Hineinfahren (Zoom auf Ziel) | 1,6 · `power3.inOut` |
| 15,10–22,00 | Spielclip g1 läuft (Sekunde 0,0–6,9 des Clips): Dorfbewohner arbeiten, Tempelplatz frei | Aufnahme trägt die Bewegung | – |
| 21,00–22,00 | Halten im Clip (keine neue Aktion) | Halten | – |

### 05 Jeder will mehr — 22,0–29,0 s (7,0 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 22,00 | Harter Schnitt auf g2 (Marsch, Sekunde 0,8–4,4) | harter Schnitt auf Bewegung | – |
| 22,20 | Zeile „Jedes will seinen Teil der Sonne.“ (hell, Schatten) | ganze Zeile | 0,35 · `power2.out` |
| 22,40 | Roter Pfad zeichnet sich vor der Armee als Marschroute | Strich zeichnen | 1,2 · `none` |
| 25,60 | Harter Schnitt auf g3 (Schlacht, Sekunde 2,4–5,8): Zusammenstoß; Zeile schneidet mit (3,4 s sichtbar, braucht 2,5) | harter Schnitt auf Bewegung | – |
| 28,00–29,00 | Halten im Kampfgetümmel | Halten | – |

### 06 Zeichen — 29,0–32,0 s (3,0 s) · der eine Stopp
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 29,00 | Harter Schnitt auf g4 (Stadt, Tageslicht kippt in Nacht; Ausschnitt 1,3× und 160 px tiefer, damit der Tempel unter der Zeile liegt); **Musik bricht ab** | Stopp | – |
| 29,10 | Zeile „Dann erscheinen Zeichen am Himmel.“ (2,55 s lesbar, braucht 2,5) | ganze Zeile | 0,35 · `power2.out` |
| 29,40 | Codex-Feld mit Komet und Eule (mx10) gleitet von oben ins Bild und bleibt stehen | Ankommen | 0,6 · `power3.out` |
| 30,20 | Eulenruf (einziges Geräusch) | – | – |
| 30,00–32,00 | Halten in der Stille; Zeile 2,6 s sichtbar (braucht 2,5) | Halten | – |

### 07 Die Fremden — 32,0–44,0 s (12,0 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 32,00 | Harter Schnitt auf g5 (Schiffe); neues dunkles Musikmotiv setzt ein; oben rechts die verfinsterte Sonne (gleitet 0,5 s herein) | harter Schnitt | Sonne 0,5 · `expo.out` |
| 32,20 | Zeile „Die Fremden kommen über das Meer.“ (hell) | ganze Zeile | 0,35 · `power2.out` |
| 35,40 | Halten bis 37,0 (Zeile 4,8 s sichtbar) | – | – |
| 37,00 | Schnitt: Teilung – links Chronik mx10-Landung, rechts Clip g6 (Landung). Die beiden Felder fahren von außen herein und halten | comparison-split | 0,5 · `power3.out` |
| 39,00 | Ab hier Einheiten im Takt, jede kürzer: g6 voll (1,6) → mx10-Nachtschlacht (1,3) → g7 Stützpunkt mit Kirche (1,1) → mx3-Bücher (0,9) → mx11-Kirche auf der Pyramide (0,8, endet 44,0); harte Schnitte | beschleunigende Einheiten (Brand Film) | – |
| 43,20 | Glockenschlag auf der Kirche | – | – |

### 08 Leeres Blatt — 44,0–49,5 s (5,5 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 44,00 | (Übergang) Die Kamera zieht sich vom letzten Bild zurück: es war ein Feld auf dem Chronikblatt; daneben das leere Feld | Zurückziehen | 1,0 · `expo.out` |
| 44,00 | Musik: Stille, dann bei 44,8 ein einzelner warmer Ton | – | – |
| 45,10 | Zeile „Wie die Chronik endet, entscheidest du.“ | ganze Zeile | 0,35 · `power2.out` |
| 46,20 | Jaguarkrieger am Feldrand wendet sich zum Feld (Spiegelung, ein Schritt) | Spiel, kein Treiben | 0,3 · `power2.out` |
| 46,50–49,50 | Halten, längste Einstellung; Zeile 4,4 s sichtbar (braucht 2,7) | Halten | – |

### 09 Titel — 49,5–54,4 s (4,9 s)
| Zeit | Was passiert | Form/Regel | Dauer · Kurve |
|---|---|---|---|
| 49,50 | (Übergang) Kamera hebt sich, das Blatt wird kleiner; die Sonnenscheibe kehrt oben zurück | Aufzug | 1,0 · `power2.inOut` |
| 50,20 | Scheibe sinkt auf die Stufenpyramide und rastet ein: das Spiel-Icon | Ankommen mit Einrasten (gezeichnetes Objekt) | 0,9 · `back.out(1.4)` |
| 51,10 | Titel „Reiche der Sonne“ | ganze Zeile | 0,35 · `power2.out` |
| 51,40 | Unterzeile „Echtzeit-Strategie im präkolumbischen Amerika“ | ganze Zeile | 0,35 · `power2.out` |
| 51,80–54,40 | Standbild; Unterzeile 3,0 s sichtbar (braucht 3,0); Musik klingt bis zum Ende aus | Halten | – |

## Zwischen den Szenen
| Wechsel | Art | Kamerabewegung | Was hinüberträgt | Zeit · Kurve |
|---|---|---|---|---|
| 01→02 | Carry | Aufwärtsfahrt mit der Scheibe | die Sonnenscheibe (Tinte → gold) | 0,8–1,2 · `power2.inOut` |
| 02→03 | Carry | Abwärtsfahrt auf dem Blatt | die rote Trennlinie der Reihe | 1,0 · `power3.inOut` |
| 03→04 | Carry | Schwenk nach rechts, dem Pfad nach, dann Hineinfahren | Pfad und Figuren → Codex-Feld mit Spiel | 0,9 + 1,6 · `power2.in` / `power3.inOut` |
| 04→05 | Harter Schnitt auf Bewegung | Kamera folgt der Armee (aus der Aufnahme) | der dünne rote Rand | – |
| 05→06 | Harter Schnitt + Stopp | Stillstand, das Licht wechselt | derselbe Ort (die Stadt aus 04) | – |
| 06→07 | Harter Schnitt | seitliche Fahrt über dem See (Aufnahme) | die Stille, dann das neue Motiv | – |
| 07→08 | Carry | Rückzug vom Spielbild auf das Pergament | der rote Rand wird Feldrand | 1,0 · `expo.out` |
| 08→09 | Carry | Aufzug: Kamera hebt sich | die Sonnenscheibe | 1,0 · `power2.inOut` |

## Konflikte mit der Bibliothek
1. **Storyboard 01 und 08: „langsames Hineinfahren 2–3 %“** – Bibliothek: Halte sind still, und bei Brand Films führt ein langsamer Push auf jedem Standbild in die Diashow. → Gestrichen; die Bewegung kommt aus den Sonnen, der Linie und der Figur.
2. **Brand Film: eine Art Wechsel** – das Storyboard mischt Kamerafahrten (Chronik) und Schnitte (Spiel). → Die Chronik ist *eine* Kamerawelt; dort sind die Wechsel Stationen einer Fahrt, keine Übergänge. Im Spiel gilt nur der harte Schnitt. Die Grenze überquert immer ein rotes Element.
3. **Szene 07 „Schnitte werden schneller“ ohne Zahlen** – Bibliothek: Einheiten verkürzen sich im letzten Viertel deutlich. → Festgelegt: 1,6 / 1,3 / 1,1 / 0,9 / 0,8 s.
4. **Szene 09: Unterzeile braucht 3,0 s, hat 2,6 s bis Filmende** – → Titel und Unterzeile 0,3 s früher als im Storyboard (51,1 / 51,4 s); mit dem Standbild bis 54,0 ergibt das 2,6 s. **Entschieden 14.12.2026:** Film auf 54,4 s verlängert.
5. **Szene 03: vier Figuren nacheinander** – Aufbau soll einzeln lesbar sein (0,3–1,0 s je Stück). → 0,35 s Abstand, im Rahmen.
6. **Spielclips mit eigener Kamerafahrt plus Zeile** – Regel: Zeile verdeckt nie, was gezeigt wird. → Bildausschnitte aus v0.2 (Armee und Schiffe über der Zeile) gelten für den ganzen Clip; im Test prüfen, dass die Kamerafahrt sie nicht unter die Zeile schiebt.

## Tempo
- Summe 54,4 s (Konflikt 4 entschieden: verlängert).
- Wenn zu lang: Halten in 04 (Clip) um bis zu 0,5 s kürzen, nie die Zeilenfenster oder die Stille in 06.

## Tonplan (Weg B: Motion Design mit Spielaufnahmen)
Musik trägt den Film. Geräusche nur, wo ein echtes Ding im Bild klingt; kein Ton auf Zeilen, Pfad oder Logo. Die Spielclips haben keinen eigenen Ton (stumm aufgenommen).

| Zeit | Moment | Art | hören | Quelle |
|---|---|---|---|---|
| 25,60 | Zusammenstoß der Armeen | hit | Textur | Bibliothek (CC0, Openverse) |
| 30,20 | Eulenruf in der Stille | chime/animal | muss hörbar | Bibliothek (CC0, Openverse) |
| 32,00 | Wellen und knarrende Planken unter den Schiffen | ambience | Textur | Bibliothek (CC0, Openverse) |
| 43,20 | Kirchenglocke, ein Schlag | chime | muss hörbar | Bibliothek (CC0, Openverse) |
| 29,00–32,00 | Musik bricht ab | – | – | Schnitt der Musik (keine Datei) |

Musik: Zeitkarte und Prompts in `music-prompts.md`; Pausen und Einsätze werden im Schnitt gesetzt, nicht in Suno.

## Änderungen aus dem Animationstest v0.1 (14.12.2026)
- Station 02: die zweite Reihe zeigt nur Höhlen und Wanderung; rechts bleibt das Pergament leer, damit der Pfad nicht über ein Feld läuft.
- Zeile 03 kommt erst bei 11,0 und liegt auf dem Blatt (sonst geht eine Figur beim Schwenk durch die Zeile).
- Zeile 06 kommt bei 29,1 statt 29,2 (Lesezeit).
- Alle Zeilen 58 px (Prüfung: eine Größe je Rolle).
- g4 enger gefasst (1,3×, 160 px tiefer): Tempel unter der Zeile.

## Vollversion v1.0 (14.12.2026) – weichere Übergänge auf Wunsch des Nutzers
- **Keine harten Schnitte mehr.** Der ganze Film ist eine Kamerafahrt über die Chronik: im Spielteil liegen alle Aufnahmen als Felder (12 px Rand, roter Strich) auf einem Codex-Band, die Kamera schiebt sich von Feld zu Feld (`power3.inOut`; 0,6 s in 05–07, dann 0,45 / 0,4 / 0,4 / 0,35 s in den beschleunigenden Einheiten).
- Die Zeilen auf dem Spiel gehören zu ihrem Feld und gehen mit ihm hinaus.
- 01→02: Station 01 liegt links von Station 02; Schwenk nach rechts, die Scheibe fährt bildfest mit und wird gold; bei 10,0 unsichtbarer Tausch gegen die Scheibe auf dem Blatt.
- 05: Zeile bei 22,6; roter Marschpfad gestrichen (lief am Ende über den See).
- 06: Zeile bei 29,3, Komet und Eule ab 29,6; 06 endet bei 32,3 (Lesezeit), 07 beginnt bei 32,3.
- 07: Teilung bei 37,0 (Chronik links, Spiel rechts); 39,0 Kamera fährt ins Spielfeld; Einheiten g6 1,4 → Nachtschlacht 1,1 → Stützpunkt 1,0 → Bücher 0,8 → Kirche 0,7 s (endet 44,0). Die Zahlen im Plan v0.2 ergaben 5,7 s für 5,0 s und sind damit ersetzt.
- 08: Rückzug vom Kirchenfeld auf das Blatt mit leerem Feld, Jaguarkrieger wendet sich bei 46,2.
- 09: Blatt tritt zurück und blendet aus, Pyramide erscheint, Scheibe sinkt ein (`back.out(1.4)`), Titel 51,1, Unterzeile 51,4, Standbild bis 54,4.
- Sonnenscheibe mit 7 Strahlen wie im Spiel-Icon (statt 12).
- Ohne Ton; Musik und Geräusche legt der Nutzer später an.
