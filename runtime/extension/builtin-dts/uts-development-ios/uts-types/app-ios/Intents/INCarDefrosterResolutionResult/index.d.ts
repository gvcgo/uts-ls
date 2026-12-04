import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCarDefrosterResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCarDefroster): INCarDefrosterResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCarDefroster): INCarDefrosterResolutionResult;
}