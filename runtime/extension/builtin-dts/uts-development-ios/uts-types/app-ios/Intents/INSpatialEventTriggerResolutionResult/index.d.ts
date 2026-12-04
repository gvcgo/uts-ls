import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSpatialEventTriggerResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INSpatialEventTrigger): INSpatialEventTriggerResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INSpatialEventTrigger[]): INSpatialEventTriggerResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INSpatialEventTrigger): INSpatialEventTriggerResolutionResult;
}