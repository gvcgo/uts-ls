import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * 
 contains settings for a proxy server.
 */
export class NEProxyServer extends ObjectiveC.NSObject{
    /**
     * Initialize a newly-allocated 
 object
     * @paramLabel address
     * @paramLabel port
     */
    constructor(address: Swift.String, port: Swift.Int);
    /**
     * The address of the proxy server.
     */
    address: Swift.String
    /**
     * The TCP port on which the proxy server is listening for connections.
     */
    port: Swift.Int
    /**
     * A Boolean indicating if the server requires authentication credentials.
     */
    authenticationRequired: Swift.Bool
    /**
     * The username portion of the authentication credential to be used to authenticate with the proxy server.
     */
    username: Swift.String
    /**
     * The password portion of the authentication credential to be used to authenticate with the proxy server.
     */
    password: Swift.String
    /**
     * Initialize a newly-allocated 
 object
     */
    constructor();
}