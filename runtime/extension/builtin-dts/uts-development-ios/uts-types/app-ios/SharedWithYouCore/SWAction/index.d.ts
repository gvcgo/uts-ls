import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class SWAction extends ObjectiveC.NSObject{
    uuid: Foundation.UUID
    isComplete: Swift.Bool
    fulfill(): void;
    fail(): void;
    constructor();
}