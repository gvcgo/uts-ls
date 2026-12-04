export * from "./Message"
export * from "./State"

import * as Dispatch from 'Dispatch';
import * as Foundation from 'Foundation';
import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * An object you use to communicate with a group of endpoints, such as an IP multicast group on a local network.
 */
export class NWConnectionGroup{
    /**
     * The description of the connection group.
     */
    debugDescription: Swift.String
    /**
     * The current state of the connection group.
     */
    state: Network.NWConnectionGroup.State
    /**
     * A handler that receives connection group state updates.
     */
    stateUpdateHandler: (param0: (Network.NWConnectionGroup.State))=> void
    /**
     * @paramLabel definition
     */
    metadata(definition: Network.NWProtocolDefinition): Network.NWProtocolMetadata;
    /**
     * Sets a handler that receives inbound messages from members of the group.
     * @paramLabel maximumMessageSize
     * @paramLabel rejectOversizedMessages
     * @paramLabel handler
     */
    setReceiveHandler(maximumMessageSize: Swift.Int, rejectOversizedMessages: Swift.Bool, handler: (param0: [Network.NWConnectionGroup.Message, Foundation.Data, Swift.Bool])=> void): void;
    /**
     * Sends data to the entire group, or to a specific member of the group.
     * @paramLabel content
     * @paramLabel to
     * @paramLabel message
     * @paramLabel completion
     */
    send(content: Foundation.Data, to: Network.NWEndpoint, message: Network.NWConnectionGroup.Message, completion: (param0: (Network.NWError))=> void): void;
    newConnectionHandler: (param0: (Network.NWConnection))=> void
    /**
     * @paramLabel connectionTo
     * @paramLabel using
     */
    extract(connectionTo: Network.NWEndpoint, using: Network.NWProtocolOptions): Network.NWConnection;
    /**
     * @paramLabel connection
     */
    reinsert(connection: Network.NWConnection): Swift.Bool;
    /**
     * The descriptor of the group you use to initialize the connection group.
     */
    descriptor: Network.NWGroupDescriptor
    /**
     * The parameters with which you initialize the connection group.
     */
    parameters: Network.NWParameters
    /**
     * Initializes a new connection group with a group identifier.
     * @paramLabel with
     * @paramLabel using
     */
    constructor(_with: Network.NWGroupDescriptor, using: Network.NWParameters);
    /**
     * Joins the group, registers to receive messages, and sets the queue on you handle group events.
     * @paramLabel queue
     */
    start(queue: Dispatch.DispatchQueue): void;
    /**
     * The queue on which you handle group events.
     */
    queue: Dispatch.DispatchQueue
    /**
     * Cancels the connection group object and leaves the network group.
     */
    cancel(): void;
}