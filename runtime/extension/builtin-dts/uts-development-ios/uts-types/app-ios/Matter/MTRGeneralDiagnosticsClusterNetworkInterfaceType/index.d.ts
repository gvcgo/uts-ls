import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class MTRGeneralDiagnosticsClusterNetworkInterfaceType extends ObjectiveC.NSObject{
    name: Swift.String
    isOperational: Foundation.NSNumber
    offPremiseServicesReachableIPv4: Foundation.NSNumber
    offPremiseServicesReachableIPv6: Foundation.NSNumber
    hardwareAddress: Foundation.Data
    iPv4Addresses: any[]
    iPv6Addresses: any[]
    type: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}