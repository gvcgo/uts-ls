import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateRequestorClusterProviderLocation extends ObjectiveC.NSObject{
    providerNodeID: Foundation.NSNumber
    endpoint: Foundation.NSNumber
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}