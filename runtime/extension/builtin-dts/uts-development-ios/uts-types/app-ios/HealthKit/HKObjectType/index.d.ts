import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * An abstract superclass with subclasses that identify a specific type of data for the HealthKit store.
 */
export class HKObjectType extends ObjectiveC.NSObject{
    /**
     * A unique string identifying the HealthKit object type.
     */
    identifier: Swift.String
    /**
     * Returns the shared quantity type for the provided identifier.
     * @paramLabel forIdentifier
     */
    static quantityType(forIdentifier: HealthKit.HKQuantityTypeIdentifier): HealthKit.HKQuantityType;
    /**
     * Returns the shared category type for the provided identifier.
     * @paramLabel forIdentifier
     */
    static categoryType(forIdentifier: HealthKit.HKCategoryTypeIdentifier): HealthKit.HKCategoryType;
    /**
     * Returns the shared characteristic type for the provided identifier.
     * @paramLabel forIdentifier
     */
    static characteristicType(forIdentifier: HealthKit.HKCharacteristicTypeIdentifier): HealthKit.HKCharacteristicType;
    /**
     * Returns the shared correlation type for the provided identifier.
     * @paramLabel forIdentifier
     */
    static correlationType(forIdentifier: HealthKit.HKCorrelationTypeIdentifier): HealthKit.HKCorrelationType;
    /**
     * Returns the shared document type for the provided identifier.
     * @paramLabel forIdentifier
     */
    static documentType(forIdentifier: HealthKit.HKDocumentTypeIdentifier): HealthKit.HKDocumentType;
    /**
     * Returns the shared series type for the provided identifier.
     * @paramLabel forIdentifier
     */
    static seriesType(forIdentifier: Swift.String): HealthKit.HKSeriesType;
    /**
     * Returns the shared 
 object.
     */
    static workoutType(): HealthKit.HKWorkoutType;
    /**
     * Returns the shared activity summary type.
     */
    static activitySummaryType(): HealthKit.HKActivitySummaryType;
    /**
     * Returns an audiogram sample type.
     */
    static audiogramSampleType(): HealthKit.HKAudiogramSampleType;
    /**
     * Returns the shared electrocardiogram type.
     */
    static electrocardiogramType(): HealthKit.HKElectrocardiogramType;
    static visionPrescriptionType(): HealthKit.HKPrescriptionType;
    requiresPerObjectAuthorization(): Swift.Bool;
    /**
     * Returns the shared clinical type for the provided identifier.
     * @paramLabel forIdentifier
     */
    static clinicalType(forIdentifier: HealthKit.HKClinicalTypeIdentifier): HealthKit.HKClinicalType;
}