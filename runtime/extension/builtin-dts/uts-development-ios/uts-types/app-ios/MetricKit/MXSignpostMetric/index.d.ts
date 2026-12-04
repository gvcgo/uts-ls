import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Swift from 'Swift';

/**
 * An object representing a custom metric.
 */
export class MXSignpostMetric extends MetricKit.MXMetric{
    /**
     * The developer-specified name of the custom metric represented by the object.
     */
    signpostName: Swift.String
    /**
     * The developer-specified category of the custom metric represented by the object.
     */
    signpostCategory: Swift.String
    /**
     * The data captured for a custom metric.
     */
    signpostIntervalData: MetricKit.MXSignpostIntervalData
    /**
     * The total number of occurrences of the captured custom metric.
     */
    totalCount: Swift.Int
    constructor();
}