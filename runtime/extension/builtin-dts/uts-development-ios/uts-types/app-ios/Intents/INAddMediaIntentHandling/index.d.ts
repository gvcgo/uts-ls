import * as Intents from 'Intents';

export interface INAddMediaIntentHandling<INAddMediaIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    handle<INAddMediaIntentHandling>(intent: Intents.INAddMediaIntent, completion: (param0: (Intents.INAddMediaIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    handle<INAddMediaIntentHandling>(intent: Intents.INAddMediaIntent): Intents.INAddMediaIntentResponse;
    /**
     * @paramLabel intent
     * @paramLabel completion
     */
    confirm<INAddMediaIntentHandling>(intent: Intents.INAddMediaIntent, completion: (param0: (Intents.INAddMediaIntentResponse))=> void): void;
    /**
     * @paramLabel intent
     */
    confirm<INAddMediaIntentHandling>(intent: Intents.INAddMediaIntent): Intents.INAddMediaIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveMediaItems<INAddMediaIntentHandling>(_for: Intents.INAddMediaIntent, _with: (param0: (Intents.INAddMediaMediaItemResolutionResult[]))=> void): void;
    /**
     * @paramLabel for
     */
    resolveMediaItems<INAddMediaIntentHandling>(_for: Intents.INAddMediaIntent): Intents.INAddMediaMediaItemResolutionResult[];
    /**
     * @paramLabel for
     * @paramLabel with
     */
    resolveMediaDestination<INAddMediaIntentHandling>(_for: Intents.INAddMediaIntent, _with: (param0: (Intents.INAddMediaMediaDestinationResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveMediaDestination<INAddMediaIntentHandling>(_for: Intents.INAddMediaIntent): Intents.INAddMediaMediaDestinationResolutionResult;
}