import * as HealthKit from 'HealthKit';
import * as Self from 'Self';

/**
 * A protocol that defines a method for running queries that returns results using an asynchronous sequence.
 */
export interface HKAsyncSequenceQuery<Self.Sequence>{
    /**
     * Initiates a query that returns its results using an asynchronous sequence.
     * @paramLabel for
     */
    results<HKAsyncSequenceQuery>(_for: HealthKit.HKHealthStore): Self.Sequence;
}