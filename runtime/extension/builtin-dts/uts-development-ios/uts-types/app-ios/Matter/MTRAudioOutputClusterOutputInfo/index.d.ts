import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRAudioOutputClusterOutputInfo extends ObjectiveC.NSObject{
    index: Foundation.NSNumber
    outputType: Foundation.NSNumber
    name: Swift.String
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}