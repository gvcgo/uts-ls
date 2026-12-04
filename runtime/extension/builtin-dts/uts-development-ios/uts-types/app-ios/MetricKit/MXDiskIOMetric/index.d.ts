import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An object representing metrics about disk usage.
 */
export class MXDiskIOMetric extends MetricKit.MXMetric{
    /**
     * The total amount of data written to disk or other long term storage.
     */
    cumulativeLogicalWrites: Foundation.Measurement<Foundation.UnitInformationStorage>
    constructor();
}