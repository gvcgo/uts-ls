import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetricKit from 'MetricKit';

/**
 * An object representing a diagnostic report for a fatal or nonfatal CPU exception.
 */
export class MXCPUExceptionDiagnostic extends MetricKit.MXDiagnostic{
    /**
     * The app call stack associated with the CPU exception.
     */
    callStackTree: MetricKit.MXCallStackTree
    /**
     * The total CPU time used during the exception.
     */
    totalCPUTime: Foundation.Measurement<Foundation.UnitDuration>
    /**
     * The total time the app was sampled during the exception.
     */
    totalSampledTime: Foundation.Measurement<Foundation.UnitDuration>
    constructor();
}