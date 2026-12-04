import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * Settings for an IPsec VPN configuration.
 */
export class NEVPNProtocolIPSec extends NetworkExtension.NEVPNProtocol{
    /**
     * The method used to authenticate the device with the IPSec server. For IKE version 2, when using extended authentication, this authentication method only affects how the client validates the authentication payload presented by the server.
     */
    authenticationMethod: NetworkExtension.NEVPNIKEAuthenticationMethod
    /**
     * A flag indicating if extended authentication will be negotiated.
     */
    useExtendedAuthentication: Swift.Bool
    /**
     * A persistent keychain reference to a keychain item containing the IKE shared secret.
     */
    sharedSecretReference: Foundation.Data
    /**
     * A string identifying the iOS or macOS device for authentication purposes
     */
    localIdentifier: Swift.String
    /**
     * A string identifying the IPSec server for authentication purposes
     */
    remoteIdentifier: Swift.String
    constructor();
}