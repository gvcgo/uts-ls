import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAAnimationCalculationMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Simple linear calculation between keyframe values.
     */
    static linear: QuartzCore.CAAnimationCalculationMode
    /**
     * Each keyframe value is used in turn, no interpolated values are calculated.
     */
    static discrete: QuartzCore.CAAnimationCalculationMode
    /**
     * Linear keyframe values are interpolated to produce an even pace throughout the animation.
     */
    static paced: QuartzCore.CAAnimationCalculationMode
    /**
     * Smooth spline calculation between keyframe values.
     */
    static cubic: QuartzCore.CAAnimationCalculationMode
    /**
     * Cubic keyframe values are interpolated to produce an even pace throughout the animation.
     */
    static cubicPaced: QuartzCore.CAAnimationCalculationMode
}