import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';

/**
 * An object that allows multiple animations to be grouped and run concurrently. 
 */
export class CAAnimationGroup extends QuartzCore.CAAnimation{
    /**
     * An array of 
 objects to be evaluated in the time space of the receiver.
     */
    animations: QuartzCore.CAAnimation[]
    constructor();
}