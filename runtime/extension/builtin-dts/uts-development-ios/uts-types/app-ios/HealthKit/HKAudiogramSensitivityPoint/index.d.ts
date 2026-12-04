import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';

/**
 * A hearing sensitivity reading associated with a hearing test.
 */
export class HKAudiogramSensitivityPoint extends ObjectiveC.NSObject{
    /**
     * The frequency tested in the hearing test.
     */
    frequency: HealthKit.HKQuantity
    /**
     * The sensitivity of the left ear.
     */
    leftEarSensitivity: HealthKit.HKQuantity
    /**
     * The sensitivity of the right ear.
     */
    rightEarSensitivity: HealthKit.HKQuantity
    /**
     * Creates a new sensitivity point.
     * @paramLabel frequency
     * @paramLabel leftEarSensitivity
     * @paramLabel rightEarSensitivity
     */
    constructor(frequency: HealthKit.HKQuantity, leftEarSensitivity: HealthKit.HKQuantity, rightEarSensitivity: HealthKit.HKQuantity);
}