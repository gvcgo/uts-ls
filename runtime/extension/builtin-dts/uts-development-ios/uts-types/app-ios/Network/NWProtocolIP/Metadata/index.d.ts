import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWProtocolIP{
    /**
     * Per-packet IP metadata you configure when sending and receiving packets.
     */
    export class Metadata extends Network.NWProtocolMetadata{
        /**
         * A specific Explicit Congestion Notification flag value to set on an IP packet.
         */
        ecn: Network.NWProtocolIP.ECN
        /**
         * A specific service class to mark on an IP packet.
         */
        serviceClass: Network.NWParameters.ServiceClass
        /**
         * The time at which a packet was received, in nanoseconds, based on 
.
         */
        receiveTime: Swift.UInt64
        /**
         * Initializes an IP packet configuration with default settings.
         */
        constructor();
    }
}