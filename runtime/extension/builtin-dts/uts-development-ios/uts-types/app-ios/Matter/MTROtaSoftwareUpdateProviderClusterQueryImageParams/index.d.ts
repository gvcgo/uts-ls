import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateProviderClusterQueryImageParams extends ObjectiveC.NSObject{
    vendorId: Foundation.NSNumber
    productId: Foundation.NSNumber
    softwareVersion: Foundation.NSNumber
    protocolsSupported: any[]
    hardwareVersion: Foundation.NSNumber
    location: Swift.String
    requestorCanConsent: Foundation.NSNumber
    metadataForProvider: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}