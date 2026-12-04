import * as Swift from 'Swift';
import * as Accounts from 'Accounts';

/**
 * Codes for errors that may occur.
 */
export class ACErrorCode{
    /**
     * Initializes a new error code structure.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * Initializes a new error code structure.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    /**
     * The raw integer value of the error code.
     */
    rawValue: Swift.UInt32
}