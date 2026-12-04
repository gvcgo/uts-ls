import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

export class HKSampleQueryDescriptor<Sample>{
    /**
     * An array of sample predicates that define the type of data that the query returns.
     */
    predicates: HealthKit.HKSamplePredicate<Sample>[]
    /**
     * An array that specifies the order of the results that the query returns.
     */
    sortDescriptors: Foundation.SortDescriptor<Sample>[]
    /**
     * The maximum number of samples that the query returns.
     */
    limit: Swift.Int
    /**
     * Creates a sample query descriptor.
     * @paramLabel predicates
     * @paramLabel sortDescriptors
     * @paramLabel limit
     */
    constructor<Sample>(predicates: HealthKit.HKSamplePredicate<Sample>[], sortDescriptors: Foundation.SortDescriptor<Sample>[], limit: Swift.Int);
    /**
     * Runs a one-shot query and asynchronously returns a snapshot of the current matching results.
     * @paramLabel for
     */
    result<Sample>(_for: HealthKit.HKHealthStore): Sample[];
}