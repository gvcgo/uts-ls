import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWConnection{
    export namespace EstablishmentReport{
        /**
         * A description of a single protocol handshake.
         */
        export class Handshake{
            /**
             * The protocol performing the handshake.
             */
            definition: Network.NWProtocolDefinition
            /**
             * The duration of the protocol handshake.
             */
            handshakeDuration: Swift.Double
            /**
             * The round-trip time the protocol observed during its handshake.
             */
            handshakeRTT: Swift.Double
        }
    }
}