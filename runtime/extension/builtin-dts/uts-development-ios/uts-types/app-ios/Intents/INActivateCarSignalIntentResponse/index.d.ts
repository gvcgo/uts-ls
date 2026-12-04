import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INActivateCarSignalIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INActivateCarSignalIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INActivateCarSignalIntentResponseCode
    signals: Intents.INCarSignalOptions
}