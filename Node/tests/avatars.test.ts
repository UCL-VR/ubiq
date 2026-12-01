import { HeadAndHandsAvatar, ThreePointTrackedAvatar } from 'components'
import { NetworkId, NetworkScene } from '@ucl-vr/ubiq'

// HeadAndHandsAvatar must listen on the id Unity's HeadAndHandsAvatar sends to
// and decode its 92-byte state (three poses and two grips).

function state (values: number[]): Buffer {
    const buffer = Buffer.alloc(values.length * 4)
    values.forEach((v, i) => buffer.writeFloatLE(v, i * 4))
    return buffer
}

describe('HeadAndHandsAvatar', () => {
    test('uses the HeadAndHandsAvatar service id under the avatar id', () => {
        const avatarId = new NetworkId('12345678-9abcdef0')
        const avatar = new HeadAndHandsAvatar(new NetworkScene(), avatarId)
        expect(NetworkId.Compare(avatar.networkId, NetworkId.Create(avatarId, 'HeadAndHandsAvatar'))).toBe(true)
        // Same value as Unity's NetworkId.Create(avatarId, "HeadAndHandsAvatar").ToString()
        expect(avatar.networkId.a.toString(16).padStart(8, '0')).toBe('765dc000')
        expect(avatar.networkId.b.toString(16).padStart(8, '0')).toBe('df73b800')
    })

    test('decodes poses and grips', () => {
        const avatar = new HeadAndHandsAvatar(new NetworkScene(), new NetworkId(1))
        avatar.readState(state([
            0, 1.6, 1, 0, 1, 0, 0, // head
            -0.2, 0.9, 1, 0, 0, 0, 1, // left hand
            0.2, 0.9, 1, 0, 0, 0, 1, // right hand
            0.25, 0.75 // grips
        ]))
        expect(avatar.hasInput).toBe(true)
        expect(avatar.head.position.y).toBeCloseTo(1.6)
        expect(avatar.head.rotation.y).toBeCloseTo(1)
        expect(avatar.left.position.x).toBeCloseTo(-0.2)
        expect(avatar.right.position.x).toBeCloseTo(0.2)
        expect(avatar.left.grip).toBeCloseTo(0.25)
        expect(avatar.right.grip).toBeCloseTo(0.75)
    })

    test('reports missing input when the head position is NaN', () => {
        const avatar = new HeadAndHandsAvatar(new NetworkScene(), new NetworkId(2))
        avatar.readState(state([NaN, 0, 0, 0, 0, 0, 1, ...new Array<number>(16).fill(0)]))
        expect(avatar.hasInput).toBe(false)
    })

    test('reports no input before the first state update', () => {
        const avatar = new HeadAndHandsAvatar(new NetworkScene(), new NetworkId(3))
        expect(avatar.hasInput).toBe(false)
        expect(Number.isNaN(avatar.head.position.x)).toBe(true)
        expect(Number.isNaN(avatar.left.position.x)).toBe(true)
        expect(Number.isNaN(avatar.right.position.x)).toBe(true)
        expect(Number.isNaN(avatar.left.grip)).toBe(true)
        expect(Number.isNaN(avatar.right.grip)).toBe(true)
    })

    test('keeps the earlier export name', () => {
        expect(ThreePointTrackedAvatar).toBe(HeadAndHandsAvatar)
    })
})
