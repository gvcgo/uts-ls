import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';

/**
 * An object that contains the move, exercise, and stand data for a given day.
 */
export class HKActivitySummary extends ObjectiveC.NSObject{
    /**
     * Date components that uniquely identify the day represented by the summary object.
     * @paramLabel for
     */
    dateComponents(_for: Foundation.Calendar): Foundation.DateComponents;
    /**
     * The move mode used for this activity summary.
     */
    activityMoveMode: HealthKit.HKActivityMoveMode
    /**
     * The amount of active energy that the user has burned during the specified day.
     */
    activeEnergyBurned: HealthKit.HKQuantity
    /**
     * The amount of time that the user has spent performing activities that involve full-body movements during the specified day.
     */
    appleMoveTime: HealthKit.HKQuantity
    /**
     * The amount of time that the user has spent exercising during the specified day.
     */
    appleExerciseTime: HealthKit.HKQuantity
    /**
     * The number hours in the specified day during which the user has stood and moved for at least a minute per hour.
     */
    appleStandHours: HealthKit.HKQuantity
    /**
     * The user’s daily goal for active energy burned.
     */
    activeEnergyBurnedGoal: HealthKit.HKQuantity
    /**
     * The user’s daily goal for move time.
     */
    appleMoveTimeGoal: HealthKit.HKQuantity
    /**
     * The user’s daily exercise goal.
     */
    appleExerciseTimeGoal: HealthKit.HKQuantity
    exerciseTimeGoal: HealthKit.HKQuantity
    /**
     * The user’s daily goal for stand hours.
     */
    appleStandHoursGoal: HealthKit.HKQuantity
    standHoursGoal: HealthKit.HKQuantity
    constructor();
}