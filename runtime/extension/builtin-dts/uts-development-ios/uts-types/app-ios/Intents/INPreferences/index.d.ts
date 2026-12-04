import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPreferences extends ObjectiveC.NSObject{
    static siriAuthorizationStatus(): Intents.INSiriAuthorizationStatus;
    /**
     * @paramLabel _
     */
    static requestSiriAuthorization(param1: (param0: (Intents.INSiriAuthorizationStatus))=> void): void;
    static siriLanguageCode(): Swift.String;
    constructor();
}