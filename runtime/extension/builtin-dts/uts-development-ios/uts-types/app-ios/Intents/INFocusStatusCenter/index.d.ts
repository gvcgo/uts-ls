import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INFocusStatusCenter extends ObjectiveC.NSObject{
    static default: Intents.INFocusStatusCenter
    focusStatus: Intents.INFocusStatus
    authorizationStatus: Intents.INFocusStatusAuthorizationStatus
    /**
     * @paramLabel completionHandler
     */
    requestAuthorization(completionHandler: (param0: (Intents.INFocusStatusAuthorizationStatus))=> void): void;
    requestAuthorization(): Intents.INFocusStatusAuthorizationStatus;
    constructor();
}