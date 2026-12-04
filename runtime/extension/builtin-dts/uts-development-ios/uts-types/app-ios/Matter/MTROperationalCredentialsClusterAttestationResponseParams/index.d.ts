import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROperationalCredentialsClusterAttestationResponseParams extends ObjectiveC.NSObject{
    attestationElements: Foundation.Data
    signature: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}