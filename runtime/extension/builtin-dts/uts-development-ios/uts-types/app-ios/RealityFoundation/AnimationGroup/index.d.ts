import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class AnimationGroup{
    group: RealityFoundation.AnimationDefinition[]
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
    /**
     * @paramLabel group
     * @paramLabel name
     * @paramLabel repeatMode
     * @paramLabel fillMode
     * @paramLabel trimStart
     * @paramLabel trimEnd
     * @paramLabel trimDuration
     * @paramLabel offset
     * @paramLabel delay
     * @paramLabel speed
     */
    constructor(group: RealityFoundation.AnimationDefinition[], name: Swift.String, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    group_: RealityFoundation.AnimationDefinition[]
}