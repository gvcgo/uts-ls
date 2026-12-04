import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Swift from 'Swift';

/**
 * The base class for all motion-related data objects. 
 */
export class CMLogItem extends ObjectiveC.NSObject{
    /**
     * The time when the logged item is valid.
     */
    timestamp: Swift.Double
    constructor();
}