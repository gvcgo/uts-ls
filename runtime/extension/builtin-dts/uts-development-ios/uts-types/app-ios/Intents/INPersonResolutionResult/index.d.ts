import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPersonResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INPerson): INPersonResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INPerson[]): INPersonResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INPerson): INPersonResolutionResult;
}