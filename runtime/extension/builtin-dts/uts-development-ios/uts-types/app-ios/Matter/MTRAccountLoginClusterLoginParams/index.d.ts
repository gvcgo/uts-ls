import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class MTRAccountLoginClusterLoginParams extends ObjectiveC.NSObject{
    tempAccountIdentifier: Swift.String
    setupPIN: Swift.String
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}