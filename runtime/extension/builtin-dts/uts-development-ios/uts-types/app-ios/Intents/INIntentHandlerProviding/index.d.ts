import * as Intents from 'Intents';

export interface INIntentHandlerProviding<INIntentHandlerProviding> extends NSObjectProtocol{
    /**
     * @paramLabel for
     */
    handler<INIntentHandlerProviding>(_for: Intents.INIntent): any;
}