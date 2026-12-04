import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetReservationDetailsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INGetReservationDetailsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetReservationDetailsIntentResponseCode
    reservations: Intents.INReservation[]
}