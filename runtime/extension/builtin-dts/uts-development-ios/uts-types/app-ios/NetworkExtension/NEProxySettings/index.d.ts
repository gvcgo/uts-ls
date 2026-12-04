import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * 
 contains HTTP proxy settings.
 */
export class NEProxySettings extends ObjectiveC.NSObject{
    /**
     * A Boolean indicating if proxy auto-configuration is enabled.
     */
    autoProxyConfigurationEnabled: Swift.Bool
    /**
     * A URL specifying the location from where the Proxy Auto Configuration (PAC) script should be downloaded.
     */
    proxyAutoConfigurationURL: Foundation.URL
    /**
     * A string containing the Proxy Auto Configuration (PAC) JavaScript source code.
     */
    proxyAutoConfigurationJavaScript: Swift.String
    /**
     * A Boolean indicating if a static HTTP proxy will be used.
     */
    httpEnabled: Swift.Bool
    /**
     * An 
 object containing the static HTTP proxy server settings.
     */
    httpServer: NetworkExtension.NEProxyServer
    /**
     * A Boolean indicating if a static HTTPS proxy will be used.
     */
    httpsEnabled: Swift.Bool
    /**
     * An 
 object containing the static HTTPS proxy server settings.
     */
    httpsServer: NetworkExtension.NEProxyServer
    /**
     * A Boolean indicating if HTTP requests using single-label host names should be excluded from using the proxy settings.
     */
    excludeSimpleHostnames: Swift.Bool
    /**
     * An array of domain name patterns. If the destination host name of an HTTP connection matches one of these patterns then the proxy settings will not be used for the connection.
     */
    exceptionList: Swift.String[]
    /**
     * An array of domain strings.
     */
    matchDomains: Swift.String[]
    constructor();
}