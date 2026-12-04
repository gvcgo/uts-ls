import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A sample that stores an audiogram.
 */
export class HKAudiogramSample extends HealthKit.HKSample{
    /**
     * An array of sensitivity point objects.
     */
    sensitivityPoints: HealthKit.HKAudiogramSensitivityPoint[]
    /**
     * Creates a new audiogram sample.
     * @paramLabel sensitivityPoints
     * @paramLabel start
     * @paramLabel end
     * @paramLabel metadata
     */
    constructor(sensitivityPoints: HealthKit.HKAudiogramSensitivityPoint[], start: Foundation.Date, end: Foundation.Date, metadata: );
}