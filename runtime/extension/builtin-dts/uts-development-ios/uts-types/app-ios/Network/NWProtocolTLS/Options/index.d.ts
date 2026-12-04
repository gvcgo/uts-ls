import * as Network from 'Network';
import * as Security from 'Security';

export namespace NWProtocolTLS{
    /**
     * A container of options for configuring how TLS is used on a connection.
     */
    export class Options extends Network.NWProtocolOptions{
        /**
         * The handshake security options TLS uses. 
         */
        securityProtocolOptions: Security.OS_sec_protocol_options
        /**
         * Initializes a default set of TLS connection options.
         */
        constructor();
    }
}