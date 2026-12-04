import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * The access point for all data managed by HealthKit. 
 */
export class HKHealthStore extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value that indicates whether HealthKit is available on this device.
     */
    static isHealthDataAvailable(): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the current device supports clinical records.
     */
    supportsHealthRecords(): Swift.Bool;
    /**
     * Returns the app’s authorization status for sharing the specified data type.
     * @paramLabel for
     */
    authorizationStatus(_for: HealthKit.HKObjectType): HealthKit.HKAuthorizationStatus;
    /**
     * Asynchronously requests permission to save and read the specified data types.
     * @paramLabel toShare
     * @paramLabel read
     * @paramLabel completion
     */
    requestAuthorization(toShare: Swift.Set<HealthKit.HKSampleType>, read: Swift.Set<HealthKit.HKObjectType>, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel toShare
     * @paramLabel read
     */
    __requestAuthorization(toShare: Swift.Set<HealthKit.HKSampleType>, read: Swift.Set<HealthKit.HKObjectType>): void;
    /**
     * @paramLabel for
     * @paramLabel predicate
     * @paramLabel completion
     */
    requestPerObjectReadAuthorization(_for: HealthKit.HKObjectType, predicate: Foundation.NSPredicate, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel for
     * @paramLabel predicate
     */
    requestPerObjectReadAuthorization(_for: HealthKit.HKObjectType, predicate: Foundation.NSPredicate): void;
    /**
     * Indicates whether the system presents the user with a permission sheet if your app requests authorization for the provided types.
     * @paramLabel toShare
     * @paramLabel read
     * @paramLabel completion
     */
    getRequestStatusForAuthorization(toShare: Swift.Set<HealthKit.HKSampleType>, read: Swift.Set<HealthKit.HKObjectType>, completion: (param0: [HealthKit.HKAuthorizationRequestStatus, Error])=> void): void;
    /**
     * @paramLabel toShare
     * @paramLabel read
     */
    statusForAuthorizationRequest(toShare: Swift.Set<HealthKit.HKSampleType>, read: Swift.Set<HealthKit.HKObjectType>): HealthKit.HKAuthorizationRequestStatus;
    /**
     * Requests permission to save and read the data types specified by an extension.
     * @paramLabel completion
     */
    handleAuthorizationForExtension(completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Requests permission to save and read the data types specified by an extension.
     */
    handleAuthorizationForExtension(): void;
    /**
     * Returns the earliest date permitted for samples.
     */
    earliestPermittedSampleDate(): Foundation.Date;
    /**
     * Saves an array of objects to the HealthKit store.
     * @paramLabel _
     * @paramLabel withCompletion
     */
    save(param1: HealthKit.HKObject, withCompletion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Saves an array of objects to the HealthKit store.
     * @paramLabel _
     */
    save(param1: HealthKit.HKObject): void;
    /**
     * Saves an array of objects to the HealthKit store.
     * @paramLabel _
     * @paramLabel withCompletion
     */
    save(param1: HealthKit.HKObject[], withCompletion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Saves an array of objects to the HealthKit store.
     * @paramLabel _
     */
    save(param1: HealthKit.HKObject[]): void;
    /**
     * Deletes the specified objects from the HealthKit store.
     * @paramLabel _
     * @paramLabel withCompletion
     */
    delete(param1: HealthKit.HKObject, withCompletion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Deletes the specified objects from the HealthKit store.
     * @paramLabel _
     */
    delete(param1: HealthKit.HKObject): void;
    /**
     * Deletes the specified objects from the HealthKit store.
     * @paramLabel _
     * @paramLabel withCompletion
     */
    delete(param1: HealthKit.HKObject[], withCompletion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Deletes the specified objects from the HealthKit store.
     * @paramLabel _
     */
    delete(param1: HealthKit.HKObject[]): void;
    /**
     * Deletes objects saved by this application that match the provided type and predicate.
     * @paramLabel of
     * @paramLabel predicate
     * @paramLabel withCompletion
     */
    deleteObjects(of: HealthKit.HKObjectType, predicate: Foundation.NSPredicate, withCompletion: (param0: [Swift.Bool, Swift.Int, Error])=> void): void;
    /**
     * Deletes objects saved by this application that match the provided type and predicate.
     * @paramLabel of
     * @paramLabel predicate
     */
    deleteObjects(of: HealthKit.HKObjectType, predicate: Foundation.NSPredicate): Swift.Int;
    /**
     * Starts executing the provided query.
     * @paramLabel _
     */
    execute(param1: HealthKit.HKQuery): void;
    /**
     * Stops a long-running query.
     * @paramLabel _
     */
    stop(param1: HealthKit.HKQuery): void;
    /**
     * Calculates the active and resting energy burned based on the total energy burned over the given duration.
     * @paramLabel _
     * @paramLabel start
     * @paramLabel end
     * @paramLabel resultsHandler
     */
    splitTotalEnergy(param1: HealthKit.HKQuantity, start: Foundation.Date, end: Foundation.Date, resultsHandler: (param0: [HealthKit.HKQuantity, HealthKit.HKQuantity, Error])=> void): void;
    /**
     * Reads the user’s date of birth from the HealthKit store.
     */
    dateOfBirth(): Foundation.Date;
    /**
     * Reads the user’s date of birth from the HealthKit store.
     */
    dateOfBirthComponents(): Foundation.DateComponents;
    /**
     * Reads the user’s biological sex from the HealthKit store.
     */
    biologicalSex(): HealthKit.HKBiologicalSexObject;
    /**
     * Reads the user’s blood type from the HealthKit store.
     */
    bloodType(): HealthKit.HKBloodTypeObject;
    /**
     * Reads the user’s Fitzpatrick Skin Type from the HealthKit store.
     */
    fitzpatrickSkinType(): HealthKit.HKFitzpatrickSkinTypeObject;
    /**
     * Reads the user’s wheelchair use from the HealthKit store.
     */
    wheelchairUse(): HealthKit.HKWheelchairUseObject;
    /**
     * Returns the activity move mode for the current user.
     */
    activityMoveMode(): HealthKit.HKActivityMoveModeObject;
    constructor();
    /**
     * Associates the provided samples with the specified workout.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel completion
     */
    add(param1: HealthKit.HKSample[], to: HealthKit.HKWorkout, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel to
     */
    addSamples(param1: HealthKit.HKSample[], to: HealthKit.HKWorkout): void;
    /**
     * Launches or wakes the Watch app to create a new workout session.
     * @paramLabel with
     * @paramLabel completion
     */
    startWatchApp(_with: HealthKit.HKWorkoutConfiguration, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Launches or wakes the Watch app to create a new workout session.
     * @paramLabel toHandle
     */
    startWatchApp(toHandle: HealthKit.HKWorkoutConfiguration): void;
    /**
     * Enable the delivery of updates to an app running in the background.
     * @paramLabel for
     * @paramLabel frequency
     * @paramLabel withCompletion
     */
    enableBackgroundDelivery(_for: HealthKit.HKObjectType, frequency: HealthKit.HKUpdateFrequency, withCompletion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Enable the delivery of updates to an app running in the background.
     * @paramLabel for
     * @paramLabel frequency
     */
    enableBackgroundDelivery(_for: HealthKit.HKObjectType, frequency: HealthKit.HKUpdateFrequency): void;
    /**
     * Disables background deliveries of update notifications for the specified data type.
     * @paramLabel for
     * @paramLabel withCompletion
     */
    disableBackgroundDelivery(_for: HealthKit.HKObjectType, withCompletion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Disables background deliveries of update notifications for the specified data type.
     * @paramLabel for
     */
    disableBackgroundDelivery(_for: HealthKit.HKObjectType): void;
    /**
     * Disables all background deliveries of update notifications.
     * @paramLabel completion
     */
    disableAllBackgroundDelivery(completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Disables all background deliveries of update notifications.
     */
    disableAllBackgroundDelivery(): void;
    /**
     * Returns the user’s preferred units for the given quantity types.
     * @paramLabel for
     * @paramLabel completion
     */
    preferredUnits(_for: Swift.Set<HealthKit.HKQuantityType>, completion: (param0: [, Error])=> void): void;
    /**
     * Returns the user’s preferred units for the given quantity types.
     * @paramLabel for
     */
    preferredUnits(_for: Swift.Set<HealthKit.HKQuantityType>): ;
    /**
     * Recalibrates the prediction algorithm used to calculate the specified sample type.
     * @paramLabel sampleType
     * @paramLabel date
     * @paramLabel completion
     */
    recalibrateEstimates(sampleType: HealthKit.HKSampleType, date: Foundation.Date, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Recalibrates the prediction algorithm used to calculate the specified sample type.
     * @paramLabel sampleType
     * @paramLabel date
     */
    recalibrateEstimates(sampleType: HealthKit.HKSampleType, date: Foundation.Date): void;
    /**
     * Asynchronously requests permission to save and read the specified data types.
     * @paramLabel toShare
     * @paramLabel read
     */
    requestAuthorization(toShare: Swift.Set<HealthKit.HKSampleType>, read: Swift.Set<HealthKit.HKObjectType>): void;
}