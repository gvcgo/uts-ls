import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCallDestinationTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCallDestinationType): INCallDestinationTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCallDestinationType): INCallDestinationTypeResolutionResult;
}