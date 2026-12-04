export * from "./AddressPreference"
export * from "./Version"

import * as Swift from 'Swift';
import * as Network from 'Network';

export namespace NWProtocolIP{
    /**
     * A container of options for configuring how IP is used on a connection.
     */
    export class Options extends Network.NWProtocolOptions{
        /**
         * A required IP version that disables all other versions for a connection.
         */
        version: Network.NWProtocolIP.Options.Version
        /**
         * The default hop limit for packets a connection generates.
         */
        hopLimit: Swift.UInt8
        /**
         * A Boolean indicating that the connection uses the  minimum MTU value, which is 1280 bytes for IPv6.
         */
        useMinimumMTU: Swift.Bool
        /**
         * A Boolean that indicates whether fragmentation is disabled on outbound packets.
         */
        disableFragmentation: Swift.Bool
        /**
         * A Boolean that indicates whether a connection delivers receive timestamps for IP packets.
         */
        shouldCalculateReceiveTime: Swift.Bool
        localAddressPreference: Network.NWProtocolIP.Options.AddressPreference
        disableMulticastLoopback: Swift.Bool
    }
}