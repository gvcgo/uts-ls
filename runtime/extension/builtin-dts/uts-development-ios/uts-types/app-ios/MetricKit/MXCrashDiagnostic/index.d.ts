import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MetricKit from 'MetricKit';

/**
 * An object representing a diagnostic report for an app crash.
 */
export class MXCrashDiagnostic extends MetricKit.MXDiagnostic{
    /**
     * The call stack for the crash.
     */
    callStackTree: MetricKit.MXCallStackTree
    /**
     * The reason the app was terminated as a human-readable string.
     */
    terminationReason: Swift.String
    /**
     * Information about the region of memory an app accessed incorrectly, resulting in a bad-access crash.
     */
    virtualMemoryRegionInfo: Swift.String
    /**
     * The Mach exception type of the crash.
     */
    exceptionType: Foundation.NSNumber
    /**
     * The encoded processor-specific information for the crash. 
     */
    exceptionCode: Foundation.NSNumber
    /**
     * The signal associated with the crash.
     */
    signal: Foundation.NSNumber
    constructor();
}