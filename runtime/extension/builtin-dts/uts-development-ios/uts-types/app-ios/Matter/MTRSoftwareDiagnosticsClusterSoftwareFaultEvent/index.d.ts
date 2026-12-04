import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRSoftwareDiagnosticsClusterSoftwareFaultEvent extends ObjectiveC.NSObject{
    id: Foundation.NSNumber
    name: Swift.String
    faultRecording: Foundation.Data
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}