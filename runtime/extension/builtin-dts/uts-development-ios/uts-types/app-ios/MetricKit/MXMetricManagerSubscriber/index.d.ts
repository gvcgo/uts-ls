import * as MetricKit from 'MetricKit';

/**
 * A protocol defining a method for receiving a daily metrics report.
 */
export interface MXMetricManagerSubscriber<MXMetricManagerSubscriber> extends NSObjectProtocol{
    /**
     * Delivers new diagnostic reports to the object registered with the metrics manager.
     * @paramLabel _
     */
    didReceive<MXMetricManagerSubscriber>(param1: MetricKit.MXMetricPayload[]): void;
    /**
     * Delivers new diagnostic reports to the object registered with the metrics manager.
     * @paramLabel _
     */
    didReceive<MXMetricManagerSubscriber>(param1: MetricKit.MXDiagnosticPayload[]): void;
}