import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INStartCallContactResolutionResult extends Intents.INPersonResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INStartCallContactUnsupportedReason): INStartCallContactResolutionResult;
    /**
     * @paramLabel personResolutionResult
     */
    constructor(personResolutionResult: Intents.INPersonResolutionResult);
}