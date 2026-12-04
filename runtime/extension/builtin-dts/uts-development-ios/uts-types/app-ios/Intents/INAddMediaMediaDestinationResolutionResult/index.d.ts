import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAddMediaMediaDestinationResolutionResult extends Intents.INMediaDestinationResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INAddMediaMediaDestinationUnsupportedReason): INAddMediaMediaDestinationResolutionResult;
    /**
     * @paramLabel mediaDestinationResolutionResult
     */
    constructor(mediaDestinationResolutionResult: Intents.INMediaDestinationResolutionResult);
}