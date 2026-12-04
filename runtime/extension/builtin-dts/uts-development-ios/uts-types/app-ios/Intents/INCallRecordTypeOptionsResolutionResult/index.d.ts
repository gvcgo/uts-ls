import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCallRecordTypeOptionsResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCallRecordTypeOptions): INCallRecordTypeOptionsResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCallRecordTypeOptions): INCallRecordTypeOptionsResolutionResult;
}