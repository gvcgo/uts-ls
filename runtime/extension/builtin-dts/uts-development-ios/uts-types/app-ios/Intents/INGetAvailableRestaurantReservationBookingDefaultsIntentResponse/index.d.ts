import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class INGetAvailableRestaurantReservationBookingDefaultsIntentResponse extends Intents.INIntentResponse{
    defaultPartySize: Swift.Int
    defaultBookingDate: Foundation.Date
    maximumPartySize: Foundation.NSNumber
    minimumPartySize: Foundation.NSNumber
    providerImage: Intents.INImage
    /**
     * @paramLabel defaultPartySize
     * @paramLabel defaultBooking
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(defaultPartySize: Swift.Int, defaultBooking: Foundation.Date, code: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntentResponseCode
    constructor();
}