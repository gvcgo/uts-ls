export * from "./Error"

import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * An object that represents a source of time.
 */
export class CMClock{
    /**
     * The Core Foundation identifier that corresponds to the clock structure.
     */
    static typeID: Swift.UInt
    /**
     * The singleton clock that the system identifies as host time.
     */
    static hostTimeClock: CoreMedia.CMClock
    /**
     * Converts a host time from a time structure to the host time’s native units.
     * @paramLabel _
     */
    static convertHostTimeToSystemUnits(param1: CoreMedia.CMTime): Swift.UInt64;
    /**
     * Converts a host time from native units to a time structure.
     * @paramLabel _
     */
    static convertSystemUnitsToHostTime(param1: Swift.UInt64): CoreMedia.CMTime;
    /**
     * The current time.
     */
    time: CoreMedia.CMTime
    /**
     * Returns the current time from a clock and the matching time from the clock’s reference clock.
     */
    anchorTime(): [CoreMedia.CMTime, CoreMedia.CMTime];
    /**
     * Returns a Boolean value that indicates whether it’s possible for one timebase or clock to drift relative to another.
     * @paramLabel relativeTo
     */
    mightDrift(relativeTo: CoreMedia.CMClock): Swift.Bool;
    /**
     * Stops the clock.
     */
    invalidate(): void;
    /**
     * @paramLabel relativeTo
     */
    rate<T>(relativeTo: T): Swift.Double;
    /**
     * @paramLabel relativeTo
     */
    rateAndAnchorTime<T>(relativeTo: T): [Swift.Double, CoreMedia.CMTime, CoreMedia.CMTime];
    /**
     * @paramLabel _
     * @paramLabel to
     */
    convertTime<T>(param1: CoreMedia.CMTime, to: T): CoreMedia.CMTime;
    /**
     * Returns a Boolean value that indicates whether it’s possible for one timebase or clock to drift relative to another.
     * @paramLabel relativeTo
     */
    mightDrift<T>(relativeTo: T): Swift.Bool;
}