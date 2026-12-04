import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * A builder object for incrementally building a heartbeat series.
 */
export class HKHeartbeatSeriesBuilder extends HealthKit.HKSeriesBuilder{
    /**
     * The maximum number of heartbeats you can add to the sample.
     */
    static maximumCount: Swift.Int
    /**
     * Creates a new heartbeat series builder.
     * @paramLabel healthStore
     * @paramLabel device
     * @paramLabel start
     */
    constructor(healthStore: HealthKit.HKHealthStore, device: HealthKit.HKDevice, start: Foundation.Date);
    /**
     * Adds a heartbeat to the series.
     * @paramLabel sinceSeriesStartDate
     * @paramLabel precededByGap
     * @paramLabel completion
     */
    addHeartbeatWithTimeInterval(sinceSeriesStartDate: Swift.Double, precededByGap: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel at
     * @paramLabel precededByGap
     */
    addHeartbeat(at: Swift.Double, precededByGap: Swift.Bool): void;
    /**
     * Adds metadata to the sample.
     * @paramLabel _
     * @paramLabel completion
     */
    addMetadata(param1: , completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Adds metadata to the sample.
     * @paramLabel _
     */
    addMetadata(param1: ): void;
    /**
     * Finalizes the series and returns the resulting heartbeat series sample.
     * @paramLabel completion
     */
    finishSeries(completion: (param0: [HealthKit.HKHeartbeatSeriesSample, Error])=> void): void;
    /**
     * Finalizes the series and returns the resulting heartbeat series sample.
     */
    finishSeries(): HealthKit.HKHeartbeatSeriesSample;
}