import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRCommissioningParameters extends ObjectiveC.NSObject{
    csrNonce: Foundation.Data
    attestationNonce: Foundation.Data
    wifiSSID: Foundation.Data
    wifiCredentials: Foundation.Data
    threadOperationalDataset: Foundation.Data
    deviceAttestationDelegate: Matter.MTRDeviceAttestationDelegate
    failSafeExpiryTimeoutSecs: Foundation.NSNumber
    constructor();
}