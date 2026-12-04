import * as Intents from 'Intents';

export interface INStartVideoCallIntentHandling<INStartVideoCallIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INStartVideoCallIntentHandling>(intent: Intents.INStartVideoCallIntent, completion: (param0: (Intents.INStartVideoCallIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INStartVideoCallIntentHandling>(intent: Intents.INStartVideoCallIntent): Intents.INStartVideoCallIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INStartVideoCallIntentHandling>(intent: Intents.INStartVideoCallIntent, completion: (param0: (Intents.INStartVideoCallIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INStartVideoCallIntentHandling>(intent: Intents.INStartVideoCallIntent): Intents.INStartVideoCallIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveContacts<INStartVideoCallIntentHandling>(_for: Intents.INStartVideoCallIntent, _with: (param0: (Intents.INPersonResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveContacts<INStartVideoCallIntentHandling>(_for: Intents.INStartVideoCallIntent): Intents.INPersonResolutionResult[];
}