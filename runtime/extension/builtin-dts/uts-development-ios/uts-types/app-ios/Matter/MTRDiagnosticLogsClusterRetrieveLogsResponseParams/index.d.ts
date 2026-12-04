import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDiagnosticLogsClusterRetrieveLogsResponseParams extends ObjectiveC.NSObject{
    status: Foundation.NSNumber
    content: Foundation.Data
    timeStamp: Foundation.NSNumber
    timeSinceBoot: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}