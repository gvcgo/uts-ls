import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object you use to recreate a shareable event.
 */
export class MTLSharedEventHandle extends ObjectiveC.NSObject{
    /**
     * A string that identifies the shareable event.
     */
    label: Swift.String
    constructor();
}