import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INStartWorkoutIntent extends Intents.INIntent{
    workoutName: Intents.INSpeakableString
    workoutGoalUnitType: Intents.INWorkoutGoalUnitType
    workoutLocationType: Intents.INWorkoutLocationType
    constructor();
    /**
     * @paramLabel workoutName
     * @paramLabel goalValue
     * @paramLabel workoutGoalUnitType
     * @paramLabel workoutLocationType
     * @paramLabel isOpenEnded
     */
    constructor(workoutName: Intents.INSpeakableString, goalValue: Swift.Double, workoutGoalUnitType: Intents.INWorkoutGoalUnitType, workoutLocationType: Intents.INWorkoutLocationType, isOpenEnded: Swift.Bool);
    goalValue: Swift.Double
    isOpenEnded: Swift.Bool
}