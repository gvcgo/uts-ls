import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRequestPaymentPayerResolutionResult extends Intents.INPersonResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INRequestPaymentPayerUnsupportedReason): INRequestPaymentPayerResolutionResult;
    /**
     * @paramLabel personResolutionResult
     */
    constructor(personResolutionResult: Intents.INPersonResolutionResult);
}