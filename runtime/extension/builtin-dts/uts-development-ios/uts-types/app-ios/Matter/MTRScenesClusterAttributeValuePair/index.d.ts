import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRScenesClusterAttributeValuePair extends ObjectiveC.NSObject{
    attributeId: Foundation.NSNumber
    attributeValue: any[]
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}