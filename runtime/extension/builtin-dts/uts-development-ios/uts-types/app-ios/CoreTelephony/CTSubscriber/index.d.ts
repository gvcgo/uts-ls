import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A cellular network subscriber.
 */
export class CTSubscriber extends ObjectiveC.NSObject{
    /**
     * A data object containing authorization information about the subscriber.
     */
    carrierToken: Foundation.Data
    /**
     * An implementation-defined identifier used to correlate this subscriber with information vended by other APIs.
     */
    identifier: Swift.String
    /**
     * A delegate that receives updates on the subscriber information.
     */
    delegate: CoreTelephony.CTSubscriberDelegate
    constructor();
}