import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWProtocolUDP{
    /**
     * A container of options for configuring how UDP is used on a connection.
     */
    export class Options extends Network.NWProtocolOptions{
        /**
         * A Boolean that configures the connection to not send UDP checksums.
         */
        preferNoChecksum: Swift.Bool
        /**
         * Initializes a default set of UDP connection options.
         */
        constructor();
    }
}