import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRThreadNetworkDiagnosticsClusterRouteTable extends ObjectiveC.NSObject{
    extAddress: Foundation.NSNumber
    rloc16: Foundation.NSNumber
    routerId: Foundation.NSNumber
    nextHop: Foundation.NSNumber
    pathCost: Foundation.NSNumber
    lqiIn: Foundation.NSNumber
    lqiOut: Foundation.NSNumber
    age: Foundation.NSNumber
    allocated: Foundation.NSNumber
    linkEstablished: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}