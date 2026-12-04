import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Swift from 'Swift';

/**
 * An object representing counts for the different types of foreground app exits.
 */
export class MXForegroundExitData extends ObjectiveC.NSObject{
    /**
     * The number of times the app exited normally from the foreground.
     */
    cumulativeNormalAppExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the foreground for using too much memory.
     */
    cumulativeMemoryResourceLimitExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the foreground for attempting an invalid memory access.
     */
    cumulativeBadAccessExitCount: Swift.Int
    /**
     * The number of times the app exited abnormally from the foreground.
     */
    cumulativeAbnormalExitCount: Swift.Int
    /**
     * The number of times the system terminated the app from the foreground for attempting to execute an illegal or undefined instruction.
     */
    cumulativeIllegalInstructionExitCount: Swift.Int
    /**
     * The number of times the system watchdog terminated the app from the foreground.
     */
    cumulativeAppWatchdogExitCount: Swift.Int
    constructor();
}