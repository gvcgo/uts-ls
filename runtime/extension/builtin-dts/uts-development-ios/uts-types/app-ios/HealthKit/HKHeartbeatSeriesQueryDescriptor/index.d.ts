export * from "./Results"
export * from "./Heartbeat"

import * as HealthKit from 'HealthKit';

/**
 * A query interface that reads the heartbeat series data stored in a heartbeat sample using Swift concurrency.
 */
export class HKHeartbeatSeriesQueryDescriptor{
    /**
     * The sample containing the heartbeat series.
     */
    sample: HealthKit.HKHeartbeatSeriesSample
    /**
     * Creates a heartbeat series query descriptor.
     * @paramLabel _
     */
    constructor(param1: HealthKit.HKHeartbeatSeriesSample);
    /**
     * Runs a one-shot query that returns an asynchronous sequence of data representing individual heartbeats.
     * @paramLabel for
     */
    results(_for: HealthKit.HKHealthStore): HealthKit.HKHeartbeatSeriesQueryDescriptor.Results;
}