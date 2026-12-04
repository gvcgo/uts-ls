import * as HealthKit from 'HealthKit';
import * as Self from 'Self';

/**
 * A protocol that defines an asynchronous method for running queries.
 */
export interface HKAsyncQuery{
    /**
     * Runs a one-shot query and asynchronously returns a snapshot of the current matching results.
     * @paramLabel for
     */
    result<HKAsyncQuery>(_for: HealthKit.HKHealthStore): Self.Output;
}