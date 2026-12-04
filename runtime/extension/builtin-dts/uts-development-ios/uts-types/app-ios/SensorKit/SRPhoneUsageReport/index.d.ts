import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

/**
 * An object that describes the user’s phone activity over a period of time.
 */
export class SRPhoneUsageReport extends ObjectiveC.NSObject{
    /**
     * The duration that the report spans.
     */
    duration: Swift.Double
    /**
     * The number of calls the user makes.
     */
    totalOutgoingCalls: Swift.Int
    /**
     * The number of calls the user receives.
     */
    totalIncomingCalls: Swift.Int
    /**
     * The user’s number of contacts.
     */
    totalUniqueContacts: Swift.Int
    /**
     * The total duration of all calls.
     */
    totalPhoneCallDuration: Swift.Double
    constructor();
}