export * from "./AcceptPolicy"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A representation of an HTTP cookie.
 */
export class HTTPCookie extends ObjectiveC.NSObject{
    /**
     * Creates an HTTP cookie instance with the given cookie properties.
     * @paramLabel properties
     */
    constructor(properties: );
    /**
     * Converts an array of cookies to a dictionary of header fields.
     * @paramLabel with
     */
    static requestHeaderFields(_with: Foundation.HTTPCookie[]): ;
    /**
     * Creates an array of HTTP cookies that corresponds to the provided response header fields for the provided URL.
     * @paramLabel withResponseHeaderFields
     * @paramLabel for
     */
    static cookies(withResponseHeaderFields: , _for: Foundation.URL): Foundation.HTTPCookie[];
    /**
     * The cookie’s properties.
     */
    properties: 
    /**
     * The cookie’s version.
     */
    version: Swift.Int
    /**
     * The cookie’s name.
     */
    name: Swift.String
    /**
     * The cookie‘s string value.
     */
    value: Swift.String
    /**
     * The cookie’s expiration date.
     */
    expiresDate: Foundation.Date
    /**
     * A Boolean value that indicates whether the cookie should be discarded at the end of the session (regardless of expiration date).
     */
    isSessionOnly: Swift.Bool
    /**
     * The domain of the cookie.
     */
    domain: Swift.String
    /**
     * The cookie’s path.
     */
    path: Swift.String
    /**
     * A Boolean value that indicates whether the cookie may only be sent over secure channels.
     */
    isSecure: Swift.Bool
    /**
     * A Boolean value that indicates whether the cookie should only be sent to HTTP servers.
     */
    isHTTPOnly: Swift.Bool
    /**
     * The cookie’s comment string.
     */
    comment: Swift.String
    /**
     * The cookie’s comment URL.
     */
    commentURL: Foundation.URL
    /**
     * The cookie’s port list.
     */
    portList: Foundation.NSNumber[]
    /**
     * A Boolean value that indicates whether to restrict the cookie to requests sent back to the same site that created it.
     */
    sameSitePolicy: Foundation.HTTPCookieStringPolicy
    /**
     * Creates an HTTP cookie instance with the given cookie properties.
     */
    constructor();
}