export * from "./DNSProtocol"
export * from "./Source"

import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWConnection{
    export namespace EstablishmentReport{
        /**
         * A description of a single DNS resolution step.
         */
        export class Resolution{
            /**
             * The source of the DNS response.
             */
            source: Network.NWConnection.EstablishmentReport.Resolution.Source
            /**
             * The duration of this resolution step, from when the query was issued to when the response was complete.
             */
            duration: Swift.Double
            /**
             * The number of endpoints resolved in this step.
             */
            endpointCount: Swift.Int
            /**
             * The resolved endpoint that led to the established connection.
             */
            successfulEndpoint: Network.NWEndpoint
            /**
             * The resolved endpoint that the connection used for its first connection attempt.
             */
            preferredEndpoint: Network.NWEndpoint
            /**
             * The transport protocol your connection used for DNS resolution.
             */
            dnsProtocol: Network.NWConnection.EstablishmentReport.Resolution.DNSProtocol
        }
    }
}