/**
 * Heinatellimuse kinnituskiri: Papagoi Keskuse külastusplokk.
 * Ainult kinnitusmeil — teisi kirju ei puutu.
 */

export const PAPAGOI_CENTER_EMAIL_BRAND_COLOR = '#2F6F4E'

export const PAPAGOI_CENTER_EMAIL_TITLE =
  'Sama heina söövad ka Papagoi Keskuse merisead ja küülikud'

export const PAPAGOI_CENTER_EMAIL_TEXT =
  'Tartu külje all Soinastes elab üle 50 papagoi ja ligi 50 merisiga. Kui satute Tartusse, tulge külla – linnu saab käe peale võtta ja merisigu toita.'

export const PAPAGOI_CENTER_EMAIL_LINK_EMOJI = '🦜'
export const PAPAGOI_CENTER_EMAIL_LINK_LABEL = 'Papagoi Keskus'

export const PAPAGOI_CENTER_EMAIL_HREF =
  'https://papagoi.ee/et/broneeri?utm_source=kinnituskiri&utm_medium=email&utm_campaign=papagoi_keskus'

/** Tabelipõhine HTML e-posti klientidele (ilma piltideta), sama pealkirjastiil mis FB-gruppidel. */
export function buildPapagoiCenterInviteHtml(): string {
  const color = PAPAGOI_CENTER_EMAIL_BRAND_COLOR

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin: 24px 0; border: 1px solid ${color}; border-collapse: collapse;">
      <tr>
        <td style="background-color: ${color}; padding: 12px 16px;">
          <p style="margin: 0; color: #ffffff; font-family: Arial, sans-serif; font-size: 16px; font-weight: bold;">
            ${PAPAGOI_CENTER_EMAIL_TITLE}
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding: 16px; font-family: Arial, sans-serif; font-size: 14px; color: #333333; line-height: 1.5;">
          <p style="margin: 0 0 16px 0;">${PAPAGOI_CENTER_EMAIL_TEXT}</p>
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="padding: 0 0 8px 0;">
                <a href="${PAPAGOI_CENTER_EMAIL_HREF}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background-color: ${color}; color: #ffffff; text-decoration: none; padding: 10px 16px; font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; border-radius: 4px;">
                  ${PAPAGOI_CENTER_EMAIL_LINK_EMOJI} ${PAPAGOI_CENTER_EMAIL_LINK_LABEL}
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>`
}

export function buildPapagoiCenterInviteText(): string {
  return `${PAPAGOI_CENTER_EMAIL_TITLE}\n${PAPAGOI_CENTER_EMAIL_TEXT}\n${PAPAGOI_CENTER_EMAIL_LINK_EMOJI} ${PAPAGOI_CENTER_EMAIL_LINK_LABEL}: ${PAPAGOI_CENTER_EMAIL_HREF}`
}
