import * as Network from 'Network';
import * as Security from 'Security';

export namespace NWProtocolTLS{
    /**
     * A handle you can use to inspect a connection's TLS state.
     */
    export class Metadata extends Network.NWProtocolMetadata{
        /**
         * The result of the TLS handshake.
         */
        securityProtocolMetadata: Security.OS_sec_protocol_metadata
    }
}