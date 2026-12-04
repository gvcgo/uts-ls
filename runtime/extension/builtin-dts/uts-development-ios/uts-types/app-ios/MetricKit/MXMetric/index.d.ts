import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * An abstract data class for a metric.
 */
export class MXMetric extends ObjectiveC.NSObject{
    /**
     * Returns the contents of the metric in JSON format.
     */
    jsonRepresentation(): Foundation.Data;
    dictionaryRepresentation(): ;
    constructor();
}