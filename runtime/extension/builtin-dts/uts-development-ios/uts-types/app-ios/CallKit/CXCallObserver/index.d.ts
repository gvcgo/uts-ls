import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as CallKit from 'CallKit';

/**
 * A programmatic interface for an object that manages a list of active calls and observes call changes.
 */
export class CXCallObserver extends ObjectiveC.NSObject{
    /**
     * Returns the active calls of the telephony provider.
     */
    calls: CallKit.CXCall[]
    /**
     * Sets a call observer delegate, specifying an optional queue on which to execute delegate methods.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: CallKit.CXCallObserverDelegate, queue: Dispatch.DispatchQueue): void;
    constructor();
}