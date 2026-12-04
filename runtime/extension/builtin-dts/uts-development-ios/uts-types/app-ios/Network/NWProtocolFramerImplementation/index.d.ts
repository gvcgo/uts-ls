import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * A protocol to which your classes can conform in order to implement a custom framing protocol.
 */
export interface NWProtocolFramerImplementation<NWProtocolFramerImplementation>{
    /**
     * A label defined by your custom protocol for use in debugging.
     */
    /**
     * Initializes your custom framing protocol for use in one connection attempt.
     * @paramLabel framer
     */
    constructor<NWProtocolFramerImplementation>(framer: Network.NWProtocolFramer.Instance);
    /**
     * Requests that your protocol set up its state and begin a handshake, if necessary.
     * @paramLabel framer
     */
    start<NWProtocolFramerImplementation>(framer: Network.NWProtocolFramer.Instance): Network.NWProtocolFramer.StartResult;
    /**
     * Notifies your protocol that new inbound data is available to parse.
     * @paramLabel framer
     */
    handleInput<NWProtocolFramerImplementation>(framer: Network.NWProtocolFramer.Instance): Swift.Int;
    /**
     * Notifies your protocol about a new outbound message.
     * @paramLabel framer
     * @paramLabel message
     * @paramLabel messageLength
     * @paramLabel isComplete
     */
    handleOutput<NWProtocolFramerImplementation>(framer: Network.NWProtocolFramer.Instance, message: Network.NWProtocolFramer.Message, messageLength: Swift.Int, isComplete: Swift.Bool): void;
    /**
     * Delivers a scheduled wakeup event.
     * @paramLabel framer
     */
    wakeup<NWProtocolFramerImplementation>(framer: Network.NWProtocolFramer.Instance): void;
    /**
     * Requests that your protocol send any final messages to close the connection.
     * @paramLabel framer
     */
    stop<NWProtocolFramerImplementation>(framer: Network.NWProtocolFramer.Instance): Swift.Bool;
    /**
     * Indicates that your protocol should clean up all allocations before being deallocated.
     * @paramLabel framer
     */
    cleanup<NWProtocolFramerImplementation>(framer: Network.NWProtocolFramer.Instance): void;
}

export namespace NWProtocolFramerImplementation{
    export var label: Swift.String
}