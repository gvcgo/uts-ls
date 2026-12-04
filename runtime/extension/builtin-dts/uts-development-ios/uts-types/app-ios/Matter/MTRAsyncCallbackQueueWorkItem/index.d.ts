import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as Matter from 'Matter';

export class MTRAsyncCallbackQueueWorkItem extends ObjectiveC.NSObject{
    /**
     * @paramLabel queue
     */
    constructor(queue: Dispatch.DispatchQueue);
    readyHandler: (param0: [any, Swift.Int])=> void
    cancelHandler: (param0: void)=> void
    endWork(): void;
    retryWork(): void;
}