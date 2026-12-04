export * from "./ServiceRegistrationChange"
export * from "./State"
export * from "./Service"

import * as Dispatch from 'Dispatch';
import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * An object you use to listen for incoming network connections.
 */
export class NWListener{
    /**
     * The description of the listener.
     */
    debugDescription: Swift.String
    /**
     * A handler that receives inbound connections.
     */
    newConnectionHandler: (param0: (Network.NWConnection))=> void
    newConnectionGroupHandler: (param0: (Network.NWConnectionGroup))=> void
    state: Network.NWListener.State
    /**
     * A handler that receives listener state updates.
     */
    stateUpdateHandler: (param0: (Network.NWListener.State))=> void
    /**
     * The parameters used to initialize the listener.
     */
    parameters: Network.NWParameters
    /**
     * A Bonjour service that advertises the listener on the local network.
     */
    service: Network.NWListener.Service
    /**
     * A static value to indicate that inbound connections should not be limited.
     */
    static InfiniteConnectionLimit: Swift.Int
    /**
     * The remaining number of inbound connections to deliver before rejecting connections.
     */
    newConnectionLimit: Swift.Int
    /**
     * The port on which the listener can accept connections.
     */
    port: Network.NWEndpoint.Port
    /**
     * A handler that receives updates for the service endpoint being advertised.
     */
    serviceRegistrationUpdateHandler: (param0: (Network.NWListener.ServiceRegistrationChange))=> void
    /**
     * Initializes a network listener, with an optional local port.
     * @paramLabel using
     * @paramLabel on
     */
    constructor(using: Network.NWParameters, on: Network.NWEndpoint.Port);
    /**
     * Initializes a network listener, with an optional local port.
     * @paramLabel applicationService
     * @paramLabel using
     */
    constructor(applicationService: Swift.String, using: Network.NWParameters);
    /**
     * Initializes a network listener, with an optional local port.
     * @paramLabel service
     * @paramLabel using
     */
    constructor(service: Network.NWListener.Service, using: Network.NWParameters);
    /**
     * Registers for listening, and sets the queue on which all listener events are delivered.
     * @paramLabel queue
     */
    start(queue: Dispatch.DispatchQueue): void;
    /**
     * The queue on which listener events are delivered.
     */
    queue: Dispatch.DispatchQueue
    /**
     * Stops listening for inbound connections.
     */
    cancel(): void;
}