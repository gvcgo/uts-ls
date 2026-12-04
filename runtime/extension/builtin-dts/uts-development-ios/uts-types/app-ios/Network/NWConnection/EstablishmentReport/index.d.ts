export * from "./Handshake"
export * from "./Resolution"

import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWConnection{
    /**
     * A report that provides metrics about the establishment of a connection.
     */
    export class EstablishmentReport{
        /**
         * The description of the report.
         */
        debugDescription: Swift.String
        /**
         * The total duration of the successful connection establishment attempt, from the preparing state to the ready state.
         */
        duration: Swift.Double
        /**
         * The time between the call to start and the beginning of the successful connection attempt.
         */
        attemptStartedAfterInterval: Swift.Double
        /**
         * The number of attempts made before the successful attempt, when the connection moved from the preparing state back to the waiting state.
         */
        previousAttemptCount: Swift.Int
        /**
         * A Boolean indicating whether the connection used a proxy.
         */
        usedProxy: Swift.Bool
        /**
         * A Boolean indicating whether a proxy was configured on the connection.
         */
        proxyConfigured: Swift.Bool
        /**
         * The endpoint of the proxy the connection used.
         */
        proxyEndpoint: Network.NWEndpoint
        /**
         * The array of resolution steps performed during connection establishment, in order from first resolved to last resolved.
         */
        resolutions: Network.NWConnection.EstablishmentReport.Resolution[]
        /**
         * The array of protocol handshakes in order from first completed to last completed.
         */
        handshakes: Network.NWConnection.EstablishmentReport.Handshake[]
    }
}