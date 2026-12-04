import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to manage a UDP session to a network endpoint.
 */
export class NWUDPSession extends ObjectiveC.NSObject{
    /**
     * This convenience initializer can be used to create a new session based on the original session’s endpoint and parameters.
     * @paramLabel upgradeFor
     */
    constructor(upgradeFor: NetworkExtension.NWUDPSession);
    /**
     * The current state of the UDP session.
     */
    state: NetworkExtension.NWUDPSessionState
    /**
     * The destination endpoint with which this session was created.
     */
    endpoint: NetworkExtension.NWEndpoint
    /**
     * The currently targeted remote endpoint.
     */
    resolvedEndpoint: NetworkExtension.NWEndpoint
    /**
     * The viability of a UDP session represents whether or not data can be transferred.
     */
    isViable: Swift.Bool
    /**
     * If a session has a better path, new session would use a different interface.
     */
    hasBetterPath: Swift.Bool
    /**
     * The current evaluated path for the session’s 
 property.
     */
    currentPath: NetworkExtension.NWPath
    /**
     * Mark the current value of resolvedEndpoint as unusable, and try to switch to the next available endpoint.
     */
    tryNextResolvedEndpoint(): void;
    /**
     * The maximum size of a datagram to be written currently.
     */
    maximumDatagramLength: Swift.Int
    /**
     * Set a read handler for datagrams.
     * @paramLabel _
     * @paramLabel maxDatagrams
     */
    setReadHandler(param1: (param0: [Foundation.Data[], Error])=> void, maxDatagrams: Swift.Int): void;
    /**
     * Write multiple datagrams.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    writeMultipleDatagrams(param1: Foundation.Data[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Write a single datagram.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    writeDatagram(param1: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Cancel the session.
     */
    cancel(): void;
    /**
     * This convenience initializer can be used to create a new session based on the original session’s endpoint and parameters.
     */
    constructor();
}