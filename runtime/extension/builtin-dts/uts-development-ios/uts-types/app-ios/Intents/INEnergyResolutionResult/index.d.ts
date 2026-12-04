import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INEnergyResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Foundation.Measurement<Foundation.UnitEnergy>): INEnergyResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Foundation.Measurement<Foundation.UnitEnergy>[]): INEnergyResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Foundation.Measurement<Foundation.UnitEnergy>): INEnergyResolutionResult;
}