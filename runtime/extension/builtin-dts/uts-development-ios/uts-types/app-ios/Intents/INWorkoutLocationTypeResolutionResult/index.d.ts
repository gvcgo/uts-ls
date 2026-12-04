import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INWorkoutLocationTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INWorkoutLocationType): INWorkoutLocationTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INWorkoutLocationType): INWorkoutLocationTypeResolutionResult;
}