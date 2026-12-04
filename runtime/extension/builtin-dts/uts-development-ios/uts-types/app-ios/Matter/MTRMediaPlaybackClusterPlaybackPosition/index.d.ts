import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRMediaPlaybackClusterPlaybackPosition extends ObjectiveC.NSObject{
    updatedAt: Foundation.NSNumber
    position: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}