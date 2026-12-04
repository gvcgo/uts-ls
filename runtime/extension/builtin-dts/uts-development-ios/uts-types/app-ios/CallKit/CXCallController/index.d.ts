import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as CallKit from 'CallKit';

/**
 * A programmatic interface for interacting with and observing calls.
 */
export class CXCallController extends ObjectiveC.NSObject{
    /**
     * Initializes a new call controller with a specified queue, which is used for calling completion blocks.
     */
    constructor();
    /**
     * Initializes a new call controller with a specified queue, which is used for calling completion blocks.
     * @paramLabel queue
     */
    constructor(queue: Dispatch.DispatchQueue);
    /**
     * Returns an observer for active calls.
     */
    callObserver: CallKit.CXCallObserver
    /**
     * Requests that the actions in the specified transaction be asynchronously performed by the telephony provider.
     * @paramLabel _
     * @paramLabel completion
     */
    request(param1: CallKit.CXTransaction, completion: (param0: (Error))=> void): void;
    /**
     * Requests that the actions in the specified transaction be asynchronously performed by the telephony provider.
     * @paramLabel _
     */
    request(param1: CallKit.CXTransaction): void;
    /**
     * Requests that the transaction that contains the specified actions be asynchronously performed by the telephony provider.
     * @paramLabel with
     * @paramLabel completion
     */
    requestTransaction(_with: CallKit.CXAction[], completion: (param0: (Error))=> void): void;
    /**
     * Requests that the transaction that contains the specified actions be asynchronously performed by the telephony provider.
     * @paramLabel with
     */
    requestTransaction(_with: CallKit.CXAction[]): void;
    /**
     * Requests that the transaction that contains the specified actions be asynchronously performed by the telephony provider.
     * @paramLabel with
     * @paramLabel completion
     */
    requestTransaction(_with: CallKit.CXAction, completion: (param0: (Error))=> void): void;
    /**
     * Requests that the transaction that contains the specified actions be asynchronously performed by the telephony provider.
     * @paramLabel with
     */
    requestTransaction(_with: CallKit.CXAction): void;
}