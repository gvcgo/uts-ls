import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRNetworkCommissioningClusterThreadInterfaceScanResult extends ObjectiveC.NSObject{
    panId: Foundation.NSNumber
    extendedPanId: Foundation.NSNumber
    networkName: Swift.String
    channel: Foundation.NSNumber
    version: Foundation.NSNumber
    extendedAddress: Foundation.Data
    rssi: Foundation.NSNumber
    lqi: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}