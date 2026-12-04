import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDiagnosticLogsClusterRetrieveLogsRequestParams extends ObjectiveC.NSObject{
    intent: Foundation.NSNumber
    requestedProtocol: Foundation.NSNumber
    transferFileDesignator: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}