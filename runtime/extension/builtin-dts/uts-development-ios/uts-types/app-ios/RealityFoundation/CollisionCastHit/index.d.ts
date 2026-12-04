import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class CollisionCastHit{
    entity: RealityKit.Entity
    position: Swift.SIMD3<Swift.Float>
    normal: Swift.SIMD3<Swift.Float>
    distance: Swift.Float
}