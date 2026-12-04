import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRNetworkCommissioningClusterConnectNetworkResponseParams extends ObjectiveC.NSObject{
    networkingStatus: Foundation.NSNumber
    debugText: Swift.String
    errorValue: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}