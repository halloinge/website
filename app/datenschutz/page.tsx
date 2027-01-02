import ExternalLink from "@/app/components/ExternalLink";
import { getTranslation, pageMetadata } from "@/lib/i18n-server";
import ContactDetails from "../ContactDetails";
import Link from "../LocaleLink";
import styles from "../legal.module.css";

export async function generateMetadata() {
  return pageMetadata({ title: "Datenschutzerklärung", description: "Wie die Website und die Hallo Inge Begleit-App Daten verarbeiten und wie du dein Konto löschen kannst." });
}

export default async function PrivacyPage() {
  const { t, language } = await getTranslation();
  return (
    <main className={styles.legal} id="main-content">
      <h1>{t("Datenschutzerklärung")}</h1>
      <p className={styles.intro}>
        {t("Hier findest du die Datenschutzhinweise zur Hallo Inge Begleit-App für iOS und Android sowie zu halloinge.com, der Dokumentation und den Downloads.")}{" "}
        <Link href="/betrieb#datenschutz">{t("Wie die Apps mit Daten umgehen")}</Link>
      </p>
      <div className={styles.policy}>
        <aside>
          <h2>{t("Verantwortlich für die Website")}</h2>
          <ContactDetails />
          <nav aria-label={t("Auf dieser Seite")}>
            <a href="#companion">{t("Hallo Inge Begleit-App")}</a>
            <a href="#konto-loeschen">{t("Konto und Daten löschen")}</a>
            <a href="#website">{t("Besuch der Website und Downloads")}</a>
            <a href="#rechte">{t("Deine Rechte")}</a>
            <a href="#widerspruch">{t("Widerspruch")}</a>
          </nav>
        </aside>
        <article>
          <section id="companion">
            <h2>{t("Hallo Inge Begleit-App")}</h2>
            <p>{t("Robert Gühne ist als Privatperson für die Hallo Inge Begleit-App verantwortlich. Die wirewire GmbH (Reudnitzer Straße 1, 04103 Leipzig, Deutschland) veröffentlicht die App in den Stores für iOS und Android. Bei Fragen zur App oder zu deinen Daten schreib an")}{" "}<a href="mailto:info@wirewire.de">info@wirewire.de</a>.</p>
            <p>{t("Dein Konto gehört zu dem Tablet oder Server, mit dem du dein Handy verbindest. Wer dieses System betreibt, entscheidet über die dort gespeicherten Daten, die Zugriffsrechte, die Speicherdauer und die Sicherungskopien. Das kann deine Familie oder eine Einrichtung sein. Für Auskünfte und Änderungen an diesen Daten wende dich an diesen Betreiber.")}</p>
          </section>
          <section>
            <h2>{t("Welche Daten die App nutzt")}</h2>
            <p>{t("Beim Koppeln liest die App den QR-Code oder den eingefügten Link. Sie merkt sich die Geräteadresse und bei Fernzugriff den Fingerabdruck des Geräteschlüssels auf deinem Handy. Für die Anmeldung verarbeitet das verbundene System deinen Namen, deine E-Mail-Adresse und Anmeldedaten. Die Sitzung läuft nach zwölf Stunden ab. Bei einer Anmeldung über Apple oder Google ist der gewählte Anbieter beteiligt.")}</p>
            <p>{t("Je nach Freigabe kannst du Profile, Kontakte, Termine, Nachrichten, Fotos, Videos und Geräteeinstellungen mit anderen Personen in der Gruppe teilen. Bei aktivierten Gesundheitsfunktionen können auch Medikationspläne, Dosierungen, Einnahmezeiten, Angaben zur Einnahme und Kameraaufnahmen verarbeitet werden. Prüfe vor dem Teilen, wer auf das Profil zugreifen darf. Verwende Gesundheitsdaten anderer nur mit entsprechender Berechtigung.")}</p>
            <p>{t("Die Kamera dient zum Scannen, für Fotos und Videoanrufe, das Mikrofon für Anrufe und Aufnahmen. Bluetooth verbindet Zubehör. Ältere Android-Versionen können dafür eine Standortberechtigung anfordern. Berechtigungen kannst du in den Systemeinstellungen zurücknehmen. Auf dem iPhone werden zum Teilen vorgemerkte Medien in einem geschützten Ordner abgelegt. Du kannst sie verwerfen. Nach 24 Stunden entfernt die App abgelaufene Auswahlen beim nächsten Zugriff.")}</p>
          </section>
          <section>
            <h2>{t("Verbindungen und externe Dienste")}</h2>
            <p>{t("Bei Fernzugriff vermittelt ein Server die verschlüsselte Verbindung. Dabei fallen technische Angaben wie IP-Adressen, Geräte- oder Raumkennungen, Zeitpunkt und Datenmenge an. Bei Anrufen erhalten die Gesprächspartner Bild und Ton. Je nach Netzwerk können Vermittlungsserver die verschlüsselten Medien weiterleiten.")}</p>
            <p>{t("Wenn du Mitteilungen aktivierst, verarbeiten der Versanddienst und Apple oder Google eine Push-Kennung und Angaben zum Ereignis. Die Anruf- und Rückrufhinweise enthalten keine Gesprächsinhalte oder Profilnamen. Mitteilungen kannst du im Konto ausschalten. Beim Ausschalten oder Abmelden wird die Zuordnung zur Sitzung gelöscht. Verpasste Anrufe sind bis zu sieben Tage abrufbar.")}</p>
            <p>{t("Für das Zurücksetzen des Passworts über den Standarddienst erhält Resend deine E-Mail-Adresse und den einmaligen Link. Der Link gilt 15 Minuten. Je nach Einrichtung können optionale Dienste weitere Daten erhalten, etwa ANABOX für den Medikationsplan, OpenAI für die Analyse von Text, Bildern oder Sprache und ElevenLabs für die Sprachausgabe. Erkundige dich beim Betreiber, welche Dienste für dein Profil eingerichtet sind und wo sie Daten verarbeiten.")}</p>
          </section>
          <section id="konto-loeschen">
            <h2>{t("Konto und Daten löschen")}</h2>
            <p>{t("Öffne in der Hallo Inge Begleit-App dein Konto, wähle „Konto löschen“ und bestätige die angezeigte Sicherheitsabfrage. Wenn die Sitzung abgelaufen ist, melde dich erneut an. Die Löschung ist endgültig. Das Entfernen der App allein löscht das Konto nicht.")}</p>
            <p>{t("Ohne App kannst du die Löschung deines Kontos oder einzelner Daten per E-Mail beantragen. Schreibe von deiner Konto-Adresse mit dem Betreff „Hallo Inge – Löschung“ und gib an, was gelöscht werden soll. Sende keine Passwörter, QR-Codes oder Gesundheitsdaten. Wenn dein Konto auf einem selbst betriebenen System liegt, kann nur dessen Betreiber die Daten dort löschen.")}{" "}<a href="mailto:info@wirewire.de?subject=Hallo%20Inge%20-%20L%C3%B6schung">{t("Löschung per E-Mail beantragen")}</a></p>
            <p>{t("Die Kontolöschung entfernt deinen Zugang, persönliche Zugriffsschlüssel, Push-Zuordnungen, verpasste Anrufe, Kalenderabonnements und deine persönlichen Medikamentenerinnerungen. Gemeinsam genutzte Inhalte wie Fotos, Termine und Medikationspläne bleiben in der Gruppe, bis Berechtigte sie löschen. Für Kopien in Sicherungen gilt der Sicherungsplan des Betreibers.")}</p>
          </section>
          <section id="website">
            <h2>{t("Besuch der Website und Downloads")}</h2>
            <p>{t("Wenn du eine Seite aufrufst oder eine Datei lädst, übermittelt dein Browser deine IP-Adresse, die angefragte Adresse und technische Angaben zu Browser und Betriebssystem. Je nach Einstellung sendet er auch die Adresse der vorherigen Seite. Der Server verarbeitet außerdem Zeitpunkt und Ergebnis der Anfrage.")}</p>
            <p>{t("Die Website läuft bei der Hetzner Online GmbH auf einem Server in Nürnberg. Die Verbindungsdaten sind nötig, um Inhalte auszuliefern, Fehler zu erkennen und Angriffe abzuwehren. Das berechtigte Interesse ist der sichere und zuverlässige Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO).")}</p>
            <p>{t("Die Verbindungsdaten werden für die Dauer der Anfrage verarbeitet. Für technische Protokolle richtet sich die Speicherdauer danach, wie lange sie zur Fehlersuche oder zur Aufklärung eines Sicherheitsvorfalls nötig sind.")}</p>
          </section>
          <section>
            <h2>{t("Auflösung des Domainnamens")}</h2>
            <p>{t("Damit dein Browser den Server findet, beantwortet Cloudflare, Inc. DNS-Anfragen für halloinge.com. Dabei erhält Cloudflare den angefragten Domainnamen und in der Regel die IP-Adresse des anfragenden DNS-Dienstes. Die Seiteninhalte liefert der Webserver direkt aus. Grundlage ist das berechtigte Interesse an der Erreichbarkeit der Website (Art. 6 Abs. 1 lit. f DSGVO).")}</p>
            <p>
              {t("Für mögliche Übermittlungen personenbezogener Daten aus der EU in die USA beruft sich Cloudflare auf das EU-US Data Privacy Framework.")}{" "}
              <ExternalLink href="https://www.cloudflare.com/privacypolicy/">{t("Datenschutzhinweise von Cloudflare")}</ExternalLink>
            </p>
          </section>
          <section>
            <h2>{t("Suche und externe Links")}</h2>
            <p>{t("Die Suche im Hauptmenü vergleicht deine Eingabe direkt im Browser mit den Seiteninhalten. Bei der Suche in der Dokumentation und bei Links mit einem Suchbegriff in der Adresse erhält der Webserver den Suchbegriff. Er verarbeitet ihn für die Suche nach passenden Seiten (Art. 6 Abs. 1 lit. f DSGVO). Bitte gib keine vertraulichen Daten ein.")}</p>
            <p>{t("Wenn du auf connect.halloinge.com einen Einmalcode anforderst, übermittelt der Dienst deine E-Mail-Adresse und den Code zum Versand an Resend. Zur Begrenzung der Anfragen speichert er einen Prüfwert der Adresse.")}</p>
            <p>{t("Wenn du einem externen Link folgst, etwa zu GitHub oder zum Downloadserver omat.wirewire.de, verbindet sich dein Browser mit dem jeweiligen Anbieter. Dort gelten dessen Datenschutzhinweise.")}</p>
          </section>
          <section>
            <h2>{t("Cookies und lokaler Speicher")}</h2>
            <p>{t("Die Website verwendet keine Werbe- oder Analyse-Cookies. Die Sprache ergibt sich aus der Seitenadresse. Die Schriftdateien lädt dein Browser direkt von dieser Website.")}</p>
            <p>{t("Wenn du in der Roadmap Aufgaben abhakst, speichert dein Browser die Kennungen der markierten Aufgaben im lokalen Speicher. Damit sie beim nächsten Besuch wieder sichtbar sind, liest die Checkliste sie aus. Die Auswahl bleibt auf deinem Gerät. Du kannst Häkchen entfernen oder die Websitedaten im Browser löschen.")}</p>
            <p>
              {t("Das Speichern und Auslesen ist für diese Merkfunktion erforderlich.")}{" "}
              <ExternalLink href="https://www.gesetze-im-internet.de/ttdsg/__25.html">{t("§ 25 Abs. 2 Nr. 2 TDDDG")}</ExternalLink>
            </p>
          </section>
          <section>
            <h2>{t("Kontakt und Presseanfragen")}</h2>
            <p>{t("Wenn du per E-Mail oder Post schreibst, werden deine Absenderangaben, der Inhalt und mögliche Anlagen verarbeitet, um deine Anfrage zu beantworten. Diese Angaben sind freiwillig. Ohne Rückadresse ist keine Antwort möglich. Beim Versand per E-Mail verarbeiten auch die beteiligten E-Mail-Dienste die Nachricht.")}</p>
            <p>{t("Die Beantwortung allgemeiner Anfragen ist ein berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO). Bei Anfragen zu deinen Datenschutzrechten ist die gesetzliche Pflicht zur Bearbeitung die Grundlage (Art. 6 Abs. 1 lit. c und Art. 12 DSGVO). Nachrichten werden gelöscht, sobald keine Rückfragen mehr zu erwarten sind und keine gesetzlichen Aufbewahrungspflichten mehr bestehen.")}</p>
          </section>
          <section id="rechte">
            <h2>{t("Deine Rechte")}</h2>
            <p>{t("Du kannst Auskunft über deine Daten und die Berichtigung falscher Angaben verlangen. Unter den gesetzlichen Voraussetzungen kannst du außerdem die Löschung, die Einschränkung der Verarbeitung oder die Übertragung deiner Daten verlangen. Wende dich dafür an den oben genannten Verantwortlichen. Auf dieser Website findet keine automatisierte Entscheidungsfindung einschließlich Profiling statt.")}</p>
            <p>{t("Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren, etwa an deinem Wohnort, an deinem Arbeitsplatz oder am Ort des vermuteten Verstoßes.")}{" "}
              <ExternalLink href="https://www.datenschutz.sachsen.de/beschwerde-einreichen.html">{t("Beschwerde bei der sächsischen Datenschutzaufsicht einreichen")}</ExternalLink>
            </p>
          </section>
          <section id="widerspruch" className={styles.objection}>
            <h2>{t("Dein Widerspruchsrecht")}</h2>
            <p>{t("Beruht die Verarbeitung auf einem berechtigten Interesse, kannst du ihr jederzeit aus Gründen widersprechen, die mit deiner persönlichen Situation zusammenhängen. Wende dich dafür an den Verantwortlichen. Er darf die Daten dann nur weiterverarbeiten, wenn er zwingende Gründe nachweist, die deine Interessen und Rechte überwiegen, oder wenn er die Daten für Rechtsansprüche braucht (Art. 21 DSGVO).")}</p>
          </section>
          <nav aria-label={t("Rechtsgrundlagen und Kontakt")}>
            <ExternalLink href={`https://eur-lex.europa.eu/legal-content/${language.toUpperCase()}/TXT/?uri=CELEX:32016R0679`}>{t("Datenschutz-Grundverordnung (DSGVO)")}</ExternalLink>
            <Link href="/impressum">{t("Impressum")}</Link>
          </nav>
        </article>
      </div>
    </main>
  );
}
