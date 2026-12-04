export * from "./Results"

import * as HealthKit from 'HealthKit';

/**
 * A query interface that reads the underlying voltage measurements for an electrocardiogram sample using Swift concurrency.
 */
export class HKElectrocardiogramQueryDescriptor{
    /**
     * The sample that contains the voltage measurements.
     */
    electrocardiogram: HealthKit.HKElectrocardiogram
    /**
     * Creates a query descriptor that reads voltage measurements from the provided electrocardiogram sample.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKElectrocardiogram);
    /**
     * Runs a one-shot query that returns an asynchronous sequence of data representing individual heartbeats.
     * @paramLabel for
     */
    results(_for: HealthKit.HKHealthStore): HealthKit.HKElectrocardiogramQueryDescriptor.Results;
}