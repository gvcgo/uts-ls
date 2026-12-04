import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INOutgoingMessageTypeResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INOutgoingMessageType): INOutgoingMessageTypeResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INOutgoingMessageType): INOutgoingMessageTypeResolutionResult;
}