import * as ObjectiveC from 'ObjectiveC';
import * as Security from 'Security';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A server or an area on a server, commonly referred to as a realm, that requires authentication. 
 */
export class URLProtectionSpace extends ObjectiveC.NSObject{
    /**
     * Creates a protection space object representing a proxy server. 
     * @paramLabel host
     * @paramLabel port
     * @paramLabel protocol
     * @paramLabel realm
     * @paramLabel authenticationMethod
     */
    constructor(host: Swift.String, port: Swift.Int, protocol: Swift.String, realm: Swift.String, authenticationMethod: Swift.String);
    /**
     * Creates a protection space object representing a proxy server. 
     * @paramLabel proxyHost
     * @paramLabel port
     * @paramLabel type
     * @paramLabel realm
     * @paramLabel authenticationMethod
     */
    constructor(proxyHost: Swift.String, port: Swift.Int, type: Swift.String, realm: Swift.String, authenticationMethod: Swift.String);
    /**
     * The receiver’s authentication realm
     */
    realm: Swift.String
    /**
     * A Boolean value that indicates whether the credentials for the protection space can be sent securely.
     */
    receivesCredentialSecurely: Swift.Bool
    /**
     * The receiver’s host.
     */
    host: Swift.String
    /**
     * The receiver’s port.
     */
    port: Swift.Int
    /**
     * The receiver's proxy type.
     */
    proxyType: Swift.String
    /**
     * The receiver’s protocol.
     */
    protocol: Swift.String
    /**
     * The authentication method used by the receiver.
     */
    authenticationMethod: Swift.String
    isProxy(): Swift.Bool;
    /**
     * Creates a protection space object representing a proxy server. 
     */
    constructor();
    /**
     * The acceptable certificate-issuing authorities for client certificate authentication.
     */
    distinguishedNames: Foundation.Data[]
    /**
     * A representation of the server’s SSL transaction state.
     */
    serverTrust: Security.SecTrust
}