import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRTestClusterClusterNestedStruct extends ObjectiveC.NSObject{
    a: Foundation.NSNumber
    b: Foundation.NSNumber
    c: Matter.MTRTestClusterClusterSimpleStruct
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}