import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INMassResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Foundation.Measurement<Foundation.UnitMass>): INMassResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Foundation.Measurement<Foundation.UnitMass>[]): INMassResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Foundation.Measurement<Foundation.UnitMass>): INMassResolutionResult;
}