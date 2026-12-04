import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * An object that provides basic, single-keyframe animation capabilities for a layer property. 
 */
export class CABasicAnimation extends QuartzCore.CAPropertyAnimation{
    /**
     * Defines the value the receiver uses to start interpolation.
     */
    fromValue: any
    /**
     * Defines the value the receiver uses to end interpolation.
     */
    toValue: any
    /**
     * Defines the value the receiver uses to perform relative interpolation.
     */
    byValue: any
    /**
     * @paramLabel keyPath
     */
    constructor(keyPath: Swift.String);
    constructor();
}