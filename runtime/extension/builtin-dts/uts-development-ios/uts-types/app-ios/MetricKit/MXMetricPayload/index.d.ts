import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that encapsulates a daily metrics report.
 */
export class MXMetricPayload extends ObjectiveC.NSObject{
    /**
     * The version of the app on the device at the end of the reporting period.
     */
    latestApplicationVersion: Swift.String
    /**
     * A Boolean indicating if the version of the app changed at least once during the reporting period.
     */
    includesMultipleApplicationVersions: Swift.Bool
    /**
     * The starting time of the reporting period.
     */
    timeStampBegin: Foundation.Date
    /**
     * The ending time of the reporting period.
     */
    timeStampEnd: Foundation.Date
    /**
     * The CPU metrics for the reporting period.
     */
    cpuMetrics: MetricKit.MXCPUMetric
    /**
     * The GPU metrics for the reporting period.
     */
    gpuMetrics: MetricKit.MXGPUMetric
    /**
     * The cellular condition measurements for the reporting period.
     */
    cellularConditionMetrics: MetricKit.MXCellularConditionMetric
    /**
     * The app foreground and background time metrics for the reporting period.
     */
    applicationTimeMetrics: MetricKit.MXAppRunTimeMetric
    /**
     * The location-tracking activity for the reporting period.
     */
    locationActivityMetrics: MetricKit.MXLocationActivityMetric
    /**
     * The network-transfer activity for the reporting period.
     */
    networkTransferMetrics: MetricKit.MXNetworkTransferMetric
    /**
     * The app launch and resume metrics for the reporting period.
     */
    applicationLaunchMetrics: MetricKit.MXAppLaunchMetric
    /**
     * The metrics indicating an app's responsiveness to user interaction for the reporting period.
     */
    applicationResponsivenessMetrics: MetricKit.MXAppResponsivenessMetric
    /**
     * The storage metrics for the reporting period.
     */
    diskIOMetrics: MetricKit.MXDiskIOMetric
    /**
     * The memory metrics for the reporting period.
     */
    memoryMetrics: MetricKit.MXMemoryMetric
    /**
     * The display metrics for the reporting period.
     */
    displayMetrics: MetricKit.MXDisplayMetric
    /**
     * The metrics for the responsiveness of app animations for the reporting period.
     */
    animationMetrics: MetricKit.MXAnimationMetric
    /**
     * The app foreground and background exit metrics for the reporting period.
     */
    applicationExitMetrics: MetricKit.MXAppExitMetric
    /**
     * An array of the custom metrics for the reporting period.
     */
    signpostMetrics: MetricKit.MXSignpostMetric[]
    /**
     * A set of system-level information for the device.
     */
    metaData: MetricKit.MXMetaData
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