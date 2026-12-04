import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INBookRestaurantReservationIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INBookRestaurantReservationIntentCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INBookRestaurantReservationIntentCode
    userBooking: Intents.INRestaurantReservationUserBooking
    constructor();
}