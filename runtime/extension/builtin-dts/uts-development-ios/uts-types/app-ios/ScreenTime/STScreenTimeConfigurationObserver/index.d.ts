import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as ScreenTime from 'ScreenTime';

/**
 * The object you use to observe changes to the current configuration.
 */
export class STScreenTimeConfigurationObserver extends ObjectiveC.NSObject{
    /**
     * Creates a configuration observer that reports updates on the queue you specify.
     * @paramLabel updateQueue
     */
    constructor(updateQueue: Dispatch.DispatchQueue);
    /**
     * Starts observing changes to the current configuration.
     */
    startObserving(): void;
    /**
     * Stops observing changes to the current configuration.
     */
    stopObserving(): void;
    /**
     * The configuration being observed.
     */
    configuration: ScreenTime.STScreenTimeConfiguration
}