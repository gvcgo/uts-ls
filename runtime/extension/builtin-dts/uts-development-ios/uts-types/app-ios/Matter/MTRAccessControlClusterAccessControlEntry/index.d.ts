import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRAccessControlClusterAccessControlEntry extends ObjectiveC.NSObject{
    privilege: Foundation.NSNumber
    authMode: Foundation.NSNumber
    subjects: any[]
    targets: any[]
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}