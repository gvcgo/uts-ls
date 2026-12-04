import * as Intents from 'Intents';

export interface INSetMessageAttributeIntentHandling<INSetMessageAttributeIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetMessageAttributeIntentHandling>(intent: Intents.INSetMessageAttributeIntent, completion: (param0: (Intents.INSetMessageAttributeIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetMessageAttributeIntentHandling>(intent: Intents.INSetMessageAttributeIntent): Intents.INSetMessageAttributeIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetMessageAttributeIntentHandling>(intent: Intents.INSetMessageAttributeIntent, completion: (param0: (Intents.INSetMessageAttributeIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetMessageAttributeIntentHandling>(intent: Intents.INSetMessageAttributeIntent): Intents.INSetMessageAttributeIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAttribute<INSetMessageAttributeIntentHandling>(_for: Intents.INSetMessageAttributeIntent, _with: (param0: (Intents.INMessageAttributeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAttribute<INSetMessageAttributeIntentHandling>(_for: Intents.INSetMessageAttributeIntent): Intents.INMessageAttributeResolutionResult;
}