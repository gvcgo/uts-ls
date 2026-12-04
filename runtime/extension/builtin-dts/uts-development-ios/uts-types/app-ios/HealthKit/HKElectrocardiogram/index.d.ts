export * from "./VoltageMeasurement"
export * from "./SymptomsStatus"
export * from "./Classification"
export * from "./Lead"

import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * A sample for electrocardiogram data.
 */
export class HKElectrocardiogram extends HealthKit.HKSample{
    /**
     * The number of voltage measurements associated with this sample.
     */
    numberOfVoltageMeasurements: Swift.Int
    /**
     * The frequency at which the Apple Watch sampled the voltage.
     */
    samplingFrequency: HealthKit.HKQuantity
    /**
     * The ECG’s classification.
     */
    classification: HealthKit.HKElectrocardiogram.Classification
    /**
     * The user’s average heart rate during the ECG.
     */
    averageHeartRate: HealthKit.HKQuantity
    /**
     * A value that indicates whether the user entered a symptom when they recorded the ECG.
     */
    symptomsStatus: HealthKit.HKElectrocardiogram.SymptomsStatus
}