import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class StreamSOCKSProxyConfiguration{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Value is an 
 object that represents the SOCKS proxy host.
     */
    static hostKey: Foundation.StreamSOCKSProxyConfiguration
    /**
     * Value is an 
 object containing an integer that represents the port on which the proxy listens.
     */
    static portKey: Foundation.StreamSOCKSProxyConfiguration
    /**
     * Value is either 
 or 
. 
     */
    static versionKey: Foundation.StreamSOCKSProxyConfiguration
    /**
     * Value is an 
 object containing the user’s name.
     */
    static userKey: Foundation.StreamSOCKSProxyConfiguration
    /**
     * Value is an 
 object containing the user’s password.
     */
    static passwordKey: Foundation.StreamSOCKSProxyConfiguration
}