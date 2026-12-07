# React Practice Projects

Acest repository conține o colecție de aplicații practice dezvoltate cu **React și JavaScript**, având ca scop consolidarea conceptelor fundamentale și aprofundarea modului în care funcționează React în aplicații interactive.

Fiecare proiect abordează diferite concepte, de la gestionarea stării și manipularea listelor de date până la lucrul cu API-uri, formulare complexe, efecte secundare și interacțiunea cu browserul.

## 📚 Projects & Core Concepts

### 1. To Do List

Aplicație pentru gestionarea activităților zilnice, cu posibilitatea de a adăuga, edita, șterge și marca activitățile ca finalizate.

**Concepte principale:**
- `useState` – gestionarea stării componentelor.
- Props & Callback Props – comunicarea dintre componente.
- Lifting State Up – centralizarea stării într-o componentă părinte.
- Immutability – actualizarea datelor fără modificarea directă a stării.
- Array Methods – `map()`, `filter()`.
- Controlled Components – sincronizarea inputurilor cu React State.
- Conditional Rendering – afișarea condiționată a componentelor.
- `localStorage` – persistența datelor în browser.
- CRUD Operations – Create, Read, Update, Delete.

### 2. Recipes – Pagination & Load More

Aplicație pentru explorarea rețetelor culinare, cu două modalități de încărcare a datelor: paginare clasică și încărcare progresivă prin butonul Load More.

**Concepte principale:**
- Fetch API – comunicarea cu servicii externe.
- Async/Await & Promises – gestionarea operațiunilor asincrone.
- `useEffect` – sincronizarea componentelor cu surse externe de date.
- `useCallback` – memorarea referințelor funcțiilor.
- `useMemo` – memorarea valorilor calculate.
- `React.memo` – optimizarea randării componentelor.
- React Router – navigare între pagini.
- Route Loaders & `useLoaderData` – încărcarea datelor pentru rute.
- URL Parameters – identificarea resurselor prin parametri dinamici.
- Pagination – calcularea paginilor cu `limit` și `skip`.
- Search & Sorting – filtrarea și sortarea datelor.

### 3. Quiz Application

Aplicație interactivă de tip quiz, cu întrebări, răspunsuri multiple, cronometru, verificarea răspunsurilor și calcularea scorului.

**Concepte principale:**
- State Management – gestionarea răspunsurilor, scorului și progresului.
- Derived State – calcularea valorilor pe baza stării existente.
- State Transitions – gestionarea etapelor unui quiz.
- `useEffect` – sincronizarea timerelor și a logicii aplicației.
- `useCallback` – stabilizarea referințelor funcțiilor.
- `setTimeout()` & `setInterval()` – gestionarea temporizărilor.
- Cleanup Functions – eliminarea timerelor la dezactivarea efectelor.
- Dynamic Rendering – afișarea feedbackului în funcție de răspuns.
- Array Methods – `map()`, `filter()`, `includes()`.
- Randomization – amestecarea răspunsurilor.

### 4. Photos Filter

Aplicație pentru afișarea și filtrarea fotografiilor preluate dintr-un API extern, grupate în funcție de album.

**Concepte principale:**
- Fetch API – preluarea datelor de la un endpoint extern.
- `useEffect` – încărcarea și sincronizarea datelor.
- `Set` – eliminarea valorilor duplicate.
- Array Methods – `map()`, `filter()`.
- Nested Arrays – lucrul cu structuri de date imbricate.
- Spread Operator – copierea și actualizarea obiectelor.
- Props – transmiterea datelor și funcțiilor între componente.
- Dynamic Filtering – filtrarea conținutului în funcție de selecția utilizatorului.
- Conditional Rendering – afișarea dinamică a rezultatelor.

### 5. Tic-Tac-Toe

Implementarea jocului X și 0, cu alternarea jucătorilor, detectarea câștigătorului, identificarea egalității și posibilitatea de restart.

**Concepte principale:**
- `useState` – gestionarea tablei de joc și a jucătorului curent.
- Derived State – calcularea câștigătorului și a egalității.
- Immutability – actualizarea tablei fără mutarea directă a array-ului.
- Array Methods – `map()`, `every()`.
- Pure Functions – calcularea rezultatului jocului.
- Conditional Rendering – afișarea stărilor jocului.
- Guard Clauses – prevenirea mutărilor invalide.
- `useEffect` – declanșarea notificărilor la schimbarea rezultatului.

### 6. Hangman

Joc de tip Spânzurătoarea, în care utilizatorul trebuie să ghicească un cuvânt folosind tastatura virtuală sau tastatura fizică.

