export * from "./NotificationKey"
export * from "./Error"

import * as Dispatch from 'Dispatch';
import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * A model of a timeline under application control.
 */
export class CMTimebase{
    /**
     * A Core Foundation type identifier that represents a timebase object.
     */
    static typeID: Swift.UInt
    /**
     * Returns the immediate source timebase, if any.
     */
    sourceTimebase: CoreMedia.CMTimebase
    masterTimebase: CoreMedia.CMTimebase
    /**
     * Returns the immediate source clock, if any.
     */
    sourceClock: CoreMedia.CMClock
    masterClock: CoreMedia.CMClock
    /**
     * The immediate source that represents the clock or timebase.
     */
    source: CoreMedia.CMSyncProtocol
    master: CoreMedia.CMSyncProtocol
    /**
     * Returns the source clock that’s the source of all the other source timebases.
     */
    ultimateSourceClock: CoreMedia.CMClock
    ultimateMasterClock: CoreMedia.CMClock
    /**
     * The current time.
     */
    time: CoreMedia.CMTime
    /**
     * Returns the current time in the timescale you request.
     * @paramLabel withTimescale
     * @paramLabel rounding
     */
    time(withTimescale: Swift.Int32, rounding: CoreMedia.CMTimeRoundingMethod): CoreMedia.CMTime;
    /**
     * Sets the current time.
     * @paramLabel _
     */
    setTime(param1: CoreMedia.CMTime): void;
    /**
     * Sets the time at a particular source time.
     * @paramLabel _
     * @paramLabel referenceTime
     */
    setAnchorTime(param1: CoreMedia.CMTime, referenceTime: CoreMedia.CMTime): void;
    /**
     * The current rate relative to its immediate primary clock or timebase.
     */
    rate: Swift.Double
    /**
     * Returns the current time and rate.
     */
    timeAndRate: [CoreMedia.CMTime, Swift.Double]
    /**
     * Sets the rate.
     * @paramLabel _
     */
    setRate(param1: Swift.Double): void;
    /**
     * Sets the time at a particular primary time, and changes the rate at exactly that time.
     * @paramLabel rate
     * @paramLabel anchorTime
     * @paramLabel referenceTime
     */
    setRateAndAnchorTime(rate: Swift.Double, anchorTime: CoreMedia.CMTime, referenceTime: CoreMedia.CMTime): void;
    /**
     * The effective rate that combines its rate with the rates of all its primary timebases.
     */
    effectiveRate: Swift.Double
    /**
     * Adds the timer to the list of timers the timebase manages.
     * @paramLabel _
     * @paramLabel on
     */
    addTimer(param1: Foundation.Timer, on: Foundation.RunLoop): void;
    /**
     * A time far into the future that represents 256 years.
     */
    static veryLongTimeInterval: Swift.Double
    /**
     * A time far into the future that represents the year 2257.
     */
    static farFuture: Swift.Double
    /**
     * Removes the timer from the list of timers the timebase manages.
     * @paramLabel _
     */
    removeTimer(param1: Foundation.Timer): void;
    /**
     * Sets the time on the timebase’s timeline at which the timer should fire next.
     * @paramLabel _
     * @paramLabel fireTime
     */
    setTimerNextFireTime(param1: Foundation.Timer, fireTime: CoreMedia.CMTime): void;
    /**
     * Sets the timer to fire immediately once, overriding any previous calls.
     * @paramLabel _
     */
    setTimerToFireImmediately(param1: Foundation.Timer): void;
    /**
     * Adds the timer to the list of timers the timebase manages.
     * @paramLabel _
     */
    addTimer<T>(param1: T): void;
    /**
     * Removes the timer from the list of timers the timebase manages.
     * @paramLabel _
     */
    removeTimer<T>(param1: T): void;
    /**
     * Sets the time on the timebase’s timeline at which the timer should fire next.
     * @paramLabel _
     * @paramLabel fireTime
     */
    setTimerNextFireTime<T>(param1: T, fireTime: CoreMedia.CMTime): void;
    /**
     * Sets the timer to fire immediately once, overriding any previous calls.
     * @paramLabel _
     */
    setTimerToFireImmediately<T>(param1: T): void;
    /**
     * Requests that the timebase wait until it isn’t posting notifications.
     */
    notificationBarrier(): void;
    /**
     * A notification that posts by a timebase after the effective rate changes.
     */
    static effectiveRateChanged: Foundation.NSNotification.Name
    /**
     * A notification that posts by a timebase after a discontinuous time jump.
     */
    static timeJumped: Foundation.NSNotification.Name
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
     * @paramLabel relativeTo
     */
    mightDrift<T>(relativeTo: T): Swift.Bool;
}