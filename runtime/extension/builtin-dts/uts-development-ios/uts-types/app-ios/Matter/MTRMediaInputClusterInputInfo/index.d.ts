import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRMediaInputClusterInputInfo extends ObjectiveC.NSObject{
    index: Foundation.NSNumber
    inputType: Foundation.NSNumber
    name: Swift.String
    descriptionString: Swift.String
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}