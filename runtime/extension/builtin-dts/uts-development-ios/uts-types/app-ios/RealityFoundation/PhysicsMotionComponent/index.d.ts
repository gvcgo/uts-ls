import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class PhysicsMotionComponent{
    linearVelocity: Swift.SIMD3<Swift.Float>
    angularVelocity: Swift.SIMD3<Swift.Float>
    constructor();
    /**
     * @paramLabel linearVelocity
     * @paramLabel angularVelocity
     */
    constructor(linearVelocity: Swift.SIMD3<Swift.Float>, angularVelocity: Swift.SIMD3<Swift.Float>);
}