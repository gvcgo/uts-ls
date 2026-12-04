import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';

/**
 * An object representing metrics about the condition of the cellular network.
 */
export class MXCellularConditionMetric extends MetricKit.MXMetric{
    /**
     * An object representing the distribution of the different levels of connectivity to the cellular network.
     */
    histogrammedCellularConditionTime: MetricKit.MXHistogram<MetricKit.MXUnitSignalBars>
    constructor();
}