import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INSpeedResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Foundation.Measurement<Foundation.UnitSpeed>): INSpeedResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Foundation.Measurement<Foundation.UnitSpeed>[]): INSpeedResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Foundation.Measurement<Foundation.UnitSpeed>): INSpeedResolutionResult;
}