export * from "./MonitoringError"

import * as DeviceActivity from 'DeviceActivity';

/**
 * A class that enables an application’s extension to start monitoring scheduled device activity.
 */
export class DeviceActivityCenter{
    /**
     * Creates an activity center to manage which device activities your application monitors.
     */
    constructor();
    /**
     * The activities that the application’s extension currently monitors.
     */
    activities: DeviceActivity.DeviceActivityName[]
    /**
     * Fetches the schedule of a device activity.
     * @paramLabel for
     */
    schedule(_for: DeviceActivity.DeviceActivityName): DeviceActivity.DeviceActivitySchedule;
    /**
     * Fetches the events of a device activity.
     * @paramLabel for
     */
    events(_for: DeviceActivity.DeviceActivityName): ;
    /**
     * Starts monitoring the specified device activity.
     * @paramLabel _
     * @paramLabel during
     * @paramLabel events
     */
    startMonitoring(param1: DeviceActivity.DeviceActivityName, during: DeviceActivity.DeviceActivitySchedule, events: ): void;
    /**
     * Stops monitoring the specified device activities.
     * @paramLabel _
     */
    stopMonitoring(param1: DeviceActivity.DeviceActivityName[]): void;
}