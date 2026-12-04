import * as Intents from 'Intents';

export interface INSetCarLockStatusIntentHandling<INSetCarLockStatusIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSetCarLockStatusIntentHandling>(intent: Intents.INSetCarLockStatusIntent, completion: (param0: (Intents.INSetCarLockStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSetCarLockStatusIntentHandling>(intent: Intents.INSetCarLockStatusIntent): Intents.INSetCarLockStatusIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSetCarLockStatusIntentHandling>(intent: Intents.INSetCarLockStatusIntent, completion: (param0: (Intents.INSetCarLockStatusIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSetCarLockStatusIntentHandling>(intent: Intents.INSetCarLockStatusIntent): Intents.INSetCarLockStatusIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveLocked<INSetCarLockStatusIntentHandling>(_for: Intents.INSetCarLockStatusIntent, _with: (param0: (Intents.INBooleanResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveLocked<INSetCarLockStatusIntentHandling>(_for: Intents.INSetCarLockStatusIntent): Intents.INBooleanResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveCarName<INSetCarLockStatusIntentHandling>(_for: Intents.INSetCarLockStatusIntent, _with: (param0: (Intents.INSpeakableStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveCarName<INSetCarLockStatusIntentHandling>(_for: Intents.INSetCarLockStatusIntent): Intents.INSpeakableStringResolutionResult;
}