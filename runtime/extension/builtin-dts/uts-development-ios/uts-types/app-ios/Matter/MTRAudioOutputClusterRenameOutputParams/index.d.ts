import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRAudioOutputClusterRenameOutputParams extends ObjectiveC.NSObject{
    index: Foundation.NSNumber
    name: Swift.String
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}