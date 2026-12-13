# Briefing – Intro „Reiche der Sonne“

Stand: 13.12.2026, v0.1. Auf Wunsch des Nutzers („so wie du es vorschlägst“) aus dem Produktionsplan übernommen.
Mit **(Annahme)** markierte Punkte hat Claude festgelegt; sie gelten, bis der Nutzer sie ändert.

| Entscheidung | Festlegung |
|---|---|
| Typ | **Brand film** als Haupttyp (Seed → Run → Turn → zweiter Run → Claim → Titel). Übernommen: aus *Event-Opener* die wortlose Kette von Bildern, die ineinander übergehen; aus *Showcase* der Titel am Ende mit einer kurzen Zeile |
| Zweck | Intro des Spiels (Spielstart, Store-/Website-Trailer) **(Annahme: kein Gameplay-Tutorial)** |
| Format | 16:9, 1920×1080, 30 fps. Kurzfassung 15 s später **(Annahme)** |
| Länge | 54 s (im Rahmen des Brand-Film-Bereichs von 30–90 s) |
| Erzählung | Kurze deutsche Bildschirmzeilen, keine Sprecherstimme in v1 **(Annahme)**. Eine Erzählerstimme (z. B. der Tlacuilo) kann später darüber gelegt werden |
| Woraus besteht der Film | Die eigenen Codex-Chronikbilder des Spiels (Standbilder, in Ebenen zerlegt) + im Frame gebaute Grafik (Sonnenscheibe, Schrift, Logo). Kein generiertes Video |
| Menschen | Nur gezeichnete Codex-Figuren aus dem Spielmaterial. Keine generierten realistischen Personen |
| Was echt sein muss | Logo/Spielmarke: App-Icon `assets/logos/rds-icon-full.svg` (Sonnenscheibe + Stufenpyramide, Pergament). Titel „Reiche der Sonne“. Schrift: Georgia/Palatino wie im Spiel |
| Zuschauer | Strategiespieler:innen, die das Spiel noch nicht kennen; sie sollen danach spielen wollen. Gepostet: Spielstart, Website, Store → keine Untertitel nötig, da keine Sprache **(Annahme)** |
| Namen und Logos | Nur das eigene Spiel. Historische Personen nur so, wie sie in den vorhandenen Chronikbildern gezeichnet sind, ohne Namen im Bild |
| Bild-/Clipwerkzeuge | Keine (Codex, Higgsfield nicht verfügbar). Bewegung entsteht im Build: Kamerafahrten über Ebenen (Parallax), Zeichen-Animationen, dezente Effekte wie in den Chroniken |
| Motion Watch (Gemini) | Nein, nicht hochladen **(Annahme)** |
| Referenzvideos | Bisher keins geliefert → **Bau ohne Referenzen**. Sobald das Referenzvideo da ist, wird es nach Stufe 3 untersucht |
| Musik | Suno-Prompts folgen in Stufe 7; Tracks erzeugt der Nutzer (bezahlter Plan für kommerzielle Nutzung) |

## Stil (Stufe 1b)
Gewählt nach „so wie du es vorschlägst“:
- **Eigener Stil „Codex-Pergament“**: der Look der Spiel-Chroniken (Pergament #ecd9ae, Zinnober #b5402a, Gold #e8b42a, Türkis #2e8b8a, Tinte #1b120a; Codex-Figuren mit Tintenkontur).
- umgesetzt als **Layered parallax** (Stil-Bibliothek, Motion design) – die Chronikbilder werden in Felder und Ebenen zerlegt und mit der Kamera bewegt.
- Für eine Richtung als zweiter Zugang: **Cut-out graphic / Shape morphing** für die Sonnenscheibe als durchgehendes Element.
