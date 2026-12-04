import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSendPaymentPayeeResolutionResult extends Intents.INPersonResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INSendPaymentPayeeUnsupportedReason): INSendPaymentPayeeResolutionResult;
    /**
     * @paramLabel personResolutionResult
     */
    constructor(personResolutionResult: Intents.INPersonResolutionResult);
}