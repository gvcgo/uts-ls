import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';

export namespace CharacterControllerComponent{
    export class Collision{
        /**
         * @paramLabel characterEntity
         * @paramLabel hitEntity
         * @paramLabel hitPosition
         * @paramLabel hitNormal
         * @paramLabel moveDirection
         * @paramLabel moveDistance
         */
        constructor(characterEntity: RealityKit.Entity, hitEntity: RealityKit.Entity, hitPosition: Swift.SIMD3<Swift.Float>, hitNormal: Swift.SIMD3<Swift.Float>, moveDirection: Swift.SIMD3<Swift.Float>, moveDistance: Swift.Float);
        characterEntity: RealityKit.Entity
        hitEntity: RealityKit.Entity
        hitPosition: Swift.SIMD3<Swift.Float>
        hitNormal: Swift.SIMD3<Swift.Float>
        moveDirection: Swift.SIMD3<Swift.Float>
        moveDistance: Swift.Float
    }
}