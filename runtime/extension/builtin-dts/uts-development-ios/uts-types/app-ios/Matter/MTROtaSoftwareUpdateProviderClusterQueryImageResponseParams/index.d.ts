import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateProviderClusterQueryImageResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    delayedActionTime: Foundation.NSNumber
    imageURI: Swift.String
    softwareVersion: Foundation.NSNumber
    softwareVersionString: Swift.String
    updateToken: Foundation.Data
    userConsentNeeded: Foundation.NSNumber
    metadataForRequestor: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}