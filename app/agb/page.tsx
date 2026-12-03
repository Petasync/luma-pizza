import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import {
  DELIVERY_ETA_MINUTES,
  DELIVERY_FEE,
  MIN_ORDER_DIETENHOFEN,
  MIN_ORDER_OTHER,
  PICKUP_ETA_MINUTES,
  formatEta,
  formatEuro,
} from '@/lib/business'
import { getScheduleRows } from '@/lib/opening-hours'
import { DELIVERY_AREAS } from '@/lib/postal-codes'
import { VERFUEGBARE_ZAHLARTEN } from '@/lib/zahlarten'

// ENTWURF: vor dem Veröffentlichen alle [Platzhalter] füllen, rechtlich prüfen
// lassen, den Entwurfs-Kasten und `robots` entfernen.
export const metadata: Metadata = {
  title: 'AGB (Entwurf) — Luma Pizza Dietenhofen',
  description: 'Entwurf der Allgemeinen Geschäftsbedingungen für Online-Bestellungen bei Luma Pizza.',
  alternates: { canonical: '/agb' },
  robots: { index: false, follow: false },
}

function Abschnitt({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-charcoal-900 mb-3">{titel}</h2>
      <div className="space-y-3 text-charcoal-700 leading-relaxed text-sm">{children}</div>
    </section>
  )
}

export default function AgbPage() {
  const zeiten = (['pickup', 'delivery'] as const).map(typ => {
    // Alle Tage sind derzeit gleich; weichen sie ab, werden sie einzeln genannt.
    const rows = getScheduleRows(typ)
    return rows.every(r => r.hours === rows[0].hours)
      ? `täglich ${rows[0].hours} Uhr`
      : rows.map(r => `${r.day} ${r.hours}`).join(', ')
  })

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-cream-50">
        <section className="bg-charcoal-900 text-cream-50 py-16 px-4 sm:px-6 lg:px-12">
          <div className="container-narrow text-center">
            <p className="eyebrow text-gold-400 mb-3">Rechtliches</p>
            <h1 className="heading-serif text-3xl sm:text-5xl">Geschäftsbedingungen</h1>
          </div>
        </section>

        <article className="container-narrow px-4 sm:px-6 lg:px-12 py-16 space-y-10">
          <div role="note" className="border-2 border-dashed border-wine-600 p-5 text-wine-600">
            <p className="font-bold uppercase tracking-widest mb-2">Entwurf — noch nicht gültig</p>
            <p className="text-sm">
              Dieser Text ist nicht geprüft und nicht freigegeben. Angaben in [eckigen Klammern]
              fehlen noch.
            </p>
          </div>

          <Abschnitt titel="1. Anbieter und Geltung">
            <p>
              Luma Pizza, Inhaber Kadir Kizisar, Warzfeldener Straße 1-3, 90599 Dietenhofen,
              Telefon 0151 24882899, E-Mail info@luma-pizza.de.
            </p>
            <p>Diese Bedingungen gelten für Bestellungen über www.luma-pizza.de. [Geltung auch für telefonische Bestellungen? Ja/Nein]</p>
          </Abschnitt>

          <Abschnitt titel="2. Bestellung und Vertragsschluss">
            <p>
              Du legst Gerichte in den Warenkorb, wählst Lieferung oder Abholung, gibst deine
              Kontaktdaten an und wählst die Zahlungsart. Bis zum Absenden kannst du deine Angaben
              und den Warenkorb ändern.
            </p>
            <p>
              Du sendest die Bestellung mit der Schaltfläche am Ende des Bezahlschritts ab. Danach
              siehst du eine Bestätigungsseite und erhältst eine E-Mail an die angegebene Adresse.
            </p>
            <p>[Zeitpunkt, zu dem der Vertrag zustande kommt, und ob bzw. wie Luma Pizza eine Bestellung ablehnen kann]</p>
            <p>[Speicherung des Vertragstextes und wie der Kunde ihn abrufen kann] [Vertragssprache]</p>
          </Abschnitt>

          <Abschnitt titel="3. Preise und Zahlung">
            <p>
              Es gelten die beim Bestellen angezeigten Preise in Euro. Es sind Endpreise. Die
              Liefergebühr beträgt derzeit {formatEuro(DELIVERY_FEE)}.
            </p>
            <p>
              Zahlungsarten: {VERFUEGBARE_ZAHLARTEN.map(z => z.label).join(', ')}. Bar zahlst du bei
              Lieferung oder Abholung. Online-Zahlungen werden über den Zahlungsdienst Stripe beim
              Bestellen abgewickelt.
            </p>
          </Abschnitt>

          <Abschnitt titel="4. Lieferung und Abholung">
            <p>
              Lieferung nur in folgende Orte: {DELIVERY_AREAS.map(a => `${a.postalCode} ${a.name}`).join(', ')}.
            </p>
            <p>
              Mindestbestellwert bei Lieferung: {formatEuro(MIN_ORDER_DIETENHOFEN)} in PLZ 90599,
              sonst {formatEuro(MIN_ORDER_OTHER)}. Bei Abholung gibt es keinen Mindestbestellwert.
            </p>
            <p>Online bestellbar: Abholung {zeiten[0]}; Lieferung {zeiten[1]}.</p>
            <p>
              Voraussichtliche Dauer: Lieferung {formatEta(DELIVERY_ETA_MINUTES)}, Abholung{' '}
              {formatEta(PICKUP_ETA_MINUTES)}. [Verbindlich oder Richtwert?]
            </p>
            <p>Abholort: Warzfeldener Straße 1-3, 90599 Dietenhofen.</p>
            <p>[Vorgehen, wenn bei Lieferung niemand angetroffen oder eine Abholung nicht wahrgenommen wird]</p>
          </Abschnitt>

          <Abschnitt titel="5. Änderung, Storno und Widerrufsrecht">
            <p>
              Für Speisen, die schnell verderben können, besteht kein gesetzliches Widerrufsrecht
              (§ 312g Abs. 2 Nr. 2 BGB).
            </p>
            <p>[Regelung für Waren, die nicht schnell verderben, z. B. verschlossene Getränke: rechtlich prüfen]</p>
            <p>
              [Ob und bis wann eine Bestellung telefonisch geändert oder storniert werden kann und
              wie bereits gezahltes Geld erstattet wird]
            </p>
          </Abschnitt>

          <Abschnitt titel="6. Alkoholische Getränke">
            <p>
              Alkoholische Getränke werden nicht an Personen abgegeben, die nach dem
              Jugendschutzgesetz (§ 9 JuSchG) dafür zu jung sind.
            </p>
            <p>[Eigene Altersgrenze des Betriebs (Speisekarte kennzeichnet „18+“) und Ausweiskontrolle bei Übergabe]</p>
          </Abschnitt>

          <Abschnitt titel="7. Reklamationen">
            <p>
              Es gelten die gesetzlichen Rechte bei Mängeln. Melde dich bei Problemen bitte
              möglichst bald telefonisch oder per E-Mail. Deine gesetzlichen Rechte werden dadurch
              nicht eingeschränkt.
            </p>
            <p>[Haftungsregelung: nur nach rechtlicher Prüfung ergänzen]</p>
          </Abschnitt>

          <Abschnitt titel="8. Verbraucherstreitbeilegung">
            <p>
              Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </Abschnitt>

          <p className="text-xs text-charcoal-500">Stand: [Datum der Freigabe]</p>
        </article>
      </main>
    </>
  )
}
