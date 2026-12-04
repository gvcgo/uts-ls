export * from "./TLSVersion"
export * from "./TTLSInnerAuthenticationType"
export * from "./EAPType"

import * as ObjectiveC from 'ObjectiveC';
import * as Security from 'Security';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Extensible Authentication Protocol settings for configuring WPA and WPA2 enterprise Wi-Fi networks.
 */
export class NEHotspotEAPSettings extends ObjectiveC.NSObject{
    /**
     * An array of supported EAP types. 
     */
    supportedEAPTypes: Foundation.NSNumber[]
    /**
     * The user name string for EAP authentication, encoded as UTF-8.
     */
    username: Swift.String
    /**
     * The identity string to be used in the EAP-Identity/Response packet during outer EAP authentication. 
     */
    outerIdentity: Swift.String
    /**
     * The inner-layer authentication protocol used by a TTLS module. 
     */
    ttlsInnerAuthenticationType: NetworkExtension.NEHotspotEAPSettings.TTLSInnerAuthenticationType
    /**
     * The password component of the IEEE 802.1X authentication credential. 
     */
    password: Swift.String
    /**
     * An array of server certificate common name strings used to verify a server’s certificate. 
     */
    trustedServerNames: Swift.String[]
    /**
     * A Boolean value indicating whether a network requires two-factor authentication or allows zero-factor authentication.
     */
    isTLSClientCertificateRequired: Swift.Bool
    /**
     * The Transport Layer Security (TLS) version to use during a TLS authentication handshake. 
     */
    preferredTLSVersion: NetworkExtension.NEHotspotEAPSettings.TLSVersion
    /**
     * Sets the client identity for EAP authentication.
     * @paramLabel _
     */
    setIdentity(param1: Security.SecIdentity): Swift.Bool;
    /**
     * Sets trusted EAP server certificates for an enterprise Wi-Fi or Hotspot 2.0 network.
     * @paramLabel _
     */
    setTrustedServerCertificates(param1: any[]): Swift.Bool;
    constructor();
}