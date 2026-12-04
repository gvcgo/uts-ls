import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRContentLauncherClusterDimension extends ObjectiveC.NSObject{
    width: Foundation.NSNumber
    height: Foundation.NSNumber
    metric: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}