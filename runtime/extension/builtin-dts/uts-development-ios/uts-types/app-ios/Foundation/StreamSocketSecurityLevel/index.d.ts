import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * 
 defines these string constants for specifying the secure-socket layer (SSL) security level. 
 */
export class StreamSocketSecurityLevel{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Specifies that no security level be set for a socket stream.
     */
    static none: Foundation.StreamSocketSecurityLevel
    /**
     * Specifies that SSL version 2 be set as the security protocol for a socket stream.
     */
    static ssLv2: Foundation.StreamSocketSecurityLevel
    /**
     * Specifies that SSL version 3 be set as the security protocol for a socket stream.
     */
    static ssLv3: Foundation.StreamSocketSecurityLevel
    /**
     * Specifies that TLS version 1 be set as the security protocol for a socket stream.
     */
    static tlSv1: Foundation.StreamSocketSecurityLevel
    /**
     * Specifies that the highest level security protocol that can be negotiated be set as the security protocol for a socket stream.
     */
    static negotiatedSSL: Foundation.StreamSocketSecurityLevel
}