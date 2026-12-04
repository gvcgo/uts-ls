import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWConnection{
    export namespace DataTransferReport{
        /**
         * A report that contains details about data transfer over a single network path.
         */
        export class PathReport{
            /**
             * The network interface this path used.
             */
            interface: Network.NWInterface
            radioType: Network.NWInterface.RadioType
            /**
             * The number of IP packets the connection received.
             */
            receivedIPPacketCount: Swift.UInt64
            /**
             * The number of IP packets the connection sent.
             */
            sentIPPacketCount: Swift.UInt64
            /**
             * The number of bytes the transport protocol delivered.
             */
            receivedTransportByteCount: Swift.UInt64
            /**
             * The number of duplicated bytes the transport protocol detected.
             */
            receivedTransportDuplicateByteCount: Swift.UInt64
            /**
             * The number of bytes the transport protocol received out of order.
             */
            receivedTransportOutOfOrderByteCount: Swift.UInt64
            /**
             * The number of bytes sent into the transport protocol.
             */
            sentTransportByteCount: Swift.UInt64
            /**
             * The number of bytes the transport protocol retransmitted.
             */
            retransmittedTransportByteCount: Swift.UInt64
            /**
             * The smoothed round-trip time the transport protocol measured.
             */
            transportSmoothedRTT: Swift.Double
            /**
             * The minimum round-trip time the transport protocol measured.
             */
            transportMinimumRTT: Swift.Double
            /**
             * The variance of the round-trip time the transport protocol measured.
             */
            transportRTTVariance: Swift.Double
            /**
             * The number of bytes the connection delivered.
             */
            receivedApplicationByteCount: Swift.UInt64
            /**
             * The number of bytes sent on the connection.
             */
            sentApplicationByteCount: Swift.UInt64
        }
    }
}