import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Values that indicate whether to restrict the cookie to requests sent back to the same site that created it.
 */
export class HTTPCookieStringPolicy{
    /**
     * Creates an HTTP cookie string policy from the given raw string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A policy that allows certain cross-site requests to include the cookie.
     */
    static sameSiteLax: Foundation.HTTPCookieStringPolicy
    /**
     * A policy that prohibits a cross-site request from including the cookie.
     */
    static sameSiteStrict: Foundation.HTTPCookieStringPolicy
}