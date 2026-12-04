import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * TLS properties for creating a connection.
 */
export class NWTLSParameters extends ObjectiveC.NSObject{
    /**
     * The Session ID to use for the associated TCP connection.
     */
    tlsSessionID: Foundation.Data
    /**
     * The set of allowed cipher suites when negotiating TLS.
     */
    sslCipherSuites: Swift.Set<Foundation.NSNumber>
    /**
     * The minimum allowed 
 value to use when negotiating TLS.
     */
    minimumSSLProtocolVersion: Swift.Int
    /**
     * The maximum allowed 
 value to use when negotiating TLS.
     */
    maximumSSLProtocolVersion: Swift.Int
    constructor();
}