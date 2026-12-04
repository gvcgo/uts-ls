import * as Intents from 'Intents';

export interface INSearchForMediaIntentHandling<INSearchForMediaIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INSearchForMediaIntentHandling>(intent: Intents.INSearchForMediaIntent, completion: (param0: (Intents.INSearchForMediaIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INSearchForMediaIntentHandling>(intent: Intents.INSearchForMediaIntent): Intents.INSearchForMediaIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INSearchForMediaIntentHandling>(intent: Intents.INSearchForMediaIntent, completion: (param0: (Intents.INSearchForMediaIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INSearchForMediaIntentHandling>(intent: Intents.INSearchForMediaIntent): Intents.INSearchForMediaIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveMediaItems<INSearchForMediaIntentHandling>(_for: Intents.INSearchForMediaIntent, _with: (param0: (Intents.INSearchForMediaMediaItemResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveMediaItems<INSearchForMediaIntentHandling>(_for: Intents.INSearchForMediaIntent): Intents.INSearchForMediaMediaItemResolutionResult[];
}