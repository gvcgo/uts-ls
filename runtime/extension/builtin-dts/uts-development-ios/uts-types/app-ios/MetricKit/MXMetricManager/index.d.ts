import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as os from 'os';
import * as MetricKit from 'MetricKit';

/**
 * The shared object that registers you to receive metrics, creates logs for custom metrics, and gives access to past reports.
 */
export class MXMetricManager extends ObjectiveC.NSObject{
    /**
     * Returns an array of the daily metrics reports generated since the last allocation of the shared manager instance.
     */
    pastPayloads: MetricKit.MXMetricPayload[]
    /**
     * Returns an array of the diagnostic reports generated since the last allocation of the shared manager instance.
     */
    pastDiagnosticPayloads: MetricKit.MXDiagnosticPayload[]
    /**
     * An object that returns the shared metrics manager instance.
     */
    static shared: MetricKit.MXMetricManager
    /**
     * Returns a log handle used for writing custom metric events.
     * @paramLabel category
     */
    static makeLogHandle(category: Swift.String): os.OSLog;
    /**
     * Registers to receive a daily report of app metrics from the metrics manager.
     * @paramLabel _
     */
    add(param1: MetricKit.MXMetricManagerSubscriber): void;
    /**
     * Unsubscribes from daily reports of app metrics.
     * @paramLabel _
     */
    remove(param1: MetricKit.MXMetricManagerSubscriber): void;
    /**
     * Starts to measure an extended launch task with the given task identifier.
     * @paramLabel forTaskID
     */
    static extendLaunchMeasurement(forTaskID: MetricKit.MXLaunchTaskID): void;
    /**
     * Signals the end of an extended launch task.
     * @paramLabel forTaskID
     */
    static finishExtendedLaunchMeasurement(forTaskID: MetricKit.MXLaunchTaskID): void;
    constructor();
}