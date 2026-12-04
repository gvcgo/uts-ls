import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * An abstract subclass of 
 for creating animations that manipulate the value of layer properties. 
 */
export class CAPropertyAnimation extends QuartzCore.CAAnimation{
    /**
     * Creates and returns an 
 instance for the specified key path.
     * @paramLabel keyPath
     */
    constructor(keyPath: Swift.String);
    /**
     * Specifies the key path the receiver animates.
     */
    keyPath: Swift.String
    /**
     * Determines if the value specified by the animation is added to the current render tree value to produce the new render tree value.
     */
    isAdditive: Swift.Bool
    /**
     * Determines if the value of the property is the value at the end of the previous repeat cycle, plus the value of the current repeat cycle.
     */
    isCumulative: Swift.Bool
    /**
     * An optional value function that is applied to interpolated values.
     */
    valueFunction: QuartzCore.CAValueFunction
    /**
     * Creates and returns an 
 instance for the specified key path.
     */
    constructor();
}