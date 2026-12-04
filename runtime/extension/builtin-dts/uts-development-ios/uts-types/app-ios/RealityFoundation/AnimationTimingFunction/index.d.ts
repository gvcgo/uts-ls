import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class AnimationTimingFunction{
    static default: RealityKit.AnimationTimingFunction
    static linear: RealityKit.AnimationTimingFunction
    static easeIn: RealityKit.AnimationTimingFunction
    static easeOut: RealityKit.AnimationTimingFunction
    static easeInOut: RealityKit.AnimationTimingFunction
    /**
     * @paramLabel controlPoint1
     * @paramLabel controlPoint2
     */
    static cubicBezier(controlPoint1: Swift.SIMD2<Swift.Float>, controlPoint2: Swift.SIMD2<Swift.Float>): RealityKit.AnimationTimingFunction;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}