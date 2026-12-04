import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSendMessageRecipientResolutionResult extends Intents.INPersonResolutionResult{
    /**
     * @paramLabel forReason
     */
    static unsupported(forReason: Intents.INSendMessageRecipientUnsupportedReason): INSendMessageRecipientResolutionResult;
    /**
     * @paramLabel personResolutionResult
     */
    constructor(personResolutionResult: Intents.INPersonResolutionResult);
}