import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRGeneralCommissioningClusterBasicCommissioningInfo extends ObjectiveC.NSObject{
    failSafeExpiryLengthSeconds: Foundation.NSNumber
    maxCumulativeFailsafeSeconds: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}