import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export interface SynchronizationService<SynchronizationService>{
    /**
     * @paramLabel for
     */
    entity<SynchronizationService>(_for: Swift.UInt64): RealityKit.Entity;
    /**
     * @paramLabel of
     */
    owner<SynchronizationService>(of: RealityKit.Entity): RealityKit.SynchronizationPeerID;
    /**
     * @paramLabel of
     * @paramLabel toPeer
     */
    giveOwnership<SynchronizationService>(of: RealityKit.Entity, toPeer: RealityKit.SynchronizationPeerID): Swift.Bool;
}