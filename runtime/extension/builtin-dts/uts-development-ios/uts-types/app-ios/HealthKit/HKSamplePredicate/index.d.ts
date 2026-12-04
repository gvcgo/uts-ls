import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

export class HKSamplePredicate<Sample>{
    /**
     * The type of samples that the query returns.
     */
    sampleType: HealthKit.HKSampleType
    /**
     * An optional predicate that further restricts the results that the query returns.
     */
    nsPredicate: Foundation.NSPredicate
    /**
     * Returns a sample predicate that matches audiogram samples.
     * @paramLabel _
     */
    static audiogram<Sample>(param1: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKAudiogramSample>;
    /**
     * Returns a sample predicate that matches category samples.
     * @paramLabel type
     * @paramLabel predicate
     */
    static categorySample<Sample>(type: HealthKit.HKCategoryType, predicate: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKCategorySample>;
    /**
     * Returns a sample predicate that matches clinical record samples.
     * @paramLabel type
     * @paramLabel predicate
     */
    static clinicalRecord<Sample>(type: HealthKit.HKClinicalType, predicate: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKClinicalRecord>;
    /**
     * Returns a sample predicate that matches samples that contain correlated data.
     * @paramLabel type
     * @paramLabel predicate
     */
    static correlation<Sample>(type: HealthKit.HKCorrelationType, predicate: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKCorrelation>;
    /**
     * Returns a sample predicate that matches electrocardiogram samples.
     * @paramLabel _
     */
    static electrocardiogram<Sample>(param1: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKElectrocardiogram>;
    /**
     * Returns a sample predicate that matches heartbeat series samples.
     * @paramLabel _
     */
    static heartbeatSeries<Sample>(param1: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKHeartbeatSeriesSample>;
    /**
     * Returns a sample predicate that matches quantity samples.
     * @paramLabel type
     * @paramLabel predicate
     */
    static quantitySample<Sample>(type: HealthKit.HKQuantityType, predicate: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKQuantitySample>;
    /**
     * Returns a sample predicate that matches samples.
     * @paramLabel type
     * @paramLabel predicate
     */
    static sample<Sample>(type: HealthKit.HKSampleType, predicate: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKSample>;
    /**
     * Returns a sample predicate that matches workout samples.
     * @paramLabel _
     */
    static workout<Sample>(param1: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKWorkout>;
    /**
     * Returns a sample predicate that matches samples containing workout route data.
     * @paramLabel _
     */
    static workoutRoute<Sample>(param1: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKWorkoutRoute>;
    /**
     * Retrurns a hash value for the sample predicate.
     * @paramLabel into
     */
    hash<Sample>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * @paramLabel _
     */
    static visionPrescription<Sample>(param1: Foundation.NSPredicate): HealthKit.HKSamplePredicate<HealthKit.HKVisionPrescription>;
}