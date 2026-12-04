export * from "./Result"

import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A query that returns the underlying voltage measurements for an electrocardiogram sample.
 */
export class HKElectrocardiogramQuery extends HealthKit.HKQuery{
    /**
     * Creates a new electrocardiogram query object.
     * @paramLabel _
     * @paramLabel dataHandler
     */
    constructor(param1: HealthKit.HKElectrocardiogram, dataHandler: (param0: [HealthKit.HKElectrocardiogramQuery, HealthKit.HKElectrocardiogramQuery.Result])=> void);
}