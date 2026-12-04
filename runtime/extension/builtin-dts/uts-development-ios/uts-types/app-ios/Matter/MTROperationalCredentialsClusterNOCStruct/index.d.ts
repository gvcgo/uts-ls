import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROperationalCredentialsClusterNOCStruct extends ObjectiveC.NSObject{
    noc: Foundation.Data
    icac: Foundation.Data
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}