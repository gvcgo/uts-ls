export * from "./Direction"

import * as Security from 'Security';
import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWProtocolQUIC{
    /**
     * A container of options that configure the use of QUIC on a connection.
     */
    export class Options extends Network.NWProtocolOptions{
        /**
         * Initializes a default set of QUIC options, without specifying a set of supported Application-Layer Protocol Negotiation values.
         */
        constructor();
        /**
         * Initializes a default set of QUIC options, without specifying a set of supported Application-Layer Protocol Negotiation values.
         * @paramLabel alpn
         */
        constructor(alpn: Swift.String[]);
        /**
         * A set of supported Application-Layer Protocol Negotiation values.
         */
        alpn: Swift.String[]
        /**
         * The direction of the QUIC stream.
         */
        direction: Network.NWProtocolQUIC.Options.Direction
        /**
         * A Boolean that indicates that this is a QUIC datagram flow, not a stream of bytes.
         */
        isDatagram: Swift.Bool
        /**
         * The handshake security options QUIC uses.
         */
        securityProtocolOptions: Security.OS_sec_protocol_options
        /**
         * The idle timeout for the QUIC connection, in milliseconds.
         */
        idleTimeout: Swift.Int
        /**
         * The maximum length of a QUIC packet that can be received on a connection, in bytes.
         */
        maxUDPPayloadSize: Swift.Int
        /**
         * A QUIC connection’s initial maximum data transport parameter.
         */
        initialMaxData: Swift.Int
        /**
         * A QUIC connection’s initial maximum stream data limit for remote-initiated bidirectional streams.  
         */
        initialMaxStreamDataBidirectionalRemote: Swift.Int
        /**
         * A QUIC connection’s initial maximum stream data limit for locally-initiated bidirectional streams. 
         */
        initialMaxStreamDataBidirectionalLocal: Swift.Int
        /**
         * A QUIC connection’s initial maximum stream data limit for unidirectional streams.   
         */
        initialMaxStreamDataUnidirectional: Swift.Int
        /**
         * A QUIC connection’s initial maximum number of bidirectional streams.  
         */
        initialMaxStreamsBidirectional: Swift.Int
        /**
         * A QUIC connection’s initial maximum number of unidirectional streams.   
         */
        initialMaxStreamsUnidirectional: Swift.Int
        /**
         * A QUIC connection’s maximum DATAGRAM frame size.
         */
        maxDatagramFrameSize: Swift.Int
    }
}