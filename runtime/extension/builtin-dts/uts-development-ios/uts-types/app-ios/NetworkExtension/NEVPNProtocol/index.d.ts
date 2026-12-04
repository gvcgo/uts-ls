import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Settings common to both IKEv2 and IPsec VPN configurations.
 */
export class NEVPNProtocol extends ObjectiveC.NSObject{
    /**
     * The address of the tunneling server.
     */
    serverAddress: Swift.String
    /**
     * The user name component of the tunneling protocol authentication credential.
     */
    username: Swift.String
    /**
     * A persistent keychain reference to a keychain item containing the password component of the tunneling protocol authentication credential.
     */
    passwordReference: Foundation.Data
    /**
     * A persistent keychain reference to a keychain item containing the certificate and private key components of the tunneling protocol authentication credential.
     */
    identityReference: Foundation.Data
    /**
     * The certificate and private key components of the tunneling protocol authentication credential, in PKCS12 format.
     */
    identityData: Foundation.Data
    /**
     * The password to decrypt the PKCS12 data set in the 
 property.
     */
    identityDataPassword: Swift.String
    /**
     * A Boolean value that indicates whether the VPN disconnects when the device sleeps.
     */
    disconnectOnSleep: Swift.Bool
    /**
     * The proxy settings to use for HTTP and HTTPS connections that route through the VPN.
     */
    proxySettings: NetworkExtension.NEProxySettings
    /**
     * A Boolean value that indicates whether the system sends all network traffic over the tunnel.
     */
    includeAllNetworks: Swift.Bool
    /**
     * A Boolean value that indicates whether the system excludes all traffic destined for local networks from the tunnel.
     */
    excludeLocalNetworks: Swift.Bool
    /**
     * A Boolean value that indicates whether route rules for this tunnel take precedence over any locally defined routes.
     */
    enforceRoutes: Swift.Bool
    constructor();
}