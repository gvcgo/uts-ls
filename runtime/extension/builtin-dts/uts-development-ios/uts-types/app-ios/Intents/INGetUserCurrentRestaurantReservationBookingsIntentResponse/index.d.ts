import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetUserCurrentRestaurantReservationBookingsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel userCurrentBookings
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(userCurrentBookings: Intents.INRestaurantReservationUserBooking[], code: Intents.INGetUserCurrentRestaurantReservationBookingsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetUserCurrentRestaurantReservationBookingsIntentResponseCode
    userCurrentBookings: Intents.INRestaurantReservationUserBooking[]
    constructor();
}