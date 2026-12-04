import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CATransitionSubtype{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The transition begins at the right side of the layer.
     */
    static fromRight: QuartzCore.CATransitionSubtype
    /**
     * The transition begins at the left side of the layer.
     */
    static fromLeft: QuartzCore.CATransitionSubtype
    /**
     * The transition begins at the top of the layer.
     */
    static fromTop: QuartzCore.CATransitionSubtype
    /**
     * The transition begins at the bottom of the layer.
     */
    static fromBottom: QuartzCore.CATransitionSubtype
}