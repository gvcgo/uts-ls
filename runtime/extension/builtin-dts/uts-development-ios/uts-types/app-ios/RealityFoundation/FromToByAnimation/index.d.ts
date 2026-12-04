import * as simd from 'simd';
import * as RealityKit from 'RealityKit';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class FromToByAnimation<Value>{
    name: Swift.String
    blendLayer: Swift.Int32
    bindTarget: RealityFoundation.BindTarget
    fillMode: RealityFoundation.AnimationFillMode
    isAdditive: Swift.Bool
    timing: RealityKit.AnimationTimingFunction
    trimStart: Swift.Double
    trimEnd: Swift.Double
    trimDuration: Swift.Double
    offset: Swift.Double
    delay: Swift.Double
    speed: Swift.Float
    repeatMode: RealityFoundation.AnimationRepeatMode
    duration: Swift.Double
    /**
     * @paramLabel name
     * @paramLabel from
     * @paramLabel to
     * @paramLabel by
     * @paramLabel duration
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
    constructor<Value>(name: Swift.String, from: Value, to: Value, by: Value, duration: Swift.Double, additive: Swift.Bool, targetPath: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    /**
     * @paramLabel name
     * @paramLabel from
     * @paramLabel to
     * @paramLabel by
     * @paramLabel duration
     * @paramLabel timing
     * @paramLabel isAdditive
     * @paramLabel bindTarget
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
    constructor<Value>(name: Swift.String, from: Value, to: Value, by: Value, duration: Swift.Double, timing: RealityKit.AnimationTimingFunction, isAdditive: Swift.Bool, bindTarget: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    fromValue: Swift.Float
    toValue: Swift.Float
    byValue: Swift.Float
    fromValue: Swift.Double
    toValue: Swift.Double
    byValue: Swift.Double
    fromValue: Swift.SIMD2<Swift.Float>
    toValue: Swift.SIMD2<Swift.Float>
    byValue: Swift.SIMD2<Swift.Float>
    fromValue: Swift.SIMD3<Swift.Float>
    toValue: Swift.SIMD3<Swift.Float>
    byValue: Swift.SIMD3<Swift.Float>
    fromValue: Swift.SIMD4<Swift.Float>
    toValue: Swift.SIMD4<Swift.Float>
    byValue: Swift.SIMD4<Swift.Float>
    fromValue: simd.simd_quatf
    toValue: simd.simd_quatf
    byValue: simd.simd_quatf
    fromValue: RealityKit.Transform
    toValue: RealityKit.Transform
    byValue: RealityKit.Transform
    jointNames: Swift.String[]
    fromValue: RealityFoundation.JointTransforms
    toValue: RealityFoundation.JointTransforms
    byValue: RealityFoundation.JointTransforms
    isScaleAnimated: Swift.Bool
    isRotationAnimated: Swift.Bool
    isTranslationAnimated: Swift.Bool
    /**
     * @paramLabel jointNames
     * @paramLabel name
     * @paramLabel isScaleAnimated
     * @paramLabel isRotationAnimated
     * @paramLabel isTranslationAnimated
     * @paramLabel from
     * @paramLabel to
     * @paramLabel by
     * @paramLabel duration
     * @paramLabel timing
     * @paramLabel isAdditive
     * @paramLabel bindTarget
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
    constructor<Value = RealityFoundation.JointTransforms>(jointNames: Swift.String[], name: Swift.String, isScaleAnimated: Swift.Bool, isRotationAnimated: Swift.Bool, isTranslationAnimated: Swift.Bool, from: Value, to: Value, by: Value, duration: Swift.Double, timing: RealityKit.AnimationTimingFunction, isAdditive: Swift.Bool, bindTarget: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
}