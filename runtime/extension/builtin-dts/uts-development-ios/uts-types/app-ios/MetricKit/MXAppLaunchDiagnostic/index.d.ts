import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetricKit from 'MetricKit';

/**
 * A diagnostic subclass that encapsulates app launch diagnostic reports.
 */
export class MXAppLaunchDiagnostic extends MetricKit.MXDiagnostic{
    /**
     * The call stack tree associated with the app launch.
     */
    callStackTree: MetricKit.MXCallStackTree
    /**
     * The total app launch duration.
     */
    launchDuration: Foundation.Measurement<Foundation.UnitDuration>
    constructor();
}