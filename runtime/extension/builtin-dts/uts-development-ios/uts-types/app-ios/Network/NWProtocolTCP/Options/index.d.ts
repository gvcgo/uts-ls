import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWProtocolTCP{
    /**
     * A container of options for configuring how TCP is used on a connection.
     */
    export class Options extends Network.NWProtocolOptions{
        /**
         * A Boolean that disables Nagle's algorithm for TCP.
         */
        noDelay: Swift.Bool
        /**
         * A Boolean that sets TCP into no-push mode.
         */
        noPush: Swift.Bool
        /**
         * A Boolean that sets TCP into no-options mode.
         */
        noOptions: Swift.Bool
        /**
         * A Boolean that enables TCP keepalives.
         */
        enableKeepalive: Swift.Bool
        /**
         * The number of keepalive probes that TCP sends before terminating the connection.
         */
        keepaliveCount: Swift.Int
        /**
         * The number of seconds of idleness that TCP waits before sending keepalive probes.
         */
        keepaliveIdle: Swift.Int
        /**
         * The number of seconds that TCP waits between sending keepalive probes.
         */
        keepaliveInterval: Swift.Int
        /**
         * TCP's maximum segment size in bytes.
         */
        maximumSegmentSize: Swift.Int
        /**
         * The number of seconds that TCP waits before timing out its handshake.
         */
        connectionTimeout: Swift.Int
        /**
         * The TCP persist timeout, in seconds, as defined by RFC 6429.
         */
        persistTimeout: Swift.Int
        /**
         * The timeout, in seconds, for TCP retransmission attempts.
         */
        connectionDropTime: Swift.Int
        /**
         * A Boolean that causes TCP to drop its connection after not receiving an ACK packet after a FIN packet.
         */
        retransmitFinDrop: Swift.Bool
        /**
         * A Boolean that disables TCP acknowledgment stretching.
         */
        disableAckStretching: Swift.Bool
        /**
         * A Boolean that enables TCP Fast Open on a connection.
         */
        enableFastOpen: Swift.Bool
        /**
         * A Boolean that disables negotiation of Explicit Congestion Notification markings.
         */
        disableECN: Swift.Bool
        /**
         * Initializes a default set of TCP connection options.
         */
        constructor();
    }
}