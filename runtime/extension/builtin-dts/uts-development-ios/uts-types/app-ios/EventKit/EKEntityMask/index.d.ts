import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * A bitmask of 
 for specifying multiple entities at once.
 */
export class EKEntityMask{
    /**
     * Creates an entity mask with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Represents an event.
     */
    static event: EventKit.EKEntityMask
    /**
     * Represents a reminder.
     */
    static reminder: EventKit.EKEntityMask
}