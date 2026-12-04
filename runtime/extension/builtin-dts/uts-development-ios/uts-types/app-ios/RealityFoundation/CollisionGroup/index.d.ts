import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class CollisionGroup{
    rawValue: Swift.UInt32
    static default: RealityKit.CollisionGroup
    static sceneUnderstanding: RealityKit.CollisionGroup
    static all: RealityKit.CollisionGroup
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
}