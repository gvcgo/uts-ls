import * as Network from 'Network';

export namespace NWProtocolUDP{
    /**
     * A container representing UDP when sending and receiving packets.
     */
    export class Metadata extends Network.NWProtocolMetadata{
        /**
         * Initializes a default UDP message.
         */
        constructor();
    }
}