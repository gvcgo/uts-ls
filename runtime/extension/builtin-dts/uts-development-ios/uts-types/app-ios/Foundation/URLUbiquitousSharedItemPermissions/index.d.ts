import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The key for the permissions of a shared item.
 */
export class URLUbiquitousSharedItemPermissions{
    /**
     * Creates a shared item permissions instance from the provided constant string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static readOnly: Foundation.URLUbiquitousSharedItemPermissions
    static readWrite: Foundation.URLUbiquitousSharedItemPermissions
}