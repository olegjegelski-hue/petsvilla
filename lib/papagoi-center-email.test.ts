import { describe, it, expect } from 'vitest'
import {
  PAPAGOI_CENTER_EMAIL_BRAND_COLOR,
  PAPAGOI_CENTER_EMAIL_HREF,
  PAPAGOI_CENTER_EMAIL_LINK_LABEL,
  PAPAGOI_CENTER_EMAIL_TEXT,
  PAPAGOI_CENTER_EMAIL_TITLE,
  buildPapagoiCenterInviteHtml,
  buildPapagoiCenterInviteText,
} from '@/lib/papagoi-center-email'

function visibleText(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

describe('Papagoi Keskuse kinnituskirja plokk', () => {
  it('hoiab lukus pealkirja, teksti ja kinnituskirja UTM-i', () => {
    expect(PAPAGOI_CENTER_EMAIL_BRAND_COLOR).toBe('#2F6F4E')
    expect(PAPAGOI_CENTER_EMAIL_TITLE).toBe(
      'Sama heina söövad ka Papagoi Keskuse merisead ja küülikud'
    )
    expect(PAPAGOI_CENTER_EMAIL_TEXT).toBe(
      'Tartu külje all Soinastes elab üle 50 papagoi ja ligi 50 merisiga. Kui satute Tartusse, tulge külla – linnu saab käe peale võtta ja merisigu toita.'
    )
    expect(PAPAGOI_CENTER_EMAIL_HREF).toBe(
      'https://papagoi.ee/et/broneeri?utm_source=kinnituskiri&utm_medium=email&utm_campaign=papagoi_keskus'
    )
    expect(PAPAGOI_CENTER_EMAIL_HREF).toContain('utm_source=kinnituskiri')
    expect(PAPAGOI_CENTER_EMAIL_HREF).toContain('utm_medium=email')
    expect(PAPAGOI_CENTER_EMAIL_HREF).toContain('utm_campaign=papagoi_keskus')
  })

  it('HTML on tabelipõhine, pealkiri FB-gruppide stiilis, URL ainult href-is', () => {
    const html = buildPapagoiCenterInviteHtml()
    expect(html).toContain('<table role="presentation"')
    expect(html).not.toContain('<img')
    expect(html).toContain(PAPAGOI_CENTER_EMAIL_TITLE)
    expect(html).toContain(PAPAGOI_CENTER_EMAIL_TEXT)
    expect(html).toContain(`href="${PAPAGOI_CENTER_EMAIL_HREF}"`)
    expect(html).toContain(`🦜 ${PAPAGOI_CENTER_EMAIL_LINK_LABEL}`)
    expect(html).toContain(PAPAGOI_CENTER_EMAIL_BRAND_COLOR)
    expect(html).toContain('font-size: 16px; font-weight: bold')

    const visible = visibleText(html)
    expect(visible).toContain(PAPAGOI_CENTER_EMAIL_LINK_LABEL)
    expect(visible).not.toContain(PAPAGOI_CENTER_EMAIL_HREF)
    expect(visible).not.toContain('https://papagoi.ee')
  })

  it('lihttekst näitab täis-URL-i samal kujul nagu FB-gruppide read', () => {
    const text = buildPapagoiCenterInviteText()
    expect(text).toBe(
      `${PAPAGOI_CENTER_EMAIL_TITLE}\n${PAPAGOI_CENTER_EMAIL_TEXT}\n🦜 Papagoi Keskus: ${PAPAGOI_CENTER_EMAIL_HREF}`
    )
  })
})
