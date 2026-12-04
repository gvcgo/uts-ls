export * from "./KeepAliveBehavior"

import * as Network from 'Network';
import * as Swift from 'Swift';
import * as Security from 'Security';

export namespace NWProtocolQUIC{
    /**
     * A handle you can use to inspect a connection’s QUIC state.
     */
    export class Metadata extends Network.NWProtocolMetadata{
        /**
         * The result of the QUIC handshake.
         */
        securityProtocolMetadata: Security.OS_sec_protocol_metadata
        /**
         * The Application-Layer Protocol Negotiation value used when establishing the connection.
         */
        negotiatedALPN: Swift.String
        /**
         * The QUIC stream identifier.
         */
        streamIdentifier: Swift.UInt64
        /**
         * The idle timeout value from the peer’s transport parameters, in milliseconds.
         */
        remoteIdleTimeout: Swift.Int
        /**
         * The QUIC application error code to send for the connection, or received from the peer.
         */
        applicationError: Network.NWProtocolQUIC.ApplicationError
        /**
         * The QUIC application error code to send for the stream, or received from the peer.
         */
        streamApplicationErrorCode: Swift.UInt64
        /**
         * The maximum number of unidirectional streams that the peer can create on a QUIC connection.
         */
        localMaxStreamsUnidirectional: Swift.Int
        /**
         * The maximum number of unidirectional streams advertised by peer that the connection is allowed to create.
         */
        remoteMaxStreamsUnidirectional: Swift.Int
        /**
         * The maximum number of bidirectional streams that the peer can create on a QUIC connection.
         */
        localMaxStreamsBidirectional: Swift.Int
        /**
         * The maximum number of bidirectional streams advertised by peer that the connection is allowed to create.
         */
        remoteMaxStreamsBidirectional: Swift.Int
        /**
         * The maximum usable size of a datagram frame on a QUIC datagram flow.
         */
        usableDatagramFrameSize: Swift.Int
        /**
         * The QUIC connection keepalive behavior.
         */
        keepAlive: Network.NWProtocolQUIC.Metadata.KeepAliveBehavior
    }
}