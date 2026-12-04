import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MXHistogramBucket<UnitType> extends ObjectiveC.NSObject{
    /**
     * The value of the starting measurement for the bucket.
     */
    bucketStart: Foundation.Measurement<UnitType>
    /**
     * The value of the ending measurement for the bucket.
     */
    bucketEnd: Foundation.Measurement<UnitType>
    /**
     * An integer representing the number of samples in the bucket.
     */
    bucketCount: Swift.Int
    constructor<UnitType>();
}