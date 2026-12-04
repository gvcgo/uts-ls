import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * An abstract class for all the query classes in HealthKit.
 */
export class HKQuery extends ObjectiveC.NSObject{
    /**
     * The type of objects being queried.
     */
    objectType: HealthKit.HKObjectType
    /**
     * The type of objects being queried.
     */
    sampleType: HealthKit.HKSampleType
    /**
     * A predicate used to filter the objects returned from the HealthKit store.
     */
    predicate: Foundation.NSPredicate
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel withMetadataKey
     */
    static predicateForObjects(withMetadataKey: Swift.String): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel withMetadataKey
     * @paramLabel allowedValues
     */
    static predicateForObjects(withMetadataKey: Swift.String, allowedValues: any[]): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel withMetadataKey
     * @paramLabel operatorType
     * @paramLabel value
     */
    static predicateForObjects(withMetadataKey: Swift.String, operatorType: Foundation.NSComparisonPredicate.Operator, value: any): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel from
     */
    static predicateForObjects(from: HealthKit.HKSource): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel from
     */
    static predicateForObjects(from: Swift.Set<HealthKit.HKSource>): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel from
     */
    static predicateForObjects(from: Swift.Set<HealthKit.HKSourceRevision>): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel from
     */
    static predicateForObjects(from: Swift.Set<HealthKit.HKDevice>): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel withDeviceProperty
     * @paramLabel allowedValues
     */
    static predicateForObjects(withDeviceProperty: Swift.String, allowedValues: Swift.Set<Swift.String>): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches an object with the specified universally unique identifier (UUID).
     * @paramLabel with
     */
    static predicateForObject(_with: Foundation.UUID): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel with
     */
    static predicateForObjects(_with: Swift.Set<Foundation.UUID>): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches all objects that are not associated with a HealthKit correlation.
     */
    static predicateForObjectsWithNoCorrelation(): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches any objects that have been associated with the provided workout.
     * @paramLabel from
     */
    static predicateForObjects(from: HealthKit.HKWorkout): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches symptom samples associated with the specified electrocardiogram.
     * @paramLabel electrocardiogram
     */
    static predicateForObjectsAssociated(electrocardiogram: HealthKit.HKElectrocardiogram): Foundation.NSPredicate;
    /**
     * Returns a predicate for samples whose start and end dates fall within the specified time interval.
     * @paramLabel withStart
     * @paramLabel end
     * @paramLabel options
     */
    static predicateForSamples(withStart: Foundation.Date, end: Foundation.Date, options: HealthKit.HKQueryOptions): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches samples based on the target quantity.
     * @paramLabel with
     * @paramLabel quantity
     */
    static predicateForQuantitySamples(_with: Foundation.NSComparisonPredicate.Operator, quantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that checks a category sample’s value.
     * @paramLabel with
     * @paramLabel value
     */
    static predicateForCategorySamples(_with: Foundation.NSComparisonPredicate.Operator, value: Swift.Int): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel with
     */
    static predicateForWorkouts(_with: HealthKit.HKWorkoutActivityType): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel with
     * @paramLabel duration
     */
    static predicateForWorkouts(_with: Foundation.NSComparisonPredicate.Operator, duration: Swift.Double): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel with
     * @paramLabel totalEnergyBurned
     */
    static predicateForWorkouts(_with: Foundation.NSComparisonPredicate.Operator, totalEnergyBurned: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel with
     * @paramLabel totalDistance
     */
    static predicateForWorkouts(_with: Foundation.NSComparisonPredicate.Operator, totalDistance: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel with
     * @paramLabel totalSwimmingStrokeCount
     */
    static predicateForWorkouts(_with: Foundation.NSComparisonPredicate.Operator, totalSwimmingStrokeCount: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel with
     * @paramLabel totalFlightsClimbed
     */
    static predicateForWorkouts(_with: Foundation.NSComparisonPredicate.Operator, totalFlightsClimbed: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel sumQuantity
     */
    static predicateForWorkouts(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, sumQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel minimumQuantity
     */
    static predicateForWorkouts(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, minimumQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel maximumQuantity
     */
    static predicateForWorkouts(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, maximumQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel averageQuantity
     */
    static predicateForWorkouts(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, averageQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching workout activities based the sum of an associated quantity type.
     * @paramLabel workoutActivityType
     */
    static predicateForWorkoutActivities(workoutActivityType: HealthKit.HKWorkoutActivityType): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching workout activities based the sum of an associated quantity type.
     * @paramLabel operatorType
     * @paramLabel duration
     */
    static predicateForWorkoutActivities(operatorType: Foundation.NSComparisonPredicate.Operator, duration: Swift.Double): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching workout activities based the sum of an associated quantity type.
     * @paramLabel start
     * @paramLabel end
     * @paramLabel options
     */
    static predicateForWorkoutActivities(start: Foundation.Date, end: Foundation.Date, options: HealthKit.HKQueryOptions): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching workout activities based the sum of an associated quantity type.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel sumQuantity
     */
    static predicateForWorkoutActivities(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, sumQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching workout activities based the sum of an associated quantity type.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel minimumQuantity
     */
    static predicateForWorkoutActivities(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, minimumQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching workout activities based the sum of an associated quantity type.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel maximumQuantity
     */
    static predicateForWorkoutActivities(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, maximumQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching workout activities based the sum of an associated quantity type.
     * @paramLabel operatorType
     * @paramLabel quantityType
     * @paramLabel averageQuantity
     */
    static predicateForWorkoutActivities(operatorType: Foundation.NSComparisonPredicate.Operator, quantityType: HealthKit.HKQuantityType, averageQuantity: HealthKit.HKQuantity): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches workout samples based on the number of strokes while swimming.
     * @paramLabel activityPredicate
     */
    static predicateForWorkouts(activityPredicate: Foundation.NSPredicate): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches the activity summary for the specified day. 
     * @paramLabel with
     */
    static predicateForActivitySummary(_with: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Returns a predicate for matching all the activity summaries that fall between the days identified by the start and end date components.
     * @paramLabel forActivitySummariesBetweenStart
     * @paramLabel end
     */
    static predicate(forActivitySummariesBetweenStart: Foundation.DateComponents, end: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Returns a predicate for a specific FHIR type.
     * @paramLabel withFHIRResourceType
     */
    static predicateForClinicalRecords(withFHIRResourceType: HealthKit.HKFHIRResourceType): Foundation.NSPredicate;
    /**
     * Returns a predicate for a specific FHIR type.
     * @paramLabel from
     * @paramLabel fhirResourceType
     * @paramLabel identifier
     */
    static predicateForClinicalRecords(from: HealthKit.HKSource, fhirResourceType: HealthKit.HKFHIRResourceType, identifier: Swift.String): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches electrocardiogram samples with the specified symptom status.
     * @paramLabel classification
     */
    static predicateForElectrocardiograms(classification: HealthKit.HKElectrocardiogram.Classification): Foundation.NSPredicate;
    /**
     * Returns a predicate that matches electrocardiogram samples with the specified symptom status.
     * @paramLabel symptomsStatus
     */
    static predicateForElectrocardiograms(symptomsStatus: HealthKit.HKElectrocardiogram.SymptomsStatus): Foundation.NSPredicate;
    /**
     * Returns a predicate that finds verifiable health records with a relevant date within the specified range.
     * @paramLabel withRelevantDateWithin
     */
    static predicateForVerifiableClinicalRecords(withRelevantDateWithin: Foundation.DateInterval): Foundation.NSPredicate;
}