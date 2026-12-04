import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSendPaymentCurrencyAmountResolutionResult extends Intents.INCurrencyAmountResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INSendPaymentCurrencyAmountUnsupportedReason): INSendPaymentCurrencyAmountResolutionResult;
    /**
     * @paramLabel currencyAmountResolutionResult
     */
    constructor(currencyAmountResolutionResult: Intents.INCurrencyAmountResolutionResult);
}