import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INReservationAction extends ObjectiveC.NSObject{
    /**
     * @paramLabel type
     * @paramLabel validDuration
     * @paramLabel userActivity
     */
    constructor(type: Intents.INReservationActionType, validDuration: Intents.INDateComponentsRange, userActivity: Foundation.NSUserActivity);
    type: Intents.INReservationActionType
    validDuration: Intents.INDateComponentsRange
    userActivity: Foundation.NSUserActivity
}