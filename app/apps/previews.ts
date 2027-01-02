import { screenshotPath } from "../screenshots.ts";
import { showcaseById } from "../showcaseApps.ts";

function pair(
  tabletAlt: string,
  companionAlt = "„{{name}}“ im Katalog der App für Angehörige mit der Taste „Hinzufügen“.",
  tabletHeight = 900,
) {
  return { tabletAlt, companionAlt, tabletHeight };
}

// Reuse the eight homepage pairs without adding the whole store to the carousel.
const previews = {
  weather: showcaseById.wetter,
  call: showcaseById.anrufen,
  photos: showcaseById.fotos,
  radio: showcaseById.radio,
  spotify: showcaseById.musik,
  calendar: showcaseById.kalender,
  painting: showcaseById.malen,
  movement: showcaseById.bewegung,

  morning: pair(
    "Das Morgenprogramm beginnt mit dem heutigen Datum.",
    "Auswahl von Wetter, Terminen, Familienpost und Rätseln für den Morgen.",
  ),
  "send-greeting": pair(
    "Ein Gruß an Anna lässt sich als Sprache, Foto oder Video aufnehmen.",
    "Eine eingegangene Sprachnachricht vom Tablet lässt sich öffnen.",
  ),
  "video-greetings": pair(
    "Ein Videogruß von Lea mit einer großen Abspieltaste.",
    "Ein Videogruß ist für 14:30 Uhr eingeplant. Die Uhrzeit lässt sich ändern.",
    810,
  ),
  "family-paper": pair(
    "Die Titelseite „Unser Sonntag am See“ mit einem Bergfoto und einem kurzen Bericht.",
    "Entwurf der Titelseite mit Überschrift, Beitrag und Foto aus dem Album.",
  ),
  "family-games": pair(
    "Bootssuche mit Anna auf einem Spielfeld mit 16 Feldern.",
    "Spielauswahl mit Bootssuche, Themenquiz, Paaren und Bilderquiz.",
  ),
  "everyday-requests": pair(
    "Große Tasten für einen Rückruf, ein Getränk und Gesellschaft.",
    "Eigene Bitten um ein offenes Fenster und einen Spaziergang.",
  ),
  kitchen: pair(
    "Rezeptauswahl mit Bildern von Apfelporridge, Tomatenbrot und Gurkensalat.",
    "Zutaten und erster Zubereitungsschritt für Apfelporridge.",
  ),
  outfit: pair(
    "Für 23 Grad in Leipzig werden ein T-Shirt und eine leichte Hose vorgeschlagen.",
    "Leipzig als gemeinsamer Standort für Wetter und Kleidungstipps.",
  ),
  departures: pair(
    "Straßenbahnen am Leipziger Hauptbahnhof mit Zielen und Abfahrtszeiten.",
    "Leipzig Hauptbahnhof ist als Haltestelle ausgewählt.",
  ),
  "meal-plan": pair(
    "Vier Mahlzeiten im Speisesaal mit Uhrzeiten vom Frühstück bis zum Abendbrot.",
    "Der Speisekalender von Haus am Park ist verbunden.",
  ),
  instructions: pair(
    "Zur Wahl stehen Kaffee kochen, Pflanzen gießen und Wäsche waschen.",
    "Die Anleitung zum Kaffeekochen mit Textfeldern und Platz für Fotos.",
  ),
  "tv-guide": pair(
    "Die laufenden Sendungen von Das Erste, MDR und ARTE mit Anfangs- und Endzeiten.",
    "Auswahl von Live-TV, Sendungen aus der Mediathek und Lieblingssendern.",
  ),
  audiobooks: pair(
    "Drei Hörbücher mit Titelbildern von einer Küste, einem Garten und einer Mühle.",
    "Ein eigenes Hörbuch mit Titel, Cover und Kapiteln ins Regal stellen.",
  ),
  podcasts: pair("Drei Podcast-Reihen zu Geschichte, Astronomie und Forschung."),
  "memory-map": pair(
    "Die Erinnerung „Unser Garten“ ist auf einer Deutschlandkarte markiert.",
    "Eine neue Erinnerung mit Titel, Karte und Fotoauswahl.",
  ),
  "day-review": pair(
    "Die erste Seite des Tagesrückblicks zeigt Kaffee mit Anna um 15:30 Uhr.",
    "Fotos, Textgrüße und Termine sind ausgewählt. Der Rückblick startet um 19:30 Uhr.",
  ),
  "shopping-list": pair(
    "Einkaufsliste mit Äpfeln, Brot und Milch und einer Taste für neue Einträge.",
    "Dieselben drei Einkäufe mit Kästchen zum Abhaken.",
  ),
  "story-cards": pair(
    "Die Karte „Am Meer“ fragt, was zu einem schönen Urlaub gehört.",
    "Die erste von drei Erzählkarten mit Tasten zum Blättern.",
  ),
  water: pair(
    "Drei eingetragene Gläser und die Taste zum Hinzufügen eines weiteren Glases.",
    "Der Zähler steht auf drei und lässt sich am Handy zurücksetzen.",
  ),
  "music-making": pair("Klavier, Glockenspiel und Schlagzeug stehen als Instrumente zur Wahl."),
  youtube: pair(
    "Zwei Videoreihen mit Landschaftsbildern und eine Taste für die Videosuche.",
    "Suche nach YouTube-Playlists und Eingabe eines eigenen Links.",
    810,
  ),
  news: pair(
    "Drei Schlagzeilen mit Quelle und Uhrzeit, darunter ein Bericht über den Stadtpark.",
    "Ausgewählte Nachrichtenquellen und Felder für einen eigenen RSS-Feed.",
  ),
  "photo-hunt": pair(
    "Die Aufgabe „Finden Sie etwas Weiches“ mit einem Bild von einer Decke.",
    "Die Aufgabe „Etwas Weiches“ ist für Inge vorbereitet.",
  ),
  "picture-quiz": pair(
    "Neben einem Bergsee steht die Frage, wo das Foto entstanden ist.",
    "Die Quizkarte mit dem Bergsee und dem Feld für die Frage.",
  ),
  "word-guess": pair("Fünf freie Stellen für das gesuchte Wort und ein Hinweis auf den Himmel."),
  sudoku: pair("Ein Sudoku mit vier mal vier Feldern und großen Zahlentasten."),
  mahjong: pair("Ein grünes Spielfeld mit hellen und verdeckten Mahjong-Steinen und einer Hilfetaste."),
  pairs: pair("Zwölf verdeckte, nummerierte Karten zum Aufdecken."),
  solitaire: pair("Sieben Kartenreihen und vier Ablageplätze für die Asse."),
  arithmetic: pair("Die Aufgabe 12 plus 3 mit drei Zahlen zur Auswahl."),
  estimate: pair("Gelbe Bälle zum Schätzen mit drei möglichen Antworten."),
  flags: pair("Die ukrainische Flagge und vier Ländernamen zur Auswahl."),
  knowledge: pair("Im Naturquiz geht es darum, wie viele Beine eine Spinne hat."),
  proverbs: pair("Vier mögliche Enden für das Sprichwort „Reden ist Silber, Schweigen ist …“."),
  seek: pair("Ein buntes Gartenbild, in dem das Vogelhaus gesucht wird."),
  "sound-play": pair("Sechs Geräusche von der Fahrradklingel bis zur Dampflok mit Lautstärkeregler."),
  "word-groups": pair("Neun Wörter, aus denen drei zusammengehörige Begriffe gewählt werden sollen."),
  activation: pair(
    "Die Übung „Farben entdecken“ fragt nach drei Farben in der Umgebung.",
    "Liste mit drei Übungen und einer Taste für neue Ideen.",
  ),
  biography: pair(
    "Eine Frage zum Wohnort in der Kindheit lädt zum Erzählen ein.",
    "Gesprächsthemen zu Kindheit, Festen und Musik.",
  ),
  whatsapp: pair("Hinweis auf die Desktop-App, die für die Einbettung von WhatsApp Web nötig ist."),
  providers: pair(
    "Drei Kontaktkarten für Hausarztpraxis, Apotheke und Physiotherapie.",
    "Eingabefelder für die Hausarztpraxis und eine Vorschau der Kontaktkarte.",
  ),
  "home-assistant": pair(
    "Tasten für Leselampe und Rollladen neben der Temperatur im Wohnzimmer.",
    "Home Assistant mit freigegebenem Fernzugriff und verbundenem Gerät.",
  ),
  reader: pair(
    "Lesen und Vergrößern mit Hinweisen zum Start der Kamera.",
    "Hinweise zum Lesen am Tablet und eine Liste übertragener Dokumente.",
  ),
  scanner: pair(
    "Die Scanansicht erklärt, wie man ein Dokument vor die Kamera hält.",
    "Zwei übertragene Dokumente, eine Einladung und ein Speiseplan.",
  ),
  clock: pair(
    "Die digitale Uhr zeigt 10:15 Uhr, Freitag, den 26. Juni 2026.",
    "Auswahl von Uhrentyp, Zeitzone, Schriftgröße und Datum.",
  ),
  brightness: pair("Ein Regler zwischen Mond und Sonne mit Tasten für dunkler und heller."),
  guide: pair("Die erste Seite der Anleitung begrüßt die Person am Tablet und erklärt das Weiterblättern."),
  "medication-plan": pair(
    "Tagesplan mit fünf sichtbaren Beispieleinträgen und Uhrzeiten.",
    "Ein verbundener ANABOX-smart-Plan mit einem Beispieleintrag für den Morgen.",
    810,
  ),
  "medication-station": pair(
    "Vorbereitung mit Tasten für Kamera, Stellplan und Anleitung.",
    "Ein Hinweis zum Vorbereiten der Medikamente über dem verbundenen Beispielplan.",
  ),
  "medication-intake": pair(
    "Die Einnahmeerkennung ist ausgeschaltet und kann am Tablet aktiviert werden.",
    "Einstellungen für Auslöser und Erinnerungszeitraum der Einnahmeerkennung.",
  ),
  gait: pair(
    "Vorbereitung der Ganganalyse mit Hinweisen zur Kameraposition.",
    "Vorbereitung der Messung mit Verbindungsstatus und Aufnahmedauer.",
  ),
  "fall-detection": pair("Hinweise zur ausgeschalteten Sturzerkennung mit der Taste zum Einschalten."),
  assistant: pair(
    "Sechs Assistenz-Szenarien im Testbereich des Geräts.",
    undefined,
    810,
  ),
};

export type AppId = keyof typeof previews;

export function getAppPreview(id: AppId, language: string) {
  const preview = previews[id];
  const images = "tabletImage" in preview ? preview : {
    tabletImage: `/screenshots/apps/${id}-tablet.webp`,
    companionImage: `/screenshots/apps/${id}-companion.webp`,
  };

  return {
    tabletAlt: preview.tabletAlt,
    companionAlt: preview.companionAlt,
    tabletHeight: language !== "en" && "tabletHeight" in preview ? preview.tabletHeight : 900,
    tabletImage: screenshotPath(images.tabletImage, language),
    companionImage: screenshotPath(images.companionImage, language),
  };
}
