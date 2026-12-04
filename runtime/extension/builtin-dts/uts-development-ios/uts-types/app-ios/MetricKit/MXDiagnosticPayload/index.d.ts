import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetricKit from 'MetricKit';

/**
 * An object that encapsulates a diagnostic report.
 */
export class MXDiagnosticPayload extends ObjectiveC.NSObject{
    /**
     * The diagnostic reports for fatal and nonfatal CPU exceptions for the app during the reporting period.
     */
    cpuExceptionDiagnostics: MetricKit.MXCPUExceptionDiagnostic[]
    /**
     * The diagnostic reports for disk write exceptions for the app during the reporting period.
     */
    diskWriteExceptionDiagnostics: MetricKit.MXDiskWriteExceptionDiagnostic[]
    /**
     * The diagnostic reports for times when the app was too busy to handle input responsively during the reporting period.
     */
    hangDiagnostics: MetricKit.MXHangDiagnostic[]
    /**
     * The diagnostic reports for the app launch time.
     */
    appLaunchDiagnostics: MetricKit.MXAppLaunchDiagnostic[]
    /**
     * The diagnostic reports for app crashes during the reporting period.
     */
    crashDiagnostics: MetricKit.MXCrashDiagnostic[]
    /**
     * The starting time of the reporting period.
     */
    timeStampBegin: Foundation.Date
    /**
     * The ending time of the reporting period.
     */
    timeStampEnd: Foundation.Date
    /**
     * Returns the contents of the payload in JSON format.
     */
    jsonRepresentation(): Foundation.Data;
    /**
     * Returns the results of the payload as a dictionary.
     */
    dictionaryRepresentation(): ;
    constructor();
}