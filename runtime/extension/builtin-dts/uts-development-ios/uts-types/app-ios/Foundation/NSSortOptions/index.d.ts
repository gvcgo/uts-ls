import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Options for block sorting operations.
 */
export class NSSortOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Specifies that the Block sort operation should be concurrent.
     */
    static concurrent: Foundation.NSSortOptions
    /**
     * Specifies that the sorted results should return compared items having equal value in the order they occurred originally.
     */
    static stable: Foundation.NSSortOptions
}