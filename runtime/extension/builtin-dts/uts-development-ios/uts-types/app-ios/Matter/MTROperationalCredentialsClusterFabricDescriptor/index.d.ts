import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTROperationalCredentialsClusterFabricDescriptor extends ObjectiveC.NSObject{
    rootPublicKey: Foundation.Data
    vendorId: Foundation.NSNumber
    fabricId: Foundation.NSNumber
    nodeId: Foundation.NSNumber
    label: Swift.String
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}