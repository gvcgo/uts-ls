import * as ObjectiveC from 'ObjectiveC';
import * as ExposureNotification from 'ExposureNotification';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The key used to generate rolling proximity identifiers.
 */
export class ENTemporaryExposureKey extends ObjectiveC.NSObject{
    /**
     * The temporary exposure key information.
     */
    keyData: Foundation.Data
    /**
     * The length of time that this key is valid.
     */
    rollingPeriod: Swift.UInt32
    /**
     * A number that indicates when a key’s rolling period started.
     */
    rollingStartNumber: Swift.UInt32
    /**
     * The risk of transmission associated with the person a key came from.
     */
    transmissionRiskLevel: Swift.UInt8
    constructor();
}