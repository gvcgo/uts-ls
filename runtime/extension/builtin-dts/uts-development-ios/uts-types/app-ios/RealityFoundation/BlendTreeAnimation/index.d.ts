import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class BlendTreeAnimation<Value>{
    /**
     * @paramLabel _
     * @paramLabel name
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
    constructor<Value>(param1: RealityFoundation.BlendTreeNode, name: Swift.String, isAdditive: Swift.Bool, bindTarget: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    root: RealityFoundation.BlendTreeNode
    name: Swift.String
    blendLayer: Swift.Int32
    bindTarget: RealityFoundation.BindTarget
    fillMode: RealityFoundation.AnimationFillMode
    isAdditive: Swift.Bool
    trimStart: Swift.Double
    trimEnd: Swift.Double
    trimDuration: Swift.Double
    offset: Swift.Double
    delay: Swift.Double
    speed: Swift.Float
    repeatMode: RealityFoundation.AnimationRepeatMode
    duration: Swift.Double
}