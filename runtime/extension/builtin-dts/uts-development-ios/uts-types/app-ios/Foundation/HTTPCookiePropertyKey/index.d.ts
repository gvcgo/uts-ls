import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Constants that define the supported keys in a cookie attributes dictionary.
 */
export class HTTPCookiePropertyKey{
    /**
     * Creates an HTTP cookie property key using the given string.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates an HTTP cookie property key using the given string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An 
 object containing the name of the cookie (required).
     */
    static name: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object containing the value of the cookie. 
     */
    static value: Foundation.HTTPCookiePropertyKey
    /**
     * An NSURL or 
 object containing the URL that set this cookie. 
     */
    static originURL: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object that specifies the version of the cookie.
     */
    static version: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object containing the domain for the cookie. 
     */
    static domain: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object containing the path for the cookie.
     */
    static path: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object indicating that the cookie should be transmitted only over secure channels.
     */
    static secure: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object or 
 object specifying the expiration date for the cookie. 
     */
    static expires: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object containing the comment for the cookie.
     */
    static comment: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object or 
 object containing the comment URL for the cookie.
     */
    static commentURL: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object stating whether the cookie should be discarded at the end of the session. 
     */
    static discard: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object containing an integer value stating how long in seconds the cookie should be kept, at most.
     */
    static maximumAge: Foundation.HTTPCookiePropertyKey
    /**
     * An 
 object containing comma-separated integer values specifying the ports for the cookie.
     */
    static port: Foundation.HTTPCookiePropertyKey
    /**
     * A string indicating the same-site policy for the cookie.
     */
    static sameSitePolicy: Foundation.HTTPCookiePropertyKey
}