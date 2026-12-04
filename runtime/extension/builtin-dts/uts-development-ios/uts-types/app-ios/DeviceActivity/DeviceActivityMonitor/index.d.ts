import * as ObjectiveC from 'ObjectiveC';
import * as DeviceActivity from 'DeviceActivity';

/**
 * The object that monitors scheduled device activity.
 */
export class DeviceActivityMonitor extends ObjectiveC.NSObject{
    /**
     * Indicates that the device activity interval started.
     * @paramLabel for
     */
    intervalDidStart(_for: DeviceActivity.DeviceActivityName): void;
    /**
     * Indicates that the device activity interval ended.
     * @paramLabel for
     */
    intervalDidEnd(_for: DeviceActivity.DeviceActivityName): void;
    /**
     * Indicates that the activity reached its threshold.
     * @paramLabel _
     * @paramLabel activity
     */
    eventDidReachThreshold(param1: DeviceActivity.DeviceActivityEvent.Name, activity: DeviceActivity.DeviceActivityName): void;
    /**
     * Warns your app of an upcoming activity a specified time before the activity starts.
     * @paramLabel for
     */
    intervalWillStartWarning(_for: DeviceActivity.DeviceActivityName): void;
    /**
     * Warns your app of an ongoing activity’s conclusion a specified time before the activity ends.
     * @paramLabel for
     */
    intervalWillEndWarning(_for: DeviceActivity.DeviceActivityName): void;
    /**
     * Warns your app that an activity is about to reach its threshold.
     * @paramLabel _
     * @paramLabel activity
     */
    eventWillReachThresholdWarning(param1: DeviceActivity.DeviceActivityEvent.Name, activity: DeviceActivity.DeviceActivityName): void;
    /**
     * Creates a new monitor implemented by subclasses.
     */
    constructor();
}