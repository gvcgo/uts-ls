import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROperationalCredentialsClusterAddNOCParams extends ObjectiveC.NSObject{
    nocValue: Foundation.Data
    icacValue: Foundation.Data
    ipkValue: Foundation.Data
    caseAdminSubject: Foundation.NSNumber
    adminVendorId: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}