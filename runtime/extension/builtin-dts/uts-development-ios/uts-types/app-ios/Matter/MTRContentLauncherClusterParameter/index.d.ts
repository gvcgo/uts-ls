import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRContentLauncherClusterParameter extends ObjectiveC.NSObject{
    type: Foundation.NSNumber
    value: Swift.String
    externalIDList: any[]
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}