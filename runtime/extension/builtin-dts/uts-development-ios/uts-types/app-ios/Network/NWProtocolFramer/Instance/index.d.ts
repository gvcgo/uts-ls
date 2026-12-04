export * from "./WakeupTime"

import * as Foundation from 'Foundation';
import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWProtocolFramer{
    /**
     * An object that represents a single instance of your custom protocol running in a connection.
     */
    export class Instance{
        /**
         * The description of the connection in which your protocol is running.
         */
        debugDescription: Swift.String
        /**
         * Indicates to a connection that your protocol's handshake is complete.
         */
        markReady(): void;
        /**
         * Indicates to a connection that your protocol has encountered an error, or has gracefully closed.
         * @paramLabel error
         */
        markFailed(error: Network.NWError): void;
        /**
         * Examines the content of input data while in your input handler.
         * @paramLabel minimumIncompleteLength
         * @paramLabel maximumLength
         * @paramLabel parse
         */
        parseInput(minimumIncompleteLength: Swift.Int, maximumLength: Swift.Int, parse: (param0: [Swift.UnsafeMutableRawBufferPointer, Swift.Bool])=> Swift.Int): Swift.Bool;
        /**
         * Delivers an inbound message containing arbitrary data from your protocol to the application.
         * @paramLabel data
         * @paramLabel message
         * @paramLabel isComplete
         */
        deliverInput(data: Foundation.Data, message: Network.NWProtocolFramer.Message, isComplete: Swift.Bool): void;
        /**
         * Delivers an inbound message containing a specific number of next received bytes.
         * @paramLabel length
         * @paramLabel message
         * @paramLabel isComplete
         */
        deliverInputNoCopy(length: Swift.Int, message: Network.NWProtocolFramer.Message, isComplete: Swift.Bool): Swift.Bool;
        /**
         * Indicates that your protocol no longer needs to handle input data.
         */
        passThroughInput(): void;
        /**
         * Examines the content of output data while inside your output handler.
         * @paramLabel minimumIncompleteLength
         * @paramLabel maximumLength
         * @paramLabel parse
         */
        parseOutput(minimumIncompleteLength: Swift.Int, maximumLength: Swift.Int, parse: (param0: [Swift.UnsafeMutableRawBufferPointer, Swift.Bool])=> Swift.Int): Swift.Bool;
        /**
         * Sends arbitrary output data from your protocol to the next protocol.
         * @paramLabel data
         */
        writeOutput(data: Foundation.Data): void;
        /**
         * Sends arbitrary output data from your protocol to the next protocol.
         * @paramLabel data
         */
        writeOutput<Output>(data: Output): void;
        /**
         * Sends a specific number of bytes from a message while inside your output handler.
         * @paramLabel length
         */
        writeOutputNoCopy(length: Swift.Int): void;
        /**
         * Indicates that your protocol no longer needs to handle output data.
         */
        passThroughOutput(): void;
        /**
         * Requests that 
 be called on your protocol at a specific time in the future.
         * @paramLabel wakeupTime
         */
        scheduleWakeup(wakeupTime: Network.NWProtocolFramer.Instance.WakeupTime): void;
        /**
         * Requests that a block be executed on the connection's internal scheduling context.
         * @paramLabel execute
         */
        async(execute: (param0: void)=> void): void;
        /**
         * The remote endpoint of the connection in which your protocol is running.
         */
        remote: Network.NWEndpoint
        /**
         * The local endpoint of the connection in which your protocol is running.
         */
        local: Network.NWEndpoint
        /**
         * The parameters of the connection in which your protocol is running.
         */
        parameters: Network.NWParameters
        options: Network.NWProtocolFramer.Options
        /**
         * Dynamically adds another protocol that will run above your protocol after your protocol calls 
.
         * @paramLabel options
         */
        prependApplicationProtocol(options: Network.NWProtocolOptions): void;
    }
}