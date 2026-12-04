import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MXAverage<UnitType> extends ObjectiveC.NSObject{
    /**
     * The value of the average.
     */
    averageMeasurement: Foundation.Measurement<UnitType>
    /**
     * The number of samples used to calculate the average.
     */
    sampleCount: Swift.Int
    /**
     * The standard deviation of the distribution of values used to calculate the average.
     */
    standardDeviation: Swift.Double
    constructor<UnitType>();
}