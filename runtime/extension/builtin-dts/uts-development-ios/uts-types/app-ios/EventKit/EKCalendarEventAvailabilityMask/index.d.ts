import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * A bitmask indicating the event availability settings that the calendar can support.
 */
export class EKCalendarEventAvailabilityMask{
    /**
     * Creates a calendar event availability mask with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The calendar supports the busy event availability setting.
     */
    static busy: EventKit.EKCalendarEventAvailabilityMask
    /**
     * The calendar supports the free event availability setting.
     */
    static free: EventKit.EKCalendarEventAvailabilityMask
    /**
     * The calendar supports the tentative event availability setting.
     */
    static tentative: EventKit.EKCalendarEventAvailabilityMask
    /**
     * The calendar supports the unavailable event availability setting.
     */
    static unavailable: EventKit.EKCalendarEventAvailabilityMask
}