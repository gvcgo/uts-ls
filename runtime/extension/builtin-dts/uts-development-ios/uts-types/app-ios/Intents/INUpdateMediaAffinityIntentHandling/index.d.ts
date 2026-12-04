import * as Intents from 'Intents';

export interface INUpdateMediaAffinityIntentHandling<INUpdateMediaAffinityIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INUpdateMediaAffinityIntentHandling>(intent: Intents.INUpdateMediaAffinityIntent, completion: (param0: (Intents.INUpdateMediaAffinityIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INUpdateMediaAffinityIntentHandling>(intent: Intents.INUpdateMediaAffinityIntent): Intents.INUpdateMediaAffinityIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INUpdateMediaAffinityIntentHandling>(intent: Intents.INUpdateMediaAffinityIntent, completion: (param0: (Intents.INUpdateMediaAffinityIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INUpdateMediaAffinityIntentHandling>(intent: Intents.INUpdateMediaAffinityIntent): Intents.INUpdateMediaAffinityIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveMediaItems<INUpdateMediaAffinityIntentHandling>(_for: Intents.INUpdateMediaAffinityIntent, _with: (param0: (Intents.INUpdateMediaAffinityMediaItemResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveMediaItems<INUpdateMediaAffinityIntentHandling>(_for: Intents.INUpdateMediaAffinityIntent): Intents.INUpdateMediaAffinityMediaItemResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveAffinityType<INUpdateMediaAffinityIntentHandling>(_for: Intents.INUpdateMediaAffinityIntent, _with: (param0: (Intents.INMediaAffinityTypeResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveAffinityType<INUpdateMediaAffinityIntentHandling>(_for: Intents.INUpdateMediaAffinityIntent): Intents.INMediaAffinityTypeResolutionResult;
}