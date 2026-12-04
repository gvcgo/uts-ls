import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRSetupPayload extends ObjectiveC.NSObject{
    version: Foundation.NSNumber
    vendorID: Foundation.NSNumber
    productID: Foundation.NSNumber
    commissioningFlow: Matter.MTRCommissioningFlow
    rendezvousInformation: Foundation.NSNumber
    discriminator: Foundation.NSNumber
    hasShortDiscriminator: Swift.Bool
    setUpPINCode: Foundation.NSNumber
    serialNumber: Swift.String
    getAllOptionalVendorData(): Matter.MTROptionalQRCodeInfo[];
    static generateRandomPIN(): Swift.Int;
    manualEntryCode(): Swift.String;
    constructor();
}