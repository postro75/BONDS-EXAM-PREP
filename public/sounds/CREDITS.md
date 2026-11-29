# Dźwięki: źródła i licencje

Wszystkie pliki to prawdziwe nagrania na licencji **CC0 1.0 (domena publiczna)**. Można je
swobodnie rozpowszechniać bez podawania autora; źródła zostawiamy dla przejrzystości.
Obróbka: przycięcie, wyciszenia na początku i końcu, mono 44,1 kHz, normalizacja głośności
(ffmpeg `loudnorm`, −18 LUFS), MP3 96 kb/s.

| Plik | Kiedy gra | Oryginał | Autor | Licencja |
|---|---|---|---|---|
| `applause.mp3` | poprawna odpowiedź, fiszka „Umiem” | [Applause 1.WAV](https://freesound.org/s/277022/) (Freesound #277022), fragment 0,7–3,2 s | Sandermotions | CC0 1.0 |
| `fanfare.mp3` | zaliczony test, opanowane wszystkie fiszki | [Tada Fanfare G](https://freesound.org/people/plasterbrain/sounds/397353/) (Freesound #397353) zmiksowane z [Shouts and Applauses of Teens #2](https://bigsoundbank.com/shouts-and-applauses-of-teens-2-s0237.html) (BigSoundBank #0237) | plasterbrain; Joseph Sardin | CC0 1.0 |
| `wrong-trombone.mp3` | błędna odpowiedź (losowo) | [Sad Trombone](https://freesound.org/people/kirbydx/sounds/175409/) (Freesound #175409) | kirbydx | CC0 1.0 |
| `wrong-laugh.mp3` | błędna odpowiedź (losowo) | [Crowd laugh.wav](https://freesound.org/s/324894/) (Freesound #324894), fragment 0,35–2,9 s | — (Freesound) | CC0 1.0 |
| `review.mp3` | fiszka „Do powtórki” | [Crowd Oooh.wav](https://freesound.org/s/324890/) (Freesound #324890), fragment 0,8–3,6 s | — (Freesound) | CC0 1.0 |

Opcjonalnie `scripts/generate-sounds.mjs` (`ELEVENLABS_API_KEY=... bun run sounds`) generuje
alternatywne wersje przez ElevenLabs do plików `*-elevenlabs.mp3`; nie nadpisuje nagrań powyżej.
