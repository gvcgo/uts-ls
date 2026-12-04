import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCallRecordTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCallRecordType): INCallRecordTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCallRecordType): INCallRecordTypeResolutionResult;
}