import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INWorkoutGoalUnitTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INWorkoutGoalUnitType): INWorkoutGoalUnitTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INWorkoutGoalUnitType): INWorkoutGoalUnitTypeResolutionResult;
}