import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateRequestorClusterVersionAppliedEvent extends ObjectiveC.NSObject{
    softwareVersion: Foundation.NSNumber
    productID: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}