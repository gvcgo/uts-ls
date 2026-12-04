import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRWiFiNetworkDiagnosticsClusterConnectionStatusEvent extends ObjectiveC.NSObject{
    connectionStatus: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}