import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRNetworkCommissioningClusterScanNetworksResponseParams extends ObjectiveC.NSObject{
    networkingStatus: Foundation.NSNumber
    debugText: Swift.String
    wiFiScanResults: any[]
    threadScanResults: any[]
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}