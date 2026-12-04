import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INVolumeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Foundation.Measurement<Foundation.UnitVolume>): INVolumeResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Foundation.Measurement<Foundation.UnitVolume>[]): INVolumeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Foundation.Measurement<Foundation.UnitVolume>): INVolumeResolutionResult;
}