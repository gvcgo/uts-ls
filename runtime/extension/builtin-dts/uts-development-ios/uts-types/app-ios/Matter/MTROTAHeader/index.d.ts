import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTROTAHeader extends ObjectiveC.NSObject{
    vendorID: Foundation.NSNumber
    productID: Foundation.NSNumber
    payloadSize: Foundation.NSNumber
    softwareVersion: Foundation.NSNumber
    softwareVersionString: Swift.String
    releaseNotesURL: Swift.String
    imageDigest: Foundation.Data
    imageDigestType: Matter.MTROTAImageDigestType
    minApplicableVersion: Foundation.NSNumber
    maxApplicableVersion: Foundation.NSNumber
    constructor();
}