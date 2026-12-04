import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export class AnimationView{
    name: Swift.String
    blendLayer: Swift.Int32
    fillMode: RealityFoundation.AnimationFillMode
    bindTarget: RealityFoundation.BindTarget
    trimStart: Swift.Double
    trimEnd: Swift.Double
    trimDuration: Swift.Double
    offset: Swift.Double
    delay: Swift.Double
    speed: Swift.Float
    repeatMode: RealityFoundation.AnimationRepeatMode
    source: RealityFoundation.AnimationDefinition
    duration: Swift.Double
    /**
     * @paramLabel name
     * @paramLabel source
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
    constructor(name: Swift.String, source: RealityFoundation.AnimationDefinition, targetPath: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
    /**
     * @paramLabel source
     * @paramLabel name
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
    constructor(source: RealityFoundation.AnimationDefinition, name: Swift.String, bindTarget: RealityFoundation.BindTarget, blendLayer: Swift.Int32, repeatMode: RealityFoundation.AnimationRepeatMode, fillMode: RealityFoundation.AnimationFillMode, trimStart: Swift.Double, trimEnd: Swift.Double, trimDuration: Swift.Double, offset: Swift.Double, delay: Swift.Double, speed: Swift.Float);
}