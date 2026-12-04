import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';

export class MTRAttributeReport extends ObjectiveC.NSObject{
    path: Matter.MTRAttributePath
    value: any
    error: Error
    constructor();
}