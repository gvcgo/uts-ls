import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetricKit from 'MetricKit';

/**
 * An object representing a diagnostic report for a disk write exception.
 */
export class MXDiskWriteExceptionDiagnostic extends MetricKit.MXDiagnostic{
    /**
     * The call stack for the disk write exception.
     */
    callStackTree: MetricKit.MXCallStackTree
    /**
     * The total amount of data written to disk or other long-term storage during the disk write exception.
     */
    totalWritesCaused: Foundation.Measurement<Foundation.UnitInformationStorage>
    constructor();
}