import { plzOrt } from '../lib/resend'
import { DELIVERY_AREAS } from '../lib/postal-codes'

describe('plzOrt', () => {
  it('nimmt den Ort aus dem Liefergebiet', () => {
    for (const a of DELIVERY_AREAS) expect(plzOrt(a.postalCode)).toBe(`${a.postalCode} ${a.name}`)
  })
  it('erfindet bei unbekannter PLZ keinen Ort', () => {
    expect(plzOrt('99999')).toBe('99999')
    expect(plzOrt(null)).toBe('')
  })
})
