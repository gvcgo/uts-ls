import * as RealityKit from 'RealityKit';
import * as simd from 'simd';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class SampledAnimation<Value>{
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
    tweenMode: RealityFoundation.TweenMode
    frameInterval: Swift.Float
    start: Swift.Double
    end: Swift.Double
    duration: Swift.Double
    /**
     * @paramLabel frames
     * @paramLabel name
     * @paramLabel tweenMode
     * @paramLabel frameInterval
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
    constructor<Value>(frames: Value[], name: Swift.String, tweenMode: RealityFoundation.TweenMode, frameInterval: Swift.Float, isAdditive: Swift.Bool, bindTarget: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    frames: Swift.Float[]
    frames: Swift.Double[]
    frames: Swift.SIMD2<Swift.Float>[]
    frames: Swift.SIMD3<Swift.Float>[]
    frames: Swift.SIMD4<Swift.Float>[]
    frames: simd.simd_quatf[]
    frames: RealityKit.Transform[]
    /**
     * @paramLabel jointNames
     * @paramLabel frames
     * @paramLabel name
     * @paramLabel tweenMode
     * @paramLabel frameInterval
     * @paramLabel isAdditive
     * @paramLabel isScaleAnimated
     * @paramLabel isRotationAnimated
     * @paramLabel isTranslationAnimated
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
    constructor<Value = RealityFoundation.JointTransforms>(jointNames: Swift.String[], frames: Value[], name: Swift.String, tweenMode: RealityFoundation.TweenMode, frameInterval: Swift.Float, isAdditive: Swift.Bool, isScaleAnimated: Swift.Bool, isRotationAnimated: Swift.Bool, isTranslationAnimated: Swift.Bool, bindTarget: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    isScaleAnimated: Swift.Bool
    isRotationAnimated: Swift.Bool
    isTranslationAnimated: Swift.Bool
    frames: RealityFoundation.JointTransforms[]
    jointNames: Swift.String[]
}