**Concepte principale:**
- `useState` – gestionarea cuvântului, literelor și încercărilor.
- `useEffect` – sincronizarea evenimentelor și notificărilor.
- Event Listeners – gestionarea evenimentelor globale de la tastatură.
- Cleanup Functions – eliminarea listenerelor la demontarea componentei.
- Array Methods – `includes()`, `every()`.
- Functional State Updates – actualizarea sigură a stării.
- Random Selection – alegerea aleatorie a cuvintelor.
- Conditional Rendering – afișarea stării jocului.
- Event Handling – gestionarea interacțiunilor utilizatorului.

### 7. Match Cards

Joc de memorie în care utilizatorul trebuie să găsească perechi de cărți identice, cu niveluri progresive, cronometru, scor și salvarea progresului.

**Concepte principale:**
- `useState` – gestionarea stării jocului și a progresului.
- `useRef` – accesarea API-urilor browserului fără rerandare.
- `useEffect` – gestionarea timerelor și a efectelor secundare.
- `useCallback` – gestionarea referințelor funcțiilor.
- `localStorage` – salvarea și restaurarea progresului.
- React Portals – randarea modalelor în afara structurii DOM principale.
- Controlled Forms – gestionarea formularelor.
- Form Validation – validarea datelor introduse.
- Fullscreen API – gestionarea modului fullscreen.
- Audio API – controlul redării sunetelor.
- Array Methods – `map()`, `slice()`, `every()`.
- UUID – identificarea unică a elementelor.

### 8. Clock Notifications

Aplicație cu ceas analogic animat și sistem de notificări bazat pe activitățile programate de utilizator.

**Concepte principale:**
- `useRef` – accesarea directă a elementelor DOM.
- `useEffect` – inițializarea ceasului și gestionarea efectelor secundare.
- `setInterval()` & `clearInterval()` – actualizarea periodică a ceasului.
- Date API – manipularea și formatarea datelor calendaristice.
- DOM Manipulation – actualizarea transformărilor CSS pentru acele ceasului.
- Event Handling – gestionarea interacțiunilor utilizatorului.
- Controlled Forms – gestionarea datelor din formulare.
- Form Validation – validarea câmpurilor.
- Array Methods – `find()`, `map()`, `filter()`.
- React Portals – afișarea modalelor.
- CRUD Operations – gestionarea activităților.

### 9. Car Configurator

Aplicație de configurare auto, construită sub forma unui wizard cu mai mulți pași, în care utilizatorul poate selecta marca, modelul, dotările și opțiunile mașinii, urmărind în timp real prețul total.

**Concepte principale:**
- Centralized State Management – gestionarea configurației într-o componentă principală.
- Lifting State Up – sincronizarea datelor între pașii configuratorului.
- Derived State – calcularea modelului selectat și a prețului total.
- Dynamic Property Names – actualizarea dinamică a proprietăților unui obiect.
- Array Methods – `map()`, `find()`, `filter()`, `reduce()`.
- Object Methods – `Object.entries()`.
- `Set` – extragerea categoriilor unice.
- Controlled Components – gestionarea selecțiilor utilizatorului.
- Conditional Rendering – afișarea dinamică a pașilor.
- Form Validation – validarea selecțiilor obligatorii.
- Multi-Step Forms – navigarea și validarea unui formular complex.
- Component Composition – structurarea aplicației în componente reutilizabile.

---

## 🧠 General React Concepts Covered

Prin dezvoltarea acestor proiecte sunt exersate următoarele concepte fundamentale:

| Categorie | Concepte |
|---|---|
| State Management | `useState`, `useRef`, Derived State, Functional Updates |
| React Hooks | `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback` |
| Component Architecture | Props, Callback Props, Lifting State Up, Component Composition |
| Rendering | Conditional Rendering, Lists, Keys, Dynamic Classes |
| Data Manipulation | `map()`, `filter()`, `find()`, `reduce()`, `every()`, `includes()` |
| Side Effects | Fetch API, Timers, Event Listeners, Cleanup Functions |
| Forms | Controlled Components, Form Handling, Validation |
| Browser APIs | localStorage, Fullscreen API, Audio API, DOM API |
| Routing | React Router, Dynamic Routes, Loaders |
| Performance | React.memo, useMemo, useCallback |
| JavaScript | Promises, Async/Await, Spread Operator, Destructuring, Closures |

## 🎯 Repository Purpose

Scopul acestui repository este consolidarea cunoștințelor de JavaScript și React prin implementarea unor aplicații practice, fiecare având o logică și un set diferit de provocări.

Proiectele reprezintă un parcurs progresiv de învățare, de la aplicații simple bazate pe CRUD până la aplicații interactive cu logică complexă, gestionarea efectelor secundare și structuri de componente mai avansate.

**Tehnologii utilizate:** React, JavaScript (JSX), HTML, CSS, React Router și diverse API-uri externe.
