import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateRequestorClusterAnnounceOtaProviderParams extends ObjectiveC.NSObject{
    providerNodeId: Foundation.NSNumber
    vendorId: Foundation.NSNumber
    announcementReason: Foundation.NSNumber
    metadataForNode: Foundation.Data
    endpoint: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}