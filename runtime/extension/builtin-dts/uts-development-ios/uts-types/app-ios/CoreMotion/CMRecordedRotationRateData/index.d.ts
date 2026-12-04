import * as ObjectiveC from 'ObjectiveC';
import * as CoreMotion from 'CoreMotion';
import * as Foundation from 'Foundation';

/**
 * A data object that contains a single rotation-rate measurement at a specific time.
 */
export class CMRecordedRotationRateData extends CoreMotion.CMRotationRateData{
    /**
     * The time when the gyroscope measured the rotation data.
     */
    startDate: Foundation.Date
    constructor();
}