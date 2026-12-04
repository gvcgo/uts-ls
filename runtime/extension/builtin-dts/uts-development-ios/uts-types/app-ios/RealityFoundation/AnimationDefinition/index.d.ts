import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export interface AnimationDefinition{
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
    duration: Swift.Double
    /**
     * @paramLabel start
     * @paramLabel end
     * @paramLabel duration
     */
    trimmed<AnimationDefinition>(start: Swift.Double, end: Swift.Double, duration: Swift.Double): AnimationDefinition;
    /**
     * @paramLabel count
     */
    repeated<AnimationDefinition>(count: Swift.Double): AnimationDefinition;
    /**
     * @paramLabel count
     */
    repeated<AnimationDefinition>(count: Swift.Int): AnimationDefinition;
    repeatingForever<AnimationDefinition>(): AnimationDefinition;
}