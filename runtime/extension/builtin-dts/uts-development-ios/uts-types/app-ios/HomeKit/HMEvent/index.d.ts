import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The abstract base class for a HomeKit event.
 */
export class HMEvent extends ObjectiveC.NSObject{
    /**
     * A unique identifier for the event.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * A Boolean value indicating whether the event can be added to an event trigger on the specified home.
     * @paramLabel for
     */
    static isSupported(_for: HomeKit.HMHome): Swift.Bool;
    constructor();
}