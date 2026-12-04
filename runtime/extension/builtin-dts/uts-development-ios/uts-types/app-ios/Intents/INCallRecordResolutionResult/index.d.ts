import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCallRecordResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCallRecord): INCallRecordResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INCallRecord[]): INCallRecordResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCallRecord): INCallRecordResolutionResult;
}