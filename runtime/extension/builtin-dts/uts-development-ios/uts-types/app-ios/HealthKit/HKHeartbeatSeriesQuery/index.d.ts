import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * A query that returns the heartbeat data contained in a heartbeat series sample.
 */
export class HKHeartbeatSeriesQuery extends HealthKit.HKQuery{
    /**
     * Creates a new heartbeat series query.
     * @paramLabel heartbeatSeries
     * @paramLabel dataHandler
     */
    constructor(heartbeatSeries: HealthKit.HKHeartbeatSeriesSample, dataHandler: (param0: [HealthKit.HKHeartbeatSeriesQuery, Swift.Double, Swift.Bool, Swift.Bool, Error])=> void);
}