import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetricKit from 'MetricKit';

/**
 * An object representing a diagnostic report for an app that is too busy to handle user input responsively.
 */
export class MXHangDiagnostic extends MetricKit.MXDiagnostic{
    /**
     * The call stack for the app hang report.
     */
    callStackTree: MetricKit.MXCallStackTree
    /**
     * The amount of time the app is busy and unable to respond to user interaction.
     */
    hangDuration: Foundation.Measurement<Foundation.UnitDuration>
    constructor();
}