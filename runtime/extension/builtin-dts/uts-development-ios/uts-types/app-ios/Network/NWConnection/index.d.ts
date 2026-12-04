export * from "./PendingDataTransferReport"
export * from "./DataTransferReport"
export * from "./EstablishmentReport"
export * from "./SendCompletion"
export * from "./ContentContext"
export * from "./State"

import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * A bidirectional data connection between a local endpoint and a remote endpoint.
 */
export class NWConnection{
    /**
     * The description of the connection.
     */
    debugDescription: Swift.String
    /**
     * The current state of the connection.
     */
    state: Network.NWConnection.State
    /**
     * A handler that receives connection state updates.
     */
    stateUpdateHandler: (param0: (Network.NWConnection.State))=> void
    /**
     * The maximum size of a datagram message that can be sent on a connection.
     */
    maximumDatagramSize: Swift.Int
    /**
     * The network path the connection is using.
     */
    currentPath: Network.NWPath
    /**
     * A handler that receives network path updates.
     */
    pathUpdateHandler: (param0: (Network.NWPath))=> void
    /**
     * A handler that receives updates when data can be sent and received.
     */
    viabilityUpdateHandler: (param0: (Swift.Bool))=> void
    /**
     * A handler that receives updates when an alternative network path is preferred over the current path.
     */
    betterPathUpdateHandler: (param0: (Swift.Bool))=> void
    /**
     * The remote endpoint with which the connection was initialized.
     */
    endpoint: Network.NWEndpoint
    /**
     * The parameters with which the connection was initialized.
     */
    parameters: Network.NWParameters
    /**
     * Initializes a new connection to a remote endpoint.
     * @paramLabel to
     * @paramLabel using
     */
    constructor(to: Network.NWEndpoint, using: Network.NWParameters);
    /**
     * Initializes a new connection to a remote endpoint.
     * @paramLabel host
     * @paramLabel port
     * @paramLabel using
     */
    constructor(host: Network.NWEndpoint.Host, port: Network.NWEndpoint.Port, using: Network.NWParameters);
    /**
     * Starts establishing a connection, and sets the queue on which to deliver all connection events.
     * @paramLabel queue
     */
    start(queue: Dispatch.DispatchQueue): void;
    /**
     * The queue on which connection events are delivered.
     */
    queue: Dispatch.DispatchQueue
    /**
     * Cancels the connection and gracefully disconnects any established network protocols.
     */
    cancel(): void;
    /**
     * Cancels the connection and immediately disconnects any established network protocols.
     */
    forceCancel(): void;
    /**
     * Causes the current endpoint to be rejected, allowing the connection to try another resolved address. 
     */
    cancelCurrentEndpoint(): void;
    /**
     * Restarts a connection that is in the waiting state.
     */
    restart(): void;
    /**
     * Schedules a single receive completion handler, with a range indicating how many bytes the handler can receive at one time.
     * @paramLabel minimumIncompleteLength
     * @paramLabel maximumLength
     * @paramLabel completion
     */
    receive(minimumIncompleteLength: Swift.Int, maximumLength: Swift.Int, completion: (param0: [Foundation.Data, Network.NWConnection.ContentContext, Swift.Bool, Network.NWError])=> void): void;
    /**
     * @paramLabel minimumIncompleteLength
     * @paramLabel maximumLength
     * @paramLabel completion
     */
    receiveDiscontiguous(minimumIncompleteLength: Swift.Int, maximumLength: Swift.Int, completion: (param0: [Dispatch.DispatchData, Network.NWConnection.ContentContext, Swift.Bool, Network.NWError])=> void): void;
    /**
     * Schedules a single receive completion handler for a complete message, as opposed to a range of bytes.
     * @paramLabel completion
     */
    receiveMessage(completion: (param0: [Foundation.Data, Network.NWConnection.ContentContext, Swift.Bool, Network.NWError])=> void): void;
    /**
     * @paramLabel completion
     */
    receiveMessageDiscontiguous(completion: (param0: [Dispatch.DispatchData, Network.NWConnection.ContentContext, Swift.Bool, Network.NWError])=> void): void;
    /**
     * Sends data on a connection.
     * @paramLabel content
     * @paramLabel contentContext
     * @paramLabel isComplete
     * @paramLabel completion
     */
    send(content: Foundation.Data, contentContext: Network.NWConnection.ContentContext, isComplete: Swift.Bool, completion: Network.NWConnection.SendCompletion): void;
    /**
     * Sends data on a connection.
     * @paramLabel content
     * @paramLabel contentContext
     * @paramLabel isComplete
     * @paramLabel completion
     */
    send<Content>(content: Content, contentContext: Network.NWConnection.ContentContext, isComplete: Swift.Bool, completion: Network.NWConnection.SendCompletion): void;
    /**
     * Defines a block in which calls to send and receive are processed as a batch to improve performance.
     * @paramLabel _
     */
    batch(param1: (param0: void)=> void): void;
    /**
     * Retrieves the connection-wide metadata for a specific protocol.
     * @paramLabel definition
     */
    metadata(definition: Network.NWProtocolDefinition): Network.NWProtocolMetadata;
    /**
     * Requests a copy of the connection's establishment report once the connection is in the ready state.
     * @paramLabel queue
     * @paramLabel completion
     */
    requestEstablishmentReport(queue: Dispatch.DispatchQueue, completion: (param0: (Network.NWConnection.EstablishmentReport))=> void): void;
    /**
     * Begins a new data transfer report, which can later be collected.
     */
    startDataTransferReport(): Network.NWConnection.PendingDataTransferReport;
    /**
     * Initializes a new connection to a remote endpoint.
     * @paramLabel message
     */
    constructor(message: Network.NWConnectionGroup.Message);
    /**
     * Initializes a new connection to a remote endpoint.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel using
     */
    constructor(from: Network.NWConnectionGroup, to: Network.NWEndpoint, using: Network.NWProtocolOptions);
}