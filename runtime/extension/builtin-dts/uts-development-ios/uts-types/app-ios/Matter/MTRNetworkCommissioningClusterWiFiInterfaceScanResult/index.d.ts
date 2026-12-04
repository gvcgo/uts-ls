import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRNetworkCommissioningClusterWiFiInterfaceScanResult extends ObjectiveC.NSObject{
    security: Foundation.NSNumber
    ssid: Foundation.Data
    bssid: Foundation.Data
    channel: Foundation.NSNumber
    wiFiBand: Foundation.NSNumber
    rssi: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}