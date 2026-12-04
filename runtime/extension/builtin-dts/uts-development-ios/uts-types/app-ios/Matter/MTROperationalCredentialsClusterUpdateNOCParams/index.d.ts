import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROperationalCredentialsClusterUpdateNOCParams extends ObjectiveC.NSObject{
    nocValue: Foundation.Data
    icacValue: Foundation.Data
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}