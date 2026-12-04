import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AdSupport from 'AdSupport';

/**
 * The object that contains the advertising identifier.
 */
export class ASIdentifierManager extends ObjectiveC.NSObject{
    /**
     * The shared instance of the identifier manager class.
     */
    static shared(): AdSupport.ASIdentifierManager;
    /**
     * The UUID that is specific to a device.
     */
    advertisingIdentifier: Foundation.UUID
    /**
     * A Boolean value that indicates whether the user has limited ad tracking enabled.
     */
    isAdvertisingTrackingEnabled: Swift.Bool
    constructor();
}