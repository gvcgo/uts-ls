import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCarSignalOptionsResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCarSignalOptions): INCarSignalOptionsResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCarSignalOptions): INCarSignalOptionsResolutionResult;
}