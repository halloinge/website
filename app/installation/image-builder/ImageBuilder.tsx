'use client';
import ExternalLink from "@/app/components/ExternalLink";
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from '@/app/LocaleLink';
import type { Fleet, Phase, PublicJob } from '@/lib/image-builder/types';
import styles from './builder.module.css';
const stages: Record<Phase, string> = { queued: 'Wartet auf einen freien Build-Platz', validating: 'Zugang und Hardwarepakete prüfen', release: 'Vorbereitete Software in deiner Flotte bereitstellen', download: 'Betriebssystem vorbereiten', configure: 'Deine Flotte im Image einrichten', preload: 'Kiosk in das Image laden', hardware: 'Deine Konfiguration in das fertige Image einsetzen', verify: 'Image prüfen', compress: 'Vorbereitete Image-Blöcke zum Download zusammensetzen', complete: 'Dein Image ist fertig', failed: 'Das Image konnte nicht erstellt werden', cancelled: 'Erstellung abgebrochen' };
const errors: Record<string, string> = { dockerUnavailable: 'Docker oder ein benötigtes Image ist auf dem Build-Server nicht verfügbar. Bitte versuche es später erneut.', prebuiltMismatch: 'Das vorbereitete Image auf dem Build-Server stimmt nicht mit der geprüften Version überein. Bitte kontaktiere den Betreiber.', fleetUrlConflict: 'Die Flotte hat eine abweichende KIOSK_URL. Entferne den Eintrag in den Flotten- und Service-Variablen oder verwende eine neue Flotte.', unavailable: 'Der Image Builder ist noch nicht freigeschaltet. Bitte versuche es später erneut.', signIn: 'Bitte verbinde dein Balena-Konto erneut.', invalidKey: 'Der API-Key konnte nicht bestätigt werden. Prüfe deinen persönlichen Balena-Key.', alreadyConnected: 'Bitte zuerst das verbundene Konto trennen.', fleetAccess: 'Du hast keinen Zugriff auf diese kompatible Flotte.', alreadyBuilding: 'Für dein Konto läuft bereits eine Image-Erstellung.', busy: 'Der Builder ist gerade ausgelastet. Bitte versuche es später erneut.', invalidInput: 'Bitte prüfe Flotte, Gerätename und HTTPS-Adresse.', diskSpace: 'Auf dem Build-Server ist momentan nicht genug freier Speicher.', dockerBusy: 'Der Build-Server ist gerade belegt. Bitte versuche es später erneut.', workerRestarted: 'Der Build-Dienst wurde neu gestartet. Bitte erstelle das Image erneut.', buildFailed: 'Die Erstellung ist fehlgeschlagen. Bitte versuche es erneut. Wenn der Fehler bleibt, kontaktiere den Betreiber.', serviceError: 'Die Verbindung zum Dienst ist fehlgeschlagen. Bitte versuche es erneut.', origin: 'Diese Anfrage konnte nicht bestätigt werden. Bitte lade die Seite neu.', notFound: 'Dieser Auftrag ist nicht mehr verfügbar.', notReady: 'Der Download ist noch nicht fertig.' };
const running = (job: PublicJob | null) => !!job && !['complete', 'failed', 'cancelled'].includes(job.phase);
async function api<T>(url: string, init?: RequestInit): Promise<T> { const response = await fetch('/api/image-builder' + url, { ...init, cache: 'no-store', headers: { 'Content-Type': 'application/json', ...init?.headers } }); const result = await response.json(); if (!response.ok) throw Error(result.error || 'serviceError'); return result; }
export default function ImageBuilder() {
  const { t } = useTranslation();
  const [account, setAccount] = useState<{ username: string } | null>(null);
  const [available, setAvailable] = useState(false), [loaded, setLoaded] = useState(false);
  const [token, setToken] = useState(''), [fleets, setFleets] = useState<Fleet[]>([]), [fleetId, setFleetId] = useState('');
  const [deviceName, setDeviceName] = useState('Hallo Inge Latitude'), [kioskUrl, setKioskUrl] = useState('https://omat.wirewire.de');
  const [acknowledged, setAcknowledged] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const [job, setJob] = useState<PublicJob | null>(null), [cancelling, setCancelling] = useState(false);
  const fail = (error: unknown) => setError(error instanceof Error ? error.message : 'serviceError');
  async function loadFleets() { const result = await api<{ fleets: Fleet[] }>('/fleets'); setFleets(result.fleets); setFleetId(result.fleets[0]?.id.toString() || ''); }
  useEffect(() => { let alive = true; void (async () => { try { const s = await api<{ available: boolean; account: { username: string } | null; jobs: string[] }>('/session'); if (!alive) return; setAvailable(s.available); setAccount(s.account); if (s.account) { await loadFleets(); if (s.jobs.length) { const j = await api<PublicJob>('/jobs/' + s.jobs[s.jobs.length - 1]); if (alive) setJob(j); } } } catch (e) { if (alive) fail(e); } finally { if (alive) setLoaded(true); } })(); return () => { alive = false; }; }, []);
  const jobId = job?.id, isRunning = running(job);
  useEffect(() => { if (!jobId || !isRunning) return; let alive = true; const timer = setInterval(() => { void api<PublicJob>('/jobs/' + jobId).then(j => { if (alive) setJob(j); }).catch(e => { if (alive) fail(e); }); }, 3000); return () => { alive = false; clearInterval(timer); }; }, [jobId, isRunning]);
  async function connect(event: React.FormEvent) { event.preventDefault(); setBusy(true); setError(''); try { const result = await api<{ account: { username: string } }>('/session', { method: 'POST', body: JSON.stringify({ token: token.trim() }) }); setAccount(result.account); await loadFleets(); } catch (e) { fail(e); } finally { setToken(''); setBusy(false); } }
  async function disconnect() { setBusy(true); setError(''); try { await api('/session', { method: 'DELETE' }); setAccount(null); setFleets([]); setJob(null); setAcknowledged(false); setCancelling(false); } catch (e) { fail(e); } finally { setBusy(false); } }
  async function build(event: React.FormEvent) { event.preventDefault(); setBusy(true); setError(''); setCancelling(false); try { setJob(await api<PublicJob>('/jobs', { method: 'POST', body: JSON.stringify({ fleetId: Number(fleetId), deviceName, kioskUrl, acknowledged }) })); } catch (e) { fail(e); } finally { setBusy(false); } }
  async function cancel() { if (!job) return; setBusy(true); try { await api('/jobs/' + job.id, { method: 'DELETE' }); setCancelling(true); } catch (e) { fail(e); } finally { setBusy(false); } }
  if (loaded && !available && !account) return <div className={styles.alternatives}>
    <p role="status">{t("Die automatische balenaOS-Installation ist zurzeit nicht verfügbar.")}</p>
    <Link className="text-link" href="/installation#usb">{t("Vom USB-Stick starten und Windows behalten")}</Link>
    <Link className="text-link" href="/installation/balena/manuell">{t("balenaOS und Treiber selbst einrichten")}</Link>
  </div>;
  return <div className={styles.builder}>
    <div className={styles.notice}><strong>{t('Für das Dell Latitude 7320 Detachable')}</strong><p>{t('Du brauchst später einen USB-Stick mit mindestens 16 GB. Beim Start des Installers wird die interne SSD automatisch gelöscht. Sichere alle Daten vorher und deaktiviere Secure Boot.')}</p></div>
    {error && <p role="alert" className={styles.error}>{t(errors[error] || errors.serviceError)}</p>}
    {!loaded ? <p role="status">{t('Builder wird geladen …')}</p> : <>
      <p className={styles.hint}>{t('Software und Treiber sind bereits vorbereitet. Pro Image wird nur deine Konfiguration eingesetzt. Bei der ersten Verwendung wird die Software einmal in deine eigene Balena-Flotte übertragen.')}</p>
      {!available && <p role="status" className={styles.notice}>{t(errors.unavailable)}</p>}
      <div className={styles.columns}>
        <section className={styles.panel} aria-labelledby="builder-account">
          <p className="section-label">{t('1 · Dein Konto')}</p><h2 id="builder-account">{t('Balena verbinden')}</h2>
          {account ? <><p>{t('Verbunden als')} <strong>{account.username}</strong></p><button className={styles.secondary} disabled={busy} onClick={disconnect}>{t(isRunning ? 'Konto trennen und Build abbrechen' : 'Konto trennen')}</button></> : <form onSubmit={connect}>
            <p>{t('Verwende deinen eigenen persönlichen Balena-API-Key. Es wird kein Balena-Konto von Hallo Inge verwendet.')}</p>
            <ExternalLink className="text-link" href="https://dashboard.balena-cloud.com/preferences">{t('API-Key bei Balena erstellen')}</ExternalLink>
            <label htmlFor="balena-key">{t('Dein persönlicher API-Key')}</label><input id="balena-key" type="password" autoComplete="off" spellCheck={false} value={token} onChange={e => setToken(e.target.value)} required minLength={20} maxLength={512} disabled={!available || busy} />
            <p className={styles.hint}>{t('Der Key wird verschlüsselt für deine Sitzung gespeichert und beim Trennen des Kontos oder nach 24 Stunden gelöscht. Er wird nicht in das Image übernommen.')}</p>
            <button className={styles.primary} disabled={!available || busy}>{t(busy ? 'Verbindung wird geprüft …' : 'Mein Balena-Konto verbinden')}</button>
          </form>}
        </section>
        <section className={styles.panel} aria-labelledby="builder-settings">
          <p className="section-label">{t('2 · Dein Gerät')}</p><h2 id="builder-settings">{t('Image einrichten')}</h2>
          <form onSubmit={build}><fieldset disabled={!account || !available || busy || isRunning}>
            <label htmlFor="builder-fleet">{t('Deine Balena-Flotte')}</label><select id="builder-fleet" value={fleetId} onChange={e => setFleetId(e.target.value)} required><option value="">{t('Flotte auswählen')}</option>{fleets.map(f => <option key={f.id} value={f.id}>{f.slug}</option>)}</select>
            <p className={styles.hint}>{t('Angezeigt werden deine Flotten für Generic x86_64 (GPT). Eine neue Flotte kannst du im Balena-Dashboard anlegen.')}{' '}<ExternalLink className="text-link" href="https://dashboard.balena-cloud.com/">{t('Balena-Dashboard')}</ExternalLink></p>
            <label htmlFor="builder-name">{t('Gerätename')}</label><input id="builder-name" value={deviceName} onChange={e => setDeviceName(e.target.value)} maxLength={48} required />
            <label htmlFor="builder-url">{t('Adresse von Hallo Inge (HTTPS)')}</label><input id="builder-url" type="url" value={kioskUrl} onChange={e => setKioskUrl(e.target.value)} required maxLength={240} />
            <label className={styles.check}><input type="checkbox" checked={acknowledged} onChange={e => setAcknowledged(e.target.checked)} required /><span>{t('In meiner Flotte dürfen ein Entwurfs-Release von Hallo Inge und ein 30 Tage gültiger Provisionierungsschlüssel erstellt werden. Das Image installiert sich auf die interne SSD und löscht deren Inhalt.')}</span></label>
            <button className={styles.primary} disabled={!fleetId || !acknowledged}>{t('Mein USB-Image erstellen')}</button>
          </fieldset></form>
        </section>
      </div>
    </>}
    {job && <section className={styles.panel} aria-labelledby="build-progress"><p className="section-label">{t('3 · Dein USB-Image')}</p><h2 id="build-progress" role="status">{t(stages[job.phase])}</h2><p>{job.fleet.slug} · {job.input.deviceName}</p>
      {isRunning && <><progress aria-label={t('Fortschritt der Image-Erstellung')} max={job.progress?.total || 6} value={job.progress?.done ?? Math.max(0, ['queued', 'validating', 'release', 'configure', 'hardware', 'compress'].indexOf(job.phase))} />{job.progress && <p>{Math.floor(job.progress.done / job.progress.total * 100)} % · {(job.progress.done / 1e9).toFixed(1)} / {(job.progress.total / 1e9).toFixed(1)} GB</p>}<p>{t('Die Erstellung kann mehrere Minuten dauern. Du kannst diese Seite in derselben Browsersitzung später wieder öffnen.')}</p><button className={styles.secondary} disabled={busy || cancelling} onClick={cancel}>{t(cancelling ? 'Abbruch wird ausgeführt …' : 'Erstellung abbrechen')}</button></>}
      {job.phase === 'failed' && <p role="alert">{t(errors[job.error || 'buildFailed'] || errors.buildFailed)}</p>}
      {job.phase === 'complete' && <><a className={styles.primary} href={`/api/image-builder/jobs/${job.id}/download`}>{t('USB-Image herunterladen')} · {((job.bytes || 0) / 1e9).toFixed(2)} GB</a><p className={styles.hint}>{t('Der Download ist nur in deiner Sitzung verfügbar, bis 24 Stunden nach Auftragserstellung. Installiere das Image innerhalb von 30 Tagen, solange sein Provisionierungsschlüssel gültig ist.')}</p><p>SHA-256: <code className={styles.hash}>{job.sha256}</code></p><p><Link className="text-link" href="/installation/balena#latitude-usb">{t('Weiter zur USB-Installationsanleitung')}</Link></p></>}
    </section>}
    <p className={styles.hint}>{t('Die Hardwarepakete sind für balenaOS 8.0.9+rev1 vorbereitet. Nach der Installation WLAN, Display, Touch, beide Kameras und Audio am Gerät prüfen. Die Weboberfläche von Hallo Inge benötigt Internet.')}</p>
  </div>;
}
