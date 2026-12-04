import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWProtocolTCP{
    /**
     * A handle you can use to inspect a connection's TCP state.
     */
    export class Metadata extends Network.NWProtocolMetadata{
        /**
         * The number of available bytes in the TCP receive buffer.
         */
        availableReceiveBuffer: Swift.UInt32
        /**
         * The number of available bytes in the TCP send buffer.
         */
        availableSendBuffer: Swift.UInt32
    }
}