import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAMediaTimingFunctionName{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Linear pacing, which causes an animation to occur evenly over its duration.
     */
    static linear: QuartzCore.CAMediaTimingFunctionName
    /**
     * Ease-in pacing, which causes an animation to begin slowly and then speed up as it progresses.
     */
    static easeIn: QuartzCore.CAMediaTimingFunctionName
    /**
     * Ease-out pacing, which causes an animation to begin quickly and then slow as it progresses.
     */
    static easeOut: QuartzCore.CAMediaTimingFunctionName
    /**
     * Ease-in-ease-out pacing, which causes an animation to begin slowly, accelerate through the middle of its duration, and then slow again before completing.
     */
    static easeInEaseOut: QuartzCore.CAMediaTimingFunctionName
    /**
     * The system default timing function. Use this function to ensure that the timing of your animations matches that of most system animations.
     */
    static default: QuartzCore.CAMediaTimingFunctionName
}