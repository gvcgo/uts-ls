import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRNetworkCommissioningClusterAddOrUpdateWiFiNetworkParams extends ObjectiveC.NSObject{
    ssid: Foundation.Data
    credentials: Foundation.Data
    breadcrumb: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}