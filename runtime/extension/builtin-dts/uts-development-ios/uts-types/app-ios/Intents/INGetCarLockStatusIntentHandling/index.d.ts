import * as Intents from 'Intents';

export interface INGetCarLockStatusIntentHandling<INGetCarLockStatusIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INGetCarLockStatusIntentHandling>(intent: Intents.INGetCarLockStatusIntent, completion: (param0: (Intents.INGetCarLockStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INGetCarLockStatusIntentHandling>(intent: Intents.INGetCarLockStatusIntent): Intents.INGetCarLockStatusIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INGetCarLockStatusIntentHandling>(intent: Intents.INGetCarLockStatusIntent, completion: (param0: (Intents.INGetCarLockStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INGetCarLockStatusIntentHandling>(intent: Intents.INGetCarLockStatusIntent): Intents.INGetCarLockStatusIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INGetCarLockStatusIntentHandling>(_for: Intents.INGetCarLockStatusIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INGetCarLockStatusIntentHandling>(_for: Intents.INGetCarLockStatusIntent): Intents.INSpeakableStringResolutionResult;
}