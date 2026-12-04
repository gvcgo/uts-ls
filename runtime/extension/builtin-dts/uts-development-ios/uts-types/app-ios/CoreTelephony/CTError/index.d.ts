import * as Swift from 'Swift';
import * as CoreTelephony from 'CoreTelephony';

/**
 * A type representing a Core Telephony error.
 */
export class CTError{
    /**
     * Creates a Core Telephony error instance with the given values.
     */
    constructor();
    /**
     * Creates a Core Telephony error instance with the given values.
     * @paramLabel domain
     * @paramLabel error
     */
    constructor(domain: Swift.Int32, error: Swift.Int32);
}