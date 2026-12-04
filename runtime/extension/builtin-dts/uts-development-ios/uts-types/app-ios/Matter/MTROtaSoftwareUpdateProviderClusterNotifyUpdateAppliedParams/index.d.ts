import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateProviderClusterNotifyUpdateAppliedParams extends ObjectiveC.NSObject{
    updateToken: Foundation.Data
    softwareVersion: Foundation.NSNumber
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}