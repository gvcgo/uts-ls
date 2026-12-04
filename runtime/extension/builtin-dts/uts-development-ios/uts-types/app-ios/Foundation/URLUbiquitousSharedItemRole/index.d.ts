import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The key for the role of a shared item.
 */
export class URLUbiquitousSharedItemRole{
    /**
     * Creates a shared item role instance from the provided constant string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static owner: Foundation.URLUbiquitousSharedItemRole
    static participant: Foundation.URLUbiquitousSharedItemRole
}