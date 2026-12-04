import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';

export class MTRContentLauncherClusterStyleInformation extends ObjectiveC.NSObject{
    imageUrl: Swift.String
    color: Swift.String
    size: Matter.MTRContentLauncherClusterDimension
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}