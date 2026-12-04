import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRequestPaymentCurrencyAmountResolutionResult extends Intents.INCurrencyAmountResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INRequestPaymentCurrencyAmountUnsupportedReason): INRequestPaymentCurrencyAmountResolutionResult;
    /**
     * @paramLabel currencyAmountResolutionResult
     */
    constructor(currencyAmountResolutionResult: Intents.INCurrencyAmountResolutionResult);
}