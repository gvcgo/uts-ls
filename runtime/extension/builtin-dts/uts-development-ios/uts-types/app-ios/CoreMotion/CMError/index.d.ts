import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * Defines motion errors.
 */
export class CMError{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
}