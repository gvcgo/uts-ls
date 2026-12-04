import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRNetworkCommissioningClusterReorderNetworkParams extends ObjectiveC.NSObject{
    networkID: Foundation.Data
    networkIndex: Foundation.NSNumber
    breadcrumb: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}