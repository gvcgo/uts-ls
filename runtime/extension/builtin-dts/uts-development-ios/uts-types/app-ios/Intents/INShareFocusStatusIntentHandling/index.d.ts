import * as Intents from 'Intents';

export interface INShareFocusStatusIntentHandling<INShareFocusStatusIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INShareFocusStatusIntentHandling>(intent: Intents.INShareFocusStatusIntent, completion: (param0: (Intents.INShareFocusStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INShareFocusStatusIntentHandling>(intent: Intents.INShareFocusStatusIntent): Intents.INShareFocusStatusIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INShareFocusStatusIntentHandling>(intent: Intents.INShareFocusStatusIntent, completion: (param0: (Intents.INShareFocusStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INShareFocusStatusIntentHandling>(intent: Intents.INShareFocusStatusIntent): Intents.INShareFocusStatusIntentResponse;
}