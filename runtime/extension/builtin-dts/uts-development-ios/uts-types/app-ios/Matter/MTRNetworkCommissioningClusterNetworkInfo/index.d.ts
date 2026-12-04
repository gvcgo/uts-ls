import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRNetworkCommissioningClusterNetworkInfo extends ObjectiveC.NSObject{
    networkID: Foundation.Data
    connected: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}