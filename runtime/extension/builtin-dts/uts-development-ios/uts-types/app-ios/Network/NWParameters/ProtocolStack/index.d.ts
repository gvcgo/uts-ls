import * as Network from 'Network';

export namespace NWParameters{
    /**
     * An ordered set of protocol options that define the protocols that connections and listeners use.
     */
    export class ProtocolStack{
        /**
         * The array of application protocol options used by connections and listeners.
         */
        applicationProtocols: Network.NWProtocolOptions[]
        /**
         * The transport protocol options used by connections and listeners.
         */
        transportProtocol: Network.NWProtocolOptions
        /**
         * The Internet Protocol options used by connections and listeners.
         */
        internetProtocol: Network.NWProtocolOptions
    }
}