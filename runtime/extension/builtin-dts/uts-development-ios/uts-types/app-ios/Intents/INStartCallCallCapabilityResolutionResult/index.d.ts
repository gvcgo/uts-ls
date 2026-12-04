import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INStartCallCallCapabilityResolutionResult extends Intents.INCallCapabilityResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INStartCallCallCapabilityUnsupportedReason): INStartCallCallCapabilityResolutionResult;
    /**
     * @paramLabel callCapabilityResolutionResult
     */
    constructor(callCapabilityResolutionResult: Intents.INCallCapabilityResolutionResult);
}