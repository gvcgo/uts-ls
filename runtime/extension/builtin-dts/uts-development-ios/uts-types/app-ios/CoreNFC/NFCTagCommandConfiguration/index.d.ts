import * as ObjectiveC from 'ObjectiveC';
import * as CoreNFC from 'CoreNFC';
import * as Swift from 'Swift';

/**
 * A set of parameters you use to define the configuration of an NFC tag command.
 */
export class NFCTagCommandConfiguration extends ObjectiveC.NSObject{
    /**
     * The maximum number of retries.
     */
    maximumRetries: Swift.Int
    /**
     * The time between retries, in seconds.
     */
    retryInterval: Swift.Double
    constructor();
}