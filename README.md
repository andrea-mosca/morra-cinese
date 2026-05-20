# 🪨📄✂️ Morra Cinese - Web Game

## 📌 Descrizione

Questo progetto consiste nello sviluppo di un semplice gioco della **Morra Cinese (Sasso, Carta, Forbici)** realizzato utilizzando **HTML, CSS e JavaScript**.

L'applicazione permette all’utente di giocare contro il computer attraverso un’interfaccia interattiva, implementando una logica di gioco completa, gestione dei livelli e punteggio.

---

## 🎯 Obiettivi del progetto

- Implementare la logica di gioco della morra cinese
- Gestire input utente (nome ed età)
- Utilizzare JavaScript per la logica e la casualità
- Progettare un **flowchart** della logica di gioco

---

## 🧠 Logica di gioco

Il gioco segue queste regole:

- Il giocatore sceglie tra:
  - 🪨 Sasso
  - 📄 Carta
  - ✂️ Forbici
- Il computer genera una scelta casuale
- Il risultato viene determinato secondo le regole classiche:
  - Sasso batte Forbici
  - Forbici battono Carta
  - Carta batte Sasso

---

## ⚙️ Funzionalità principali

### 🔐 Controllo età

- L’utente inserisce la propria età
- Se < 16 anni → accesso negato
- Se ≥ 16 anni → accesso al gioco

---

### 👤 Inserimento nome

- L’utente inserisce il proprio nome
- Il nome viene utilizzato nei messaggi di gioco

---

### 🎮 Gameplay

- L’utente seleziona una mossa per turno
- Il computer genera una scelta casuale con `Math.random()`
- Vengono mostrati:
  - scelta utente
  - scelta computer
  - esito del round
  - punteggio aggiornato

---

### 🔁 Sistema a livelli

- Il gioco è composto da **5 round**
- Dopo ogni turno:
  - la selezione viene resettata
  - il giocatore può scegliere nuovamente

---

### 🏆 Fine partita

- Dopo 5 round:
  - viene calcolato il punteggio totale
  - viene dichiarato il vincitore

Esempi:

- `Andrea ha vinto!`
- `Pareggio!`

---

### 🔄 Riavvio partita

- Alla fine di una partita comparirà un messaggio e un pulsante reset per iniziare una nuova partita

---

## 🖥️ Interfaccia Utente (UI)

Elementi presenti:

- Input per età
- Input per nome
- Pulsanti di controllo (Start / Reset)
- Selezione mosse (immagini)
- Area risultati e punteggio

---

![Screenshot](img/Screenshot%202026-05-20%20111848.png)
