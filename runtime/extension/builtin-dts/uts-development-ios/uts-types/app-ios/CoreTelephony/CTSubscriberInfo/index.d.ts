import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';

/**
 * An object that provides an array of cellular network subscribers.
 */
export class CTSubscriberInfo extends ObjectiveC.NSObject{
    /**
     * Returns the cellular network subscribers.
     */
    static subscribers(): CoreTelephony.CTSubscriber[];
    /**
     * Returns the cellular network subscribers.
     */
    static subscriber(): CoreTelephony.CTSubscriber;
    constructor();
}