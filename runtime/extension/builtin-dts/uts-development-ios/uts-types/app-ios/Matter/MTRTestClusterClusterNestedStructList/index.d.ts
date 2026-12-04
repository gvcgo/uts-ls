import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRTestClusterClusterNestedStructList extends ObjectiveC.NSObject{
    a: Foundation.NSNumber
    b: Foundation.NSNumber
    c: Matter.MTRTestClusterClusterSimpleStruct
    d: any[]
    e: any[]
    f: any[]
    g: any[]
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}