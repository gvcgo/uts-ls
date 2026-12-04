import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetAvailableRestaurantReservationBookingsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel availableBookings
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(availableBookings: Intents.INRestaurantReservationBooking[], code: Intents.INGetAvailableRestaurantReservationBookingsIntentCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetAvailableRestaurantReservationBookingsIntentCode
    localizedRestaurantDescriptionText: Swift.String
    localizedBookingAdvisementText: Swift.String
    termsAndConditions: Intents.INTermsAndConditions
    availableBookings: Intents.INRestaurantReservationBooking[]
    constructor();
}