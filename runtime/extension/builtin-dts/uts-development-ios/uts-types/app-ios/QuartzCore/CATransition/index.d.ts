import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * An object that provides an animated transition between a layer's states.
 */
export class CATransition extends QuartzCore.CAAnimation{
    /**
     * Specifies the predefined transition type.
     */
    type: QuartzCore.CATransitionType
    /**
     * Specifies an optional subtype that indicates the direction for the predefined motion-based transitions.
     */
    subtype: QuartzCore.CATransitionSubtype
    /**
     * Indicates the start point of the receiver as a fraction of the entire transition.
     */
    startProgress: Swift.Float
    /**
     * Indicates the end point of the receiver as a fraction of the entire transition.
     */
    endProgress: Swift.Float
    constructor();
}