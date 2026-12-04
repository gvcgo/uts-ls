import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Options for block enumeration operations.
 */
export class NSEnumerationOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Specifies that the Block enumeration should be concurrent.
     */
    static concurrent: Foundation.NSEnumerationOptions
    /**
     * Specifies that the enumeration should be performed in reverse.
     */
    static reverse: Foundation.NSEnumerationOptions
}