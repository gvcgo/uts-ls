import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * The base class for encapsulating user interaction with a Smart Card reader.
 */
export class TKSmartCardUserInteraction extends ObjectiveC.NSObject{
    /**
     * The delegate for observing events that occur during the user interaction.
     */
    delegate: CryptoTokenKit.TKSmartCardUserInteractionDelegate
    /**
     * The timeout, in seconds, for initial interaction. If set to 
, the reader-defined default timeout is used. 
 by default.
     */
    initialTimeout: Swift.Double
    /**
     * The timeout, in seconds, after the first key stroke. If set to 
, the reader-defined default timeout is used. 
 by default.
     */
    interactionTimeout: Swift.Double
    /**
     * Runs the user interaction and asynchronously receives a reply.
     * @paramLabel reply
     */
    run(reply: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Runs the user interaction and asynchronously receives a reply.
     */
    run(): Swift.Bool;
    /**
     * Attempts to cancel an interaction started by calling 
. For certain interactions, cancellation may not be available.
     */
    cancel(): Swift.Bool;
    constructor();
}