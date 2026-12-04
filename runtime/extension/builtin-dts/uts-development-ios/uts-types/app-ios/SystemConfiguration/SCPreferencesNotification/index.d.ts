import * as Swift from 'Swift';
import * as SystemConfiguration from 'SystemConfiguration';

/**
 * The type of notification (used with the 
 callback).
 */
export class SCPreferencesNotification{
    /**
     * Creates a preferences notification structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
}