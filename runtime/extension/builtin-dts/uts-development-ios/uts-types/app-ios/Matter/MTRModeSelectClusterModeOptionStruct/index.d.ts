import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class MTRModeSelectClusterModeOptionStruct extends ObjectiveC.NSObject{
    label: Swift.String
    mode: Foundation.NSNumber
    semanticTags: any[]
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}