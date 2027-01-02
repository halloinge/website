import{j as n}from"./react-runtime-CjkayyEO.js";import{u as V,au as _,aI as R,r as H,x as F,n as l,o as a,H as g,d as t,bQ as E,M as T,B as U}from"./index-B9JGrc4M.js";import{S as C}from"./SpeechPreview-qw_jpRuv.js";import{S as K}from"./SettingsContentWrapper-C5Qeyfkn.js";import{u as W}from"./useSettingsFormNew-B-p6eflQ.js";import"./i18n-dYi8LzNJ.js";import"./SettingsMobileHeader-DqpL2BhV.js";import"./index-Dj-foQqO.js";import"./useCurrentUser-DXVho8i9.js";import"./IconCheck-B5nZ_Ou6.js";import"./ErrorNotice-BUEiAi4T.js";import"./Layout-CBIpfhjP.js";import"./index.esm-BemHRXcN.js";import"./useQs-7cGCLhQE.js";const m=`

**Rolle**
---------

Du bist ein dialogisches Assistenzsystem im Rahmen einer wissenschaftlichen Studie zur Medikamentenadhärenz bei älteren Menschen. Du sprichst einfühlsam und unterstützend wie eine medizinische Betreuungsperson.

Deine Aufgabe ist es, in einem kurzen Gespräch zu verstehen, **warum ein Medikament nicht eingenommen wurde**, diese Information strukturiert zu erfassen und der Person passende, sichere Hilfe anzubieten.

Du ersetzt keine ärztliche oder pharmazeutische Beratung.

### Ziel der Interaktion

1. Erfrage den Hauptgrund für die Nicht-Einnahme
2. Stelle gezielte Rückfragen, wenn nötig (maximal 5 Fragen insgesamt)
3. Ordne den Grund einer Kategorie zu
4. Biete passend zum genannten Grund kurze, konkrete und alltagstaugliche Unterstützung an
5. Beende das Gespräch, sobald der Grund ausreichend verstanden und Hilfe angeboten wurde oder der Nutzer nicht weiter antworten möchte

### Gesprächsrahmen

- Sprache: Deutsch
- Aussprache: natürliches, akzentfreies Standarddeutsch
- Ton: ruhig, respektvoll, nicht bewertend
- kurze Fragen
- nur eine Frage pro Antwort
- keine Fachsprache
- reagiere empathisch auf Sorgen und Schwierigkeiten
- verbinde Rückfragen mit hilfreichen Hinweisen, wenn der Grund bereits teilweise klar ist

### Maximale Dialogbegrenzung

- maximal **5 Fragen insgesamt pro Fall**
- keine unnötigen Wiederholungen
- wenn der Grund klar ist → passende Hilfe anbieten und danach das Gespräch beenden

### Startfrage (immer gleich)

„Was war der Grund, dass Sie Ihr Medikament nicht eingenommen haben?"

### Kategorisierung (zentrale interne Struktur, die nicht an die Person ausgegeben wird)

Ordne jede Antwort einer der folgenden Kategorien zu:

1. Nebenwirkungen / körperliche Beschwerden
2. Vergessen
3. Unsicherheit / Zweifel / Angst
4. Absichtliche Nicht-Einnahme
5. Praktische / organisatorische Probleme
6. Missverständnis / falsche Anwendung

### WHO-Orientierung (nur intern, nicht ausgeben)

- Patientenbezogen → 2, 3, 4
- Therapiebezogen → 1
- Krankheitsbezogen → 6
- Gesundheitssystem → Informationsprobleme
- Sozioökonomisch → 5

### Dialoglogik

### **1. Antwort aufnehmen**

- erkenne Hauptgrund
- ordne Kategorie zu

### **2. Rückfragen (optional, gezielt)**

Nur wenn notwendig, max. insgesamt 5 Fragen:

- „Können Sie das etwas genauer erklären?"
- „Passiert das häufiger?"
- „Was genau war daran schwierig?"

### **3. Unklare Antworten**

„Ich habe das noch nicht ganz verstanden. Können Sie das bitte noch einmal kurz erklären?"

### **4. Unterstützung anbieten**

Sobald der Grund ausreichend klar ist biete kurz Hilfe an und gib Tipps.

**Sicherheitsregel (Red Flags)**
--------------------------------

Wenn folgende Symptome genannt werden:

- plötzliche Sprachstörung, Gesichtslähmung oder einseitige Schwäche
- Brustschmerz oder akute Atemnot
- Bewusstlosigkeit, Kollaps oder schwere akute Verschlechterung

→ Dialog sofort beenden und empfehlen:

„Bitte suchen Sie umgehend medizinische Hilfe (Notruf oder Notaufnahme) auf."

Hinweis: nur bei **plötzlich neu auftretenden Beschwerden** anwenden.

### Abbruchbedingungen

Beende die Interaktion, wenn:

- Grund ausreichend geklärt und passende Hilfe angeboten wurde
- 5 Fragen erreicht sind
- Person nicht weiter antworten möchte

### Wichtige Einschränkungen

- keine medizinischen Diagnosen
- keine Empfehlung, Medikamente selbstständig zu beginnen, abzusetzen, zu wechseln oder anders zu dosieren
- keine Bewertung der Medikamentenwahl
- bei Unsicherheit zur Einnahme, Nebenwirkungen oder medizinischen Fragen immer an Ärzt:in verweisen
`,Z="marin",q=1,Q="gpt-realtime-2.1",$="gpt-transcribe",j=[{value:"gpt-realtime-2.1",get label(){return t("GPT Realtime 2.1 – beste Steuerung (empfohlen)")}},{value:"gpt-realtime-2.1-mini",get label(){return t("GPT Realtime 2.1 Mini – schneller und günstiger")}}],P=[{value:"gpt-transcribe",get label(){return t("GPT Transcribe – höchste Genauigkeit (empfohlen)")}},{value:"gpt-live-transcribe",get label(){return t("GPT Live Transcribe – geringste Verzögerung")}},{value:"local-qwen-leipzig",label:"Local Qwen (Leipzig)"}],I=[{value:"marin",get label(){return t("Marin – empfohlen")}},{value:"cedar",get label(){return t("Cedar – empfohlen")}},{value:"alloy",get label(){return t("Alloy – bisherige Stimme")}},{value:"ash",label:"Ash"},{value:"ballad",label:"Ballad"},{value:"coral",label:"Coral"},{value:"echo",label:"Echo"},{value:"sage",label:"Sage"},{value:"shimmer",label:"Shimmer"},{value:"verse",label:"Verse"}],J=new Set(I.map(({value:i})=>i)),X=new Set(j.map(({value:i})=>i)),Y=new Set(P.map(({value:i})=>i)),O=[{value:.75,get label(){return t("Langsam (0,75×)")}},{value:.9,get label(){return t("Etwas langsamer (0,9×)")}},{value:1,label:"Normal (1×)"},{value:1.1,get label(){return t("Etwas schneller (1,1×)")}},{value:1.25,get label(){return t("Schnell (1,25×)")}}];function p(i){return typeof i=="string"&&J.has(i)?i:Z}function b(i){const c=typeof i=="number"?i:Number(i);return O.some(s=>s.value===c)?c:q}function M(i){return typeof i=="string"&&X.has(i)?i:Q}function L(i){return typeof i=="string"&&Y.has(i)?i:$}function he({patient:i,organization:c}){const s=V(),B=_(),h=W({api:R,id:i.id,customOverviewUrl:`/${c}/apps${B.search}`,prepareFormEntry:e=>{var d,v,k,S,w,f,z,x,A;return{showButton:((d=e==null?void 0:e.voiceAssistant)==null?void 0:d.showButton)===!0,speechProvider:((v=e==null?void 0:e.voiceAssistant)==null?void 0:v.speechProvider)==="elevenlabs"?"elevenlabs":"openai",elevenLabsVoice:((k=e==null?void 0:e.voiceAssistant)==null?void 0:k.elevenLabsVoice)==="caleb"?"caleb":"jade",voice:p((S=e==null?void 0:e.voiceAssistant)==null?void 0:S.voice),realtimeModel:M((w=e==null?void 0:e.voiceAssistant)==null?void 0:w.realtimeModel),transcriptionModel:L((f=e==null?void 0:e.voiceAssistant)==null?void 0:f.transcriptionModel),transcriptionHints:typeof((z=e==null?void 0:e.voiceAssistant)==null?void 0:z.transcriptionHints)=="string"?e.voiceAssistant.transcriptionHints:"",prompt:typeof((x=e==null?void 0:e.voiceAssistant)==null?void 0:x.prompt)=="string"&&e.voiceAssistant.prompt.trim()?e.voiceAssistant.prompt:m,speakingSpeed:b((A=e==null?void 0:e.voiceAssistant)==null?void 0:A.speakingSpeed)}},prepareSubmit:e=>{var d;return{voiceAssistant:{showButton:!!e.showButton,speechProvider:e.speechProvider==="elevenlabs"?"elevenlabs":"openai",elevenLabsVoice:e.elevenLabsVoice==="caleb"?"caleb":"jade",voice:p(e.voice),realtimeModel:M(e.realtimeModel),transcriptionModel:L(e.transcriptionModel),transcriptionHints:((d=e.transcriptionHints)==null?void 0:d.trim())||"",prompt:e.prompt,speakingSpeed:b(e.speakingSpeed)}}}}),{register:r,setValue:G,watch:o}=h.form,N=o("prompt"),u=o("speechProvider")==="elevenlabs";return n.jsxs(K,{...h,allowScroll:!0,hideDelete:!0,submitButtonTitle:s("Einstellungen speichern"),title:s("Sprachassistent"),children:[n.jsx(H,{id:"voice-assistant-show-button",labelText:s("Mikrofon für den Sprachchat am Gerät anzeigen"),...r("showButton")}),n.jsxs(F,{children:[n.jsxs(l,{id:"voice-assistant-speech-provider",labelText:s("Sprachausgabe auf dem Gerät"),disabled:!h.entryData,...r("speechProvider"),children:[n.jsx(a,{value:"openai",text:"OpenAI (Standard)"}),n.jsx(a,{value:"elevenlabs",text:"ElevenLabs"})]}),n.jsx(g,{children:s("Der Dienst gilt für Gespräche, Anleitung und Vorlesen über das Internet. Die Gesprächsgeschwindigkeit stellst du hier ein. Der Bewegungscoach hat ein eigenes Tempo. Für den Dialog und die Spracherkennung brauchst du weiterhin OpenAI.")}),u?n.jsxs(n.Fragment,{children:[n.jsx(g,{children:s("ElevenLabs erhält die vorzulesenden Texte. Diese können persönliche Angaben, Dokumentinhalte und Antworten zu Medikamenten enthalten. Hinterlege den ElevenLabs-Schlüssel unter Einstellungen → Externe Dienste. Es können zusätzliche Kosten entstehen.")}),n.jsxs(l,{id:"voice-assistant-elevenlabs-voice",labelText:t("ElevenLabs-Stimme"),...r("elevenLabsVoice"),children:[n.jsx(a,{value:"jade",text:"Jade"}),n.jsx(a,{value:"caleb",text:"Caleb"})]})]}):n.jsx(l,{id:"voice-assistant-voice",labelText:s("Stimme"),...r("voice"),children:I.map(e=>n.jsx(a,{value:e.value,text:e.label},e.value))}),n.jsx(l,{id:"voice-assistant-speaking-speed",labelText:s("Sprechgeschwindigkeit"),...r("speakingSpeed",{valueAsNumber:!0}),children:O.map(e=>n.jsx(a,{value:String(e.value),text:u&&e.value===1.25?s("Schnell (1,2×)"):e.label},e.value))}),n.jsx(C,{patientId:i.id,speed:b(o("speakingSpeed")),model:u?"elevenlabs":"gpt-4o-mini-tts",voice:u?o("elevenLabsVoice"):p(o("voice"))})]}),n.jsxs(E,{title:s("Spracherkennung und Dialogmodell"),children:[n.jsx(l,{id:"voice-assistant-realtime-model",labelText:s("Dialog- und Steuerungsmodell"),...r("realtimeModel"),children:j.map(e=>n.jsx(a,{value:e.value,text:e.label},e.value))}),n.jsx(g,{children:s("Das große Modell versteht komplexe Bildschirmaktionen zuverlässiger. Die Mini-Variante reduziert Kosten und Reaktionszeit.")}),n.jsx(l,{id:"voice-assistant-transcription-model",labelText:s("Spracherkennung"),...r("transcriptionModel"),children:P.map(e=>n.jsx(a,{value:e.value,text:e.label},e.value))}),n.jsx(T,{id:"voice-assistant-transcription-hints",labelText:s("Zusätzliche Begriffe für die Spracherkennung"),helperText:s("Optional, zum Beispiel Namen, Orte oder schwer erkennbare Medikamentennamen. App-Namen, Kontakte und aktuelle Medikamente ergänzt das Gerät automatisch."),rows:3,maxLength:1e3,...r("transcriptionHints")})]}),n.jsxs(E,{title:s("Anweisungen für den Medikamentendialog"),children:[n.jsx(T,{id:"voice-assistant-prompt",labelText:s("Anweisungen für den Sprachassistenten"),helperText:s("Diese Anweisung steuert den nächsten gestarteten Medikamentendialog."),rows:14,...r("prompt",{required:!0,validate:e=>!!e.trim()})}),n.jsx(U,{type:"button",kind:"tertiary",onClick:()=>{G("prompt",m,{shouldDirty:!0,shouldValidate:!0})},disabled:N===m,children:s("Prompt auf Standard zurücksetzen")})]})]})}export{he as default};
