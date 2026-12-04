import * as HealthKit from 'HealthKit';

export class HKSourceQueryDescriptor<Sample>{
    /**
     * A predicate that limits the data used by the query.
     */
    predicate: HealthKit.HKSamplePredicate<Sample>
    /**
     * Creates a source query descriptor.
     * @paramLabel predicate
     */
    constructor<Sample>(predicate: HealthKit.HKSamplePredicate<Sample>);
    /**
     * Runs a one-shot query that asynchronously returns a snapshot of all the sources that saved matching data.
     * @paramLabel for
     */
    result<Sample>(_for: HealthKit.HKHealthStore): HealthKit.HKSource[];
}