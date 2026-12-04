import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';

/**
 * The floor of a building on which the user's device is located. 
 */
export class CLFloor extends ObjectiveC.NSObject{
    /**
     * The logical floor of the building.
     */
    level: Swift.Int
    constructor();
}