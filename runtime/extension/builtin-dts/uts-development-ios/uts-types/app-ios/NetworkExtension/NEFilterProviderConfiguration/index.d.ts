import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Configuration parameters for a content filter.
 */
export class NEFilterProviderConfiguration extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates that the system applies the filter to flows of network data originated from WebKit browser objects.
     */
    filterBrowsers: Swift.Bool
    /**
     * A Boolean value that indicates that the system applies the filter to flows of network data originated from sockets.
     */
    filterSockets: Swift.Bool
    /**
     * A dictionary of provider-specific configuration settings.
     */
    vendorConfiguration: 
    /**
     * The address of a server that the Filter Control Provider may contact for rules and other configuration information.
     */
    serverAddress: Swift.String
    /**
     * A string that identifies the user.
     */
    username: Swift.String
    /**
     * A string that identifies the organization that administers the filter.
     */
    organization: Swift.String
    /**
     * A persistent reference to a keychain item containing a password associated with the filter.
     */
    passwordReference: Foundation.Data
    /**
     * A persistent reference to a keychain item containing a certificate and private key associated with the filter.
     */
    identityReference: Foundation.Data
    constructor();
}