import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

/**
 * An object that describes the user’s Messages app activity over a period of time.
 */
export class SRMessagesUsageReport extends ObjectiveC.NSObject{
    /**
     * The duration that the report spans.
     */
    duration: Swift.Double
    /**
     * The number of messages the user sends.
     */
    totalOutgoingMessages: Swift.Int
    /**
     * The number of messages the user receives.
     */
    totalIncomingMessages: Swift.Int
    /**
     * The user’s number of contacts.
     */
    totalUniqueContacts: Swift.Int
    constructor();
}