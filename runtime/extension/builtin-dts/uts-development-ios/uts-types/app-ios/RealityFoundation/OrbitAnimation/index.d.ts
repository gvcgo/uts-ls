import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class OrbitAnimation{
    name: Swift.String
    blendLayer: Swift.Int32
    bindTarget: RealityFoundation.BindTarget
    fillMode: RealityFoundation.AnimationFillMode
    additive: Swift.Bool
    trimStart: Swift.Double
    trimEnd: Swift.Double
    trimDuration: Swift.Double
    offset: Swift.Double
    delay: Swift.Double
    speed: Swift.Float
    repeatMode: RealityFoundation.AnimationRepeatMode
    duration: Swift.Double
    axis: Swift.SIMD3<Swift.Float>
    startTransform: RealityKit.Transform
    spinClockwise: Swift.Bool
    orientToPath: Swift.Bool
    rotationCount: Swift.Float
    /**
     * @paramLabel name
     * @paramLabel duration
     * @paramLabel axis
     * @paramLabel startTransform
     * @paramLabel spinClockwise
     * @paramLabel orientToPath
     * @paramLabel rotationCount
     * @paramLabel additive
     * @paramLabel targetPath
     * @paramLabel blendLayer
     * @paramLabel repeatMode
     * @paramLabel fillMode
     * @paramLabel trimStart
     * @paramLabel trimEnd
     * @paramLabel trimDuration
     * @paramLabel offset
     * @paramLabel delay
     * @paramLabel speed
     */
    constructor(name: Swift.String, duration: Swift.Double, axis: Swift.SIMD3<Swift.Float>, startTransform: RealityKit.Transform, spinClockwise: Swift.Bool, orientToPath: Swift.Bool, rotationCount: Swift.Float, additive: Swift.Bool, targetPath: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    /**
     * @paramLabel name
     * @paramLabel duration
     * @paramLabel axis
     * @paramLabel startTransform
     * @paramLabel spinClockwise
     * @paramLabel orientToPath
     * @paramLabel rotationCount
     * @paramLabel bindTarget
     * @paramLabel blendLayer
     * @paramLabel repeatMode
     * @paramLabel fillMode
     * @paramLabel isAdditive
     * @paramLabel trimStart
     * @paramLabel trimEnd
     * @paramLabel trimDuration
     * @paramLabel offset
     * @paramLabel delay
     * @paramLabel speed
     */
    constructor(name: Swift.String, duration: Swift.Double, axis: Swift.SIMD3<Swift.Float>, startTransform: RealityKit.Transform, spinClockwise: Swift.Bool, orientToPath: Swift.Bool, rotationCount: Swift.Float, bindTarget: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, isAdditive: Swift.Bool, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
}