import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAMediaTimingFillMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The receiver remains visible in its final state when the animation is completed.
     */
    static forwards: QuartzCore.CAMediaTimingFillMode
    /**
     * The receiver clamps values before zero to zero when the animation is completed.
     */
    static backwards: QuartzCore.CAMediaTimingFillMode
    /**
     * The receiver clamps values at both ends of the object’s time space
     */
    static both: QuartzCore.CAMediaTimingFillMode
    /**
     * The receiver is removed from the presentation when the animation is completed.
     */
    static removed: QuartzCore.CAMediaTimingFillMode
}