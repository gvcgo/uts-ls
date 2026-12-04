import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Swift from 'Swift';

/**
 * An object representing counts for the different types of background app exits.
 */
export class MXBackgroundExitData extends ObjectiveC.NSObject{
    /**
     * The number of times the app exited normally from the background.
     */
    cumulativeNormalAppExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the background for using too much memory.
     */
    cumulativeMemoryResourceLimitExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the background for using too much CPU time.
     */
    cumulativeCPUResourceLimitExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the background to free up memory.
     */
    cumulativeMemoryPressureExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the background for attempting an invalid memory access.
     */
    cumulativeBadAccessExitCount: Swift.Int
    /**
     * The number of times the app exited abnormally from the background.
     */
    cumulativeAbnormalExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the background for attempting to execute an illegal or undefined instruction.
     */
    cumulativeIllegalInstructionExitCount: Swift.Int
    /**
     * The number of times the system watchdog terminated the app from the background.
     */
    cumulativeAppWatchdogExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the background while being suspended and having file locks.
     */
    cumulativeSuspendedWithLockedFileExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the background for exceeding the allocated time for a background task.
     */
    cumulativeBackgroundTaskAssertionTimeoutExitCount: Swift.Int
    constructor();
}