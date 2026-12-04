import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRThreadNetworkDiagnosticsClusterNeighborTable extends ObjectiveC.NSObject{
    extAddress: Foundation.NSNumber
    age: Foundation.NSNumber
    rloc16: Foundation.NSNumber
    linkFrameCounter: Foundation.NSNumber
    mleFrameCounter: Foundation.NSNumber
    lqi: Foundation.NSNumber
    averageRssi: Foundation.NSNumber
    lastRssi: Foundation.NSNumber
    frameErrorRate: Foundation.NSNumber
    messageErrorRate: Foundation.NSNumber
    rxOnWhenIdle: Foundation.NSNumber
    fullThreadDevice: Foundation.NSNumber
    fullNetworkData: Foundation.NSNumber
    isChild: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}