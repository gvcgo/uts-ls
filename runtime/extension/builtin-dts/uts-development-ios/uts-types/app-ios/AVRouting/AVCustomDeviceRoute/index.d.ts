import * as ObjectiveC from 'ObjectiveC';
import * as AVRouting from 'AVRouting';
import * as Foundation from 'Foundation';
import * as Network from 'Network';

export class AVCustomDeviceRoute extends ObjectiveC.NSObject{
    networkEndpoint: Network.OS_nw_endpoint
    bluetoothIdentifier: Foundation.UUID
    constructor();
}