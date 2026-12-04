import * as ObjectiveC from 'ObjectiveC';
import * as ClassKit from 'ClassKit';
import * as Swift from 'Swift';

/**
 * A representation of user interaction with a context.
 */
export class CLSActivity extends ClassKit.CLSObject{
    /**
     * A measure of progress through the task, given as a fraction in the range [0, 1].
     */
    progress: Swift.Double
    /**
     * The cumulative time in seconds that an activity has been active.
     */
    duration: Swift.Double
    /**
     * Adds an activity item to an activity and sets it as the primary activity item.
     */
    primaryActivityItem: ClassKit.CLSActivityItem
    /**
     * Adds a progress range to a given activity.
     * @paramLabel fromStart
     * @paramLabel toEnd
     */
    addProgressRange(fromStart: Swift.Double, toEnd: Swift.Double): void;
    /**
     * Adds an activity item to an activity.
     * @paramLabel _
     */
    addAdditionalActivityItem(param1: ClassKit.CLSActivityItem): void;
    /**
     * The list of activity items associated with an activity.
     */
    additionalActivityItems: ClassKit.CLSActivityItem[]
    /**
     * A Boolean that indicates whether an activity is running.
     */
    isStarted: Swift.Bool
    /**
     * Tells an activity to start recording duration and progress for a task.
     */
    start(): void;
    /**
     * Tells an activity to stop or pause recording duration and progress for a task.
     */
    stop(): void;
    /**
     * Deletes all activity items associated with the current activity.
     */
    removeAllActivityItems(): void;
}