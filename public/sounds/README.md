# Efekty dźwiękowe

`applause.mp3` i `fanfare.mp3` są generowane jednorazowo przez ElevenLabs (Text to Sound Effects)
skryptem `scripts/generate-sounds.mjs` i commitowane do repozytorium:

```
ELEVENLABS_API_KEY=... bun run sounds
```

Jeśli plików nie ma, aplikacja gra krótki dźwięk syntetyzowany w przeglądarce (Web Audio).
