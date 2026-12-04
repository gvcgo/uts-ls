import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRSoftwareDiagnosticsClusterThreadMetrics extends ObjectiveC.NSObject{
    id: Foundation.NSNumber
    name: Swift.String
    stackFreeCurrent: Foundation.NSNumber
    stackFreeMinimum: Foundation.NSNumber
    stackSize: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}