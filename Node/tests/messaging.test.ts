import { NetworkId } from '@ucl-vr/ubiq'

// NetworkIds are exchanged as strings between Node and Unity (for example in
// spawner property keys). Unity formats each half with ToString("x8") and
// parses the whole string as one 64-bit hex number, so the string form must
// keep leading zeros to round-trip.

describe('NetworkId string form', () => {
    test('zero-pads both halves', () => {
        const id = new NetworkId({ a: 0xab, b: 0x1234 })
        expect(id.toString()).toBe('000000ab-00001234')
    })

    test('round-trips through the string constructor', () => {
        const id = new NetworkId({ a: 0x0000000f, b: 0x00f00000 })
        const parsed = new NetworkId(id.toString())
        expect(NetworkId.Compare(parsed, id)).toBe(true)
    })

    test('round-trips random unique ids', () => {
        for (let i = 0; i < 2000; i++) {
            const id = NetworkId.Unique()
            expect(NetworkId.Compare(new NetworkId(id.toString()), id)).toBe(true)
        }
    })
})
