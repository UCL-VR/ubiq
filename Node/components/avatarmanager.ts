import type { Message, NetworkContext, NetworkScene } from '@ucl-vr/ubiq'
import { NetworkId } from '@ucl-vr/ubiq'
import { EventEmitter } from 'events'
import type { RoomClient, RoomPeer } from './roomclient'

// The HeadAndHandsAvatar Component (Unity: Ubiq.HeadAndHandsAvatar) sends the
// head and hand poses of an avatar and the two grip values as a packed struct of
// little-endian floats: head, left hand and right hand (position xyz, rotation
// xyzw each), then left grip and right grip (92 bytes). A NaN position or grip
// marks a value without tracking input.

class Vector3 {
    x: number
    y: number
    z: number

    constructor () {
        this.x = NaN
        this.y = NaN
        this.z = NaN
    }
}

class Quaternion {
    x: number
    y: number
    z: number
    w: number

    constructor () {
        this.x = 0
        this.y = 0
        this.z = 0
        this.w = 0
    }
}

class Pose {
    position: Vector3
    rotation: Quaternion
    constructor () {
        this.position = new Vector3()
        this.rotation = new Quaternion()
    }
}

class HandPose extends Pose {
    grip: number
    constructor () {
        super()
        this.grip = NaN
    }
}

function readPose (buffer: Buffer, offset: number, pose: Pose): void {
    pose.position.x = buffer.readFloatLE(offset + 0)
    pose.position.y = buffer.readFloatLE(offset + 4)
    pose.position.z = buffer.readFloatLE(offset + 8)
    pose.rotation.x = buffer.readFloatLE(offset + 12)
    pose.rotation.y = buffer.readFloatLE(offset + 16)
    pose.rotation.z = buffer.readFloatLE(offset + 20)
    pose.rotation.w = buffer.readFloatLE(offset + 24)
}

export class HeadAndHandsAvatar {
    networkId: NetworkId
    context: NetworkContext
    head: Pose
    left: HandPose
    right: HandPose

    // avatarId is the NetworkId of the Avatar Component. NetworkSpawner gives
    // the i-th INetworkSpawnable of a prefab the id NetworkId.Create(spawnId, i + 1),
    // so for prefabs whose Avatar is the first spawnable (such as the Ubiq
    // example avatars) the avatarId equals the id in the spawn property key.
    constructor (scene: NetworkScene, avatarId: NetworkId) {
        this.networkId = NetworkId.Create(avatarId, 'HeadAndHandsAvatar')
        this.context = scene.register(this)
        this.head = new Pose()
        this.left = new HandPose()
        this.right = new HandPose()
    }

    // Reflects head tracking after the first state update (false before
    // readState() receives a packet). Unity marks head, hand poses, and grips
    // invalid independently with NaN.
    get hasInput (): boolean {
        return !Number.isNaN(this.head.position.x)
    }

    readState (buffer: Buffer): void {
        readPose(buffer, 0, this.head)
        readPose(buffer, 28, this.left)
        readPose(buffer, 56, this.right)
        if (buffer.length >= 92) {
            this.left.grip = buffer.readFloatLE(84)
            this.right.grip = buffer.readFloatLE(88)
        }
    }

    processMessage (m: Message): void {
        this.readState(m.message)
    }
}

// Earlier name of HeadAndHandsAvatar, kept so existing imports keep working.
export const ThreePointTrackedAvatar = HeadAndHandsAvatar

// The AvatarManager detects when Peers have created an Avatar to embody, and
// emit the OnAvatarCreated and OnAvatarDestroyed messages accordingly.
// This class does not actually create an Avatar object, as there is no
// JavaScript equivalent of the Avatar Catalogue.
// If JavaScript clients can predict or interpret the events however, they can
// use them to create and register new Network Components to represent the
// avatars.
// For example, an unmodified Start Here scene will always create an Avatar
// with a HeadAndHandsAvatar Component attached. Above, an example counterpart
// class is included, which can be instantiated to recieve pose updates, using
// the networkId provided in the OnAvatarCreated event, like so:
//
//     avatarmanager.addListener("OnAvatarCreated", avatar => {
//        const avatarState = new HeadAndHandsAvatar(scene, new NetworkId(avatar.networkId));
//     });
//
export class AvatarManager extends EventEmitter {
    avatars: Map<string, string> // Maps networkIds to uuids. In this map the networkIds are expressed as strings.
    prefix: string

    constructor (scene: NetworkScene) {
        super()
        const roomclient = scene.getComponent('RoomClient') as RoomClient
        roomclient.addListener('OnPeerAdded', peer => {
            this.#createOrUpdateAvatar(peer)
        })
        roomclient.addListener('OnPeerUpdated', peer => {
            this.#createOrUpdateAvatar(peer)
        })
        roomclient.addListener('OnPeerRemoved', peer => {
            this.#destroyAvatar(peer)
        })
        this.avatars = new Map()
        this.prefix = 'ubiq.avatars'
    }

    #createOrUpdateAvatar (peer: RoomPeer): void {
        peer.properties.forEach((value, key) => {
            if (key.startsWith(this.prefix)) {
                const networkId = key.slice(this.prefix.length + 1)
                const parameters = JSON.parse(value)
                if (!this.avatars.has(networkId)) {
                    this.avatars.set(networkId, peer.uuid)
                    this.emit('OnAvatarCreated', { networkId, peer, parameters })
                }
            }
        })
    }

    #destroyAvatar (peer: RoomPeer): void {
        const toDelete: string[] = []
        this.avatars.forEach((value, key) => {
            if (value === peer.uuid) {
                toDelete.push(key)
            }
        })
        toDelete.forEach(id => {
            this.avatars.delete(id)
            this.emit('OnAvatarDestroyed', id)
        })
    }
}
