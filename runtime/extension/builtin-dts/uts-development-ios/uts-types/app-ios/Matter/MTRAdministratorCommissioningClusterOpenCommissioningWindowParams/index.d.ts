import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRAdministratorCommissioningClusterOpenCommissioningWindowParams extends ObjectiveC.NSObject{
    commissioningTimeout: Foundation.NSNumber
    pakeVerifier: Foundation.Data
    discriminator: Foundation.NSNumber
    iterations: Foundation.NSNumber
    salt: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}