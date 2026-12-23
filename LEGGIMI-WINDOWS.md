# mAIspotter per Windows: come ottenere l'app

L'app per Windows è la stessa mAIspotter, dentro una finestra tutta sua. Per crearla non serve installare nulla:
la compilazione la fa GitHub, gratis, nel cloud.

## Cosa ti serve
- Un account GitHub gratuito
- Un computer Windows

## Passi
1. **Crea un repository nuovo e separato** da quello dell'app Android. Su GitHub: "+" > New repository, nome `maispotter-windows`, **Private**, spunta "Add a README file".
2. **Carica i file.** Add file > Upload files e carica `index.html`, `main.js`, `package.json` e `icon.ico`. Poi "Commit changes".
3. **Crea il file di compilazione.** Add file > Create new file. Come nome scrivi esattamente `.github/workflows/windows.yml` e incolla il contenuto di `windows.yml.txt`. Poi "Commit changes".
4. **Avvia la compilazione.** Tab **Actions** > "Build Windows" > Run workflow. Se è già partita da sola, aspetta. Dura qualche minuto.
5. **Scarica l'app.** Apri l'esecuzione con la spunta verde, in fondo a **Artifacts** tocca `mAIspotter-windows`: si scarica uno zip con due file `.exe`:
   - `mAIspotter Setup ... .exe`: installer, crea il collegamento nel menu Start.
   - `mAIspotter ... .exe`: versione portatile, parte con un doppio clic, senza installare.
6. **Avvia.** Windows mostrerà "Windows ha protetto il PC" perché l'app non è firmata da un editore noto: clicca "Ulteriori informazioni" e poi "Esegui comunque". È normale per un'app che hai compilato tu.

## Come aggiornare
Sostituisci `index.html` su GitHub (Add file > Upload files) e rilancia la compilazione. I dati restano.

## Dati e backup
- I dati restano **sul computer**, nel profilo dell'app, e sono separati da quelli del telefono: non si sincronizzano.
- Installer e versione portatile condividono gli stessi dati.
- Per spostare i dati tra telefono e computer: Storico > Esporta o importa i dati (copia il testo e incollalo dall'altra parte), oppure "Scarica backup come file".
- Il backup e il PDF si salvano con una finestra che chiede dove mettere il file.

## AI (programmi, foto e guide)
Funziona con una tua chiave API personale, come nell'app Android:
1. console.anthropic.com > crea un account (separato dall'abbonamento a Claude) e acquista dei crediti, lasciando spenta la ricarica automatica.
2. In API Keys crea una chiave.
3. Nell'app: Schede/wod > Crea con AI > riquadro **Chiave AI** > incolla la chiave > Salva chiave.

La chiave resta salvata solo su quel computer. Non condividere l'app con altri.

## Limiti di questa prima versione
- L'aspetto è quello del telefono (colonna centrale): la finestra si ridimensiona, ma non c'è ancora un layout per schermi larghi.
- Niente cloud né sincronizzazione.
- Non l'ho potuta provare su un computer vero: se la compilazione fallisce o l'app non parte, mandami il testo dell'errore.
