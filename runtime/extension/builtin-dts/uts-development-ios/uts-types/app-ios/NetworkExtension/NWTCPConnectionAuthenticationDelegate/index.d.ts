import * as Security from 'Security';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

/**
 * A delegate protocol to customize the TLS authentication done by a connection.
 */
export interface NWTCPConnectionAuthenticationDelegate<NWTCPConnectionAuthenticationDelegate> extends NSObjectProtocol{
    /**
     * Indicate that the delegate can provide an identity for the connection authentication.
     * @paramLabel for
     */
    shouldProvideIdentity<NWTCPConnectionAuthenticationDelegate>(_for: NetworkExtension.NWTCPConnection): Swift.Bool;
    /**
     * Provide the identity and an optional certificate chain to be used for authentication.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    provideIdentity<NWTCPConnectionAuthenticationDelegate>(_for: NetworkExtension.NWTCPConnection, completionHandler: (param0: [Security.SecIdentity, any[]])=> void): void;
    /**
     * Indicate that the delegate should override the default trust evaluation for the connection.
     * @paramLabel for
     */
    shouldEvaluateTrust<NWTCPConnectionAuthenticationDelegate>(_for: NetworkExtension.NWTCPConnection): Swift.Bool;
    /**
     * Override the default trust evaluation for the connection.
     * @paramLabel for
     * @paramLabel peerCertificateChain
     * @paramLabel completionHandler
     */
    evaluateTrust<NWTCPConnectionAuthenticationDelegate>(_for: NetworkExtension.NWTCPConnection, peerCertificateChain: any[], completionHandler: (param0: (Security.SecTrust))=> void): void;
}