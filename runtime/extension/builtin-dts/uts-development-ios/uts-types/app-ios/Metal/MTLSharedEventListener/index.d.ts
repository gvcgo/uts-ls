import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Metal from 'Metal';

/**
 * A listener for shareable event notifications.
 */
export class MTLSharedEventListener extends ObjectiveC.NSObject{
    /**
     * Creates a new shareable event listener with a specific dispatch queue.
     */
    constructor();
    /**
     * Creates a new shareable event listener with a specific dispatch queue.
     * @paramLabel dispatchQueue
     */
    constructor(dispatchQueue: Dispatch.DispatchQueue);
    /**
     * The dispatch queue used to dispatch any notifications.
     */
    dispatchQueue: Dispatch.DispatchQueue
}