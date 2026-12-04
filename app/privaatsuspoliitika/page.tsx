
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Metadata } from 'next'
import { Shield, Lock, Eye, Mail, FileText, AlertCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { SHARED_META_PIXEL_PRIVACY_SENTENCE } from '@/lib/hay-trust'
import { VERCEL_ANALYTICS_PRIVACY_SENTENCE } from '@/lib/vercel-analytics'

export const metadata: Metadata = {
  title: 'Privaatsuspoliitika — PetsVilla OÜ',
  description: 'PetsVilla OÜ privaatsuspoliitika ja isikuandmete töötlemise põhimõtted.',
  keywords: ['privaatsus', 'isikuandmed', 'GDPR', 'andmekaitse'],
  alternates: {
    canonical: 'https://petsvilla.ee/privaatsuspoliitika',
  },
  openGraph: {
    title: 'Privaatsuspoliitika — PetsVilla OÜ',
    description: 'PetsVilla OÜ privaatsuspoliitika ja isikuandmete töötlemise põhimõtted.',
    url: 'https://petsvilla.ee/privaatsuspoliitika',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privaatsuspoliitika — PetsVilla OÜ',
    description: 'PetsVilla OÜ privaatsuspoliitika ja isikuandmete töötlemise põhimõtted.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivaatsuspoliitikаPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-b from-[#E3D8CB] via-[#E8DFD3] to-background pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <nav aria-label="Leivapuru" className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center text-[#1F6A4C] hover:text-green-900 font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden />
              Tagasi avalehele
            </Link>
          </nav>
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="page-title mb-4 flex items-center justify-center gap-3">
              <Shield className="w-12 h-12 text-[#C8A93E]" />
              Privaatsuspoliitika
            </h1>
            <p className="text-lg text-gray-600">
              Viimati uuendatud: 22. november 2026
            </p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Section 1 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-[#C8A93E]" />
                  1. Üldsätted
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Käesolev privaatsuspoliitika kehtib PetsVilla OÜ (registrikood: 14980686) veebilehe <strong>petsvilla.ee</strong> kasutamisel.
                  </p>
                  <p>
                    Me kogume ja töötleme teie isikuandmeid kooskõlas Euroopa Liidu üldise andmekaitsemääruse (GDPR) ja Eesti isikuandmete kaitse seadusega.
                  </p>
                  <div>
                    <p><strong>Vastutav töötleja:</strong></p>
                    <p>PetsVilla OÜ</p>
                    <p>Tartu mnt 80, Soinaste, 61709, Tartumaa</p>
                    <p>E-post: service@petsvilla.ee</p>
                    <p>Telefon: +372 512 7938</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Section 2 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                  <Eye className="w-6 h-6 text-[#C8A93E]" />
                  2. Milliseid andmeid me kogume?
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>Me võime koguda järgmisi isikuandmeid:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Kontaktvormid:</strong> nimi, e-posti aadress, telefoninumber, sõnum</li>
                    <li><strong>Tellimused:</strong> nimi, telefon, e-post, tarne aadress, tellimuse detailid</li>
                    <li><strong>Automaatselt kogutavad andmed:</strong> IP-aadress, brauseri tüüp, külastusaeg, lehitsemise käitumine (Google Analytics, Google Ads)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Section 3 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                  <Lock className="w-6 h-6 text-[#C8A93E]" />
                  3. Kuidas me kasutame teie andmeid?
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>Teie isikuandmeid kasutame järgmistel eesmärkidel:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Teie päringutele vastamiseks ja klienditeeninduse pakkumiseks</li>
                    <li>Tellimuste töötlemiseks ja tarneks</li>
                    <li>Veebilehe funktsionaalsuse tagamiseks</li>
                    <li>Statistika ja analüütika eesmärkidel (Google Analytics, Google Ads)</li>
                    <li>Õiguslike kohustuste täitmiseks</li>
                    <li>Tellimusel antud e-posti aadressi ja telefoninumbrit võime kasutada, et näidata teile Facebookis ja Instagramis PetsVilla OÜ ning MTÜ Papagoi Keskuse reklaame. Selleks edastame kontaktid Metale krüpteeritud kujul; Meta kasutab neid ainult kontode sobitamiseks ega anna neid meile ega teistele reklaamijatele. Õiguslik alus on meie õigustatud huvi teavitada endisi kliente oma teenustest.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Section 4 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                  <Mail className="w-6 h-6 text-[#C8A93E]" />
                  4. Andmete jagamine kolmandate osapooltega
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>Me ei müü ega rendi teie isikuandmeid kolmandatele osapooltele. Võime jagada teie andmeid järgmiste teenusepakkujatega:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Notion:</strong> tellimuste ja päringute haldamiseks</li>
                    <li><strong>Google Analytics:</strong> veebilehe külastuste analüüsiks</li>
                    <li><strong>Google Ads:</strong> reklaamikampaaniate tulemuslikkuse mõõtmiseks (heinatellimuse konversioon)</li>
                    <li><strong>SmartPOST:</strong> tarne korraldamiseks (ainult vajalikud andmed)</li>
                    <li><strong>E-posti teenusepakkuja (Alfanet):</strong> e-kirjade saatmiseks</li>
                    <li><strong>Meta Platforms Ireland Ltd:</strong> reklaami sihtimiseks (krüpteeritud e-post ja telefon). Samu kontakte kasutatakse ka MTÜ Papagoi Keskuse reklaamis.</li>
                  </ul>
                  <p className="mt-4">
                    Kõik kolmandad osapooled on kohustatud järgima GDPR-i ja tagama teie andmete turvalisuse.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Section 5 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-[#C8A93E]" />
                  5. Kuidas me kaitseme teie andmeid?
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>Me kasutame mitmeid turvameetmeid teie andmete kaitsmiseks:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>SSL-krüpteerimine (HTTPS)</li>
                    <li>Turvaline andmebaas (Postgres)</li>
                    <li>Ligipääsukontroll (ainult volitatud töötajad)</li>
                    <li>Regulaarsed turvauuendused</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Section 6 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-[#C8A93E]" />
                  6. Teie õigused
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>Teil on järgmised õigused:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Juurdepääsu õigus:</strong> saada koopia oma isikuandmetest</li>
                    <li><strong>Parandamise õigus:</strong> parandada ebaõigeid andmeid</li>
                    <li><strong>Kustutamise õigus:</strong> taotleda oma andmete kustutamist</li>
                    <li><strong>Töötlemise piiramise õigus:</strong> piirata andmete töötlemist</li>
                    <li><strong>Andmete ülekandmise õigus:</strong> saada oma andmed masintöödeldavas formaadis</li>
                    <li><strong>Vastuväite õigus:</strong> esitada vastuväiteid andmete töötlemisele. Kui te ei soovi, et teie kontakti reklaamis kasutataks, kirjutage aadressile <a href="mailto:service@petsvilla.ee" className="text-orange-600 hover:underline">service@petsvilla.ee</a> — eemaldame teie andmed reklaaminimekirjast.</li>
                  </ul>
                  <p className="mt-4">
                    Oma õiguste kasutamiseks võtke meiega ühendust: <a href="mailto:service@petsvilla.ee" className="text-orange-600 hover:underline">service@petsvilla.ee</a>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Section 7 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  7. Küpsised (Cookies)
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Meie veebileht kasutab küpsiseid veebilehe toimimise ja analüütika jaoks. Täpsem info küpsiste kohta on meie <a href="/kupsiste-teadaanne" className="text-orange-600 hover:underline">küpsiste teadaandes</a>.
                  </p>
                  <p>
                    {VERCEL_ANALYTICS_PRIVACY_SENTENCE}
                  </p>
                  <p>
                    {SHARED_META_PIXEL_PRIVACY_SENTENCE}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Section 8 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  8. Muudatused privaatsuspoliitikas
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Me võime aeg-ajalt uuendada käesolevat privaatsuspoliitikat. Muudatustest teavitame teid veebilehel. Soovitame regulaarselt kontrollida seda lehte.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Section 9 */}
            <Card className="border border-[#D7CBBE] bg-[#E3D8CB]/90 shadow-md">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  9. Kontakt
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Kui teil on küsimusi privaatsuspoliitika kohta, võtke meiega ühendust:
                  </p>
                  <div className="bg-[#E8DFD3]/80 p-4 rounded-lg mt-4">
                    <p><strong>PetsVilla OÜ</strong></p>
                    <p>Tartu mnt 80, Soinaste, 61709, Tartumaa</p>
                    <p>E-post: <a href="mailto:service@petsvilla.ee" className="text-orange-600 hover:underline">service@petsvilla.ee</a></p>
                    <p>Telefon: <a href="tel:+3725127938" className="text-orange-600 hover:underline">+372 512 7938</a></p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
