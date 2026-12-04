import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRelativeSettingResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INRelativeSetting): INRelativeSettingResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INRelativeSetting): INRelativeSettingResolutionResult;
}