import * as ObjectiveC from 'ObjectiveC';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class MXHistogram<UnitType> extends ObjectiveC.NSObject{
    /**
     * The total number of buckets in the histogram.
     */
    totalBucketCount: Swift.Int
    /**
     * An enumerator for the buckets containing the data in the histogram.
     */
    bucketEnumerator: Foundation.NSEnumerator
    constructor<UnitType>();
}