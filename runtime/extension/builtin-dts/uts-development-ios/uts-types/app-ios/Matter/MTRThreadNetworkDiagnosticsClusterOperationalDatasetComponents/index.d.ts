import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRThreadNetworkDiagnosticsClusterOperationalDatasetComponents extends ObjectiveC.NSObject{
    activeTimestampPresent: Foundation.NSNumber
    pendingTimestampPresent: Foundation.NSNumber
    masterKeyPresent: Foundation.NSNumber
    networkNamePresent: Foundation.NSNumber
    extendedPanIdPresent: Foundation.NSNumber
    meshLocalPrefixPresent: Foundation.NSNumber
    delayPresent: Foundation.NSNumber
    panIdPresent: Foundation.NSNumber
    channelPresent: Foundation.NSNumber
    pskcPresent: Foundation.NSNumber
    securityPolicyPresent: Foundation.NSNumber
    channelMaskPresent: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}