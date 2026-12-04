import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';

/**
 * A timer object that allows your app to synchronize its drawing to the refresh rate of the display.
 */
export class CADisplayLink extends ObjectiveC.NSObject{
    /**
     * Creates a display link with the target and selector you specify.
     * @paramLabel target
     * @paramLabel selector
     */
    constructor(target: any, selector: ObjectiveC.Selector);
    /**
     * Registers the display link with a run loop.
     * @paramLabel to
     * @paramLabel forMode
     */
    add(to: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Removes the display link from the run loop for the given mode.
     * @paramLabel from
     * @paramLabel forMode
     */
    remove(from: Foundation.RunLoop, forMode: Foundation.RunLoop.Mode): void;
    /**
     * Removes the display link from all run loop modes.
     */
    invalidate(): void;
    /**
     * The time interval that represents when the last frame displayed.
     */
    timestamp: Swift.Double
    /**
     * The time interval between screen refresh updates.
     */
    duration: Swift.Double
    /**
     * The time interval that represents when the next frame displays.
     */
    targetTimestamp: Swift.Double
    /**
     * A Boolean value that indicates whether the system suspends the display link’s notifications to the target.
     */
    isPaused: Swift.Bool
    /**
     * The number of frames that must pass before the display link notifies the target again.
     */
    frameInterval: Swift.Int
    /**
     * The preferred frame rate for the display link callback.
     */
    preferredFramesPerSecond: Swift.Int
    preferredFrameRateRange: QuartzCore.CAFrameRateRange
    /**
     * Creates a display link with the target and selector you specify.
     */
    constructor();
}