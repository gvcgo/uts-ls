import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class CollisionFilter{
    static default: RealityKit.CollisionFilter
    static sensor: RealityKit.CollisionFilter
    group: RealityKit.CollisionGroup
    mask: RealityKit.CollisionGroup
    /**
     * @paramLabel group
     * @paramLabel mask
     */
    constructor(group: RealityKit.CollisionGroup, mask: RealityKit.CollisionGroup);
}