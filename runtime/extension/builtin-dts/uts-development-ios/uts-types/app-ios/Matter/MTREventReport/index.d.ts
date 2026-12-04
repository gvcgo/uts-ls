import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTREventReport extends ObjectiveC.NSObject{
    path: Matter.MTREventPath
    eventNumber: Foundation.NSNumber
    priority: Foundation.NSNumber
    timestamp: Foundation.NSNumber
    value: any
    error: Error
    constructor();
}