export * from "./ThermalState"
export * from "./ActivityOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A collection of information about the current process.
 */
export class ProcessInfo extends ObjectiveC.NSObject{
    /**
     * Returns the process information agent for the process.
     */
    static processInfo: Foundation.ProcessInfo
    /**
     * The variable names (keys) and their values in the environment from which the process was launched.
     */
    environment: 
    /**
     * Array of strings with the command-line arguments for the process.
     */
    arguments: Swift.String[]
    /**
     * The name of the host computer on which the process is executing.
     */
    hostName: Swift.String
    /**
     * The name of the process.
     */
    processName: Swift.String
    /**
     * The identifier of the process (often called process ID).
     */
    processIdentifier: Swift.Int32
    /**
     * Global unique identifier for the process.
     */
    globallyUniqueString: Swift.String
    /**
     * Returns a constant to indicate the operating system on which the process is executing.
     */
    operatingSystem(): Swift.Int;
    /**
     * Returns a string containing the name of the operating system on which the process is executing.
     */
    operatingSystemName(): Swift.String;
    /**
     * A string containing the version of the operating system on which the process is executing.
     */
    operatingSystemVersionString: Swift.String
    /**
     * The version of the operating system on which the process is executing.
     */
    operatingSystemVersion: Foundation.OperatingSystemVersion
    /**
     * The number of processing cores available on the computer.
     */
    processorCount: Swift.Int
    /**
     * The number of active processing cores available on the computer.
     */
    activeProcessorCount: Swift.Int
    /**
     * The amount of physical memory on the computer in bytes.
     */
    physicalMemory: Swift.UInt64
    /**
     * Returns a Boolean value indicating whether the version of the operating system on which the process is executing is the same or later than the given version.
     * @paramLabel _
     */
    isOperatingSystemAtLeast(param1: Foundation.OperatingSystemVersion): Swift.Bool;
    /**
     * The amount of time the system has been awake since the last time it was restarted.
     */
    systemUptime: Swift.Double
    constructor();
    /**
     * Posts when the thermal state of the system changes.
     */
    static thermalStateDidChangeNotification: Foundation.NSNotification.Name
    /**
     * Begin an activity using the given options and reason.
     * @paramLabel options
     * @paramLabel reason
     */
    beginActivity(options: Foundation.ProcessInfo.ActivityOptions, reason: Swift.String): ObjectiveC.NSObjectProtocol;
    /**
     * Ends the given activity.
     * @paramLabel _
     */
    endActivity(param1: ObjectiveC.NSObjectProtocol): void;
    /**
     * Synchronously perform an activity defined by a given block using the given options.
     * @paramLabel options
     * @paramLabel reason
     * @paramLabel using
     */
    performActivity(options: Foundation.ProcessInfo.ActivityOptions, reason: Swift.String, using: (param0: void)=> void): void;
    /**
     * Performs the specified block asynchronously and notifies you if the process is about to be suspended.
     * @paramLabel withReason
     * @paramLabel using
     */
    performExpiringActivity(withReason: Swift.String, using: (param0: (Swift.Bool))=> void): void;
    /**
     * The current thermal state of the system.
     */
    thermalState: Foundation.ProcessInfo.ThermalState
    /**
     * A Boolean value that indicates the current state of Low Power Mode.
     */
    isLowPowerModeEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the process originated as an iOS app and runs on macOS.
     */
    isMacCatalystApp: Swift.Bool
    /**
     * A Boolean value that indicates whether the process is an iPhone or iPad app running on a Mac.
     */
    isiOSAppOnMac: Swift.Bool
}