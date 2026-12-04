import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Matter from 'Matter';

export class MTRAsyncCallbackWorkQueue extends ObjectiveC.NSObject{
    /**
     * @paramLabel context
     * @paramLabel queue
     */
    constructor(context: any, queue: Dispatch.DispatchQueue);
    invalidate(): void;
    /**
     * @paramLabel _
     */
    enqueue(param1: Matter.MTRAsyncCallbackQueueWorkItem): void;
}