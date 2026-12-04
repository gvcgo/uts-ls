import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRSubscribeParams extends Matter.MTRReadParams{
    keepPreviousSubscriptions: Foundation.NSNumber
    autoResubscribe: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}