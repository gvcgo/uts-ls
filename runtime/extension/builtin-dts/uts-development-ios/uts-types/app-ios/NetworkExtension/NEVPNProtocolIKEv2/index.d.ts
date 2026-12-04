import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * Settings for an IKEv2 VPN configuration.
 */
export class NEVPNProtocolIKEv2 extends NetworkExtension.NEVPNProtocolIPSec{
    /**
     * The frequency at which the IKEv2 client will run the dead peer detection algorithm.
     */
    deadPeerDetectionRate: NetworkExtension.NEVPNIKEv2DeadPeerDetectionRate
    /**
     * A string containing the value of the Subject Common Name field of the Certificate Authority certificate that issued the IKEv2 server's certificate.
     */
    serverCertificateIssuerCommonName: Swift.String
    /**
     * A string containing the value of the Subject Common Name field of the IKEv2 server’s certificate.
     */
    serverCertificateCommonName: Swift.String
    /**
     * The type of the certificate in the identity configured in 
 or 
.
     */
    certificateType: NetworkExtension.NEVPNIKEv2CertificateType
    /**
     * A Boolean indicating whether or not the IKEv2 client should use the INTERNAL_IP4_SUBNET and/or INTERNAL_IP6_SUBNET attributes sent by the IKEv2 server. If this property is 
, split tunnel configurations may still be communicated via Traffic Selectors during IKE negotiation.
     */
    useConfigurationAttributeInternalIPSubnet: Swift.Bool
    /**
     * An 
 object containing the parameters for the initial IKE security association to be negotiated with the IKEv2 server.
     */
    ikeSecurityAssociationParameters: NetworkExtension.NEVPNIKEv2SecurityAssociationParameters
    /**
     * An 
 object containing the parameters for the child IPSec security associations to be negotiated for each IKEv2 policy.
     */
    childSecurityAssociationParameters: NetworkExtension.NEVPNIKEv2SecurityAssociationParameters
    /**
     * A Boolean indicating whether or not MOBIKE should be disabled for the IKEv2 sessions.
     */
    disableMOBIKE: Swift.Bool
    /**
     * A Boolean indicating whether or not IKEv2 server redirects are disabled.
     */
    disableRedirect: Swift.Bool
    /**
     * A Boolean indicating whether or not Perfect Forward Secrecy is enabled.
     */
    enablePFS: Swift.Bool
    /**
     * Enable revocation checking of the IKEv2 server certificate.
     */
    enableRevocationCheck: Swift.Bool
    /**
     * Require a "not revoked" result when checking if the certificate identifying the server is revoked.
     */
    strictRevocationCheck: Swift.Bool
    minimumTLSVersion: NetworkExtension.NEVPNIKEv2TLSVersion
    maximumTLSVersion: NetworkExtension.NEVPNIKEv2TLSVersion
    /**
     * A property to enable the use of cellular data when Wi-Fi connectivity is poor.
     */
    enableFallback: Swift.Bool
    mtu: Swift.Int
    constructor();
}