import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INGetUserCurrentRestaurantReservationBookingsIntent extends Intents.INIntent{
    /**
     * @paramLabel restaurant
     * @paramLabel reservationIdentifier
     * @paramLabel maximumNumberOfResults
     * @paramLabel earliestBookingDateForResults
     */
    constructor(restaurant: Intents.INRestaurant, reservationIdentifier: Swift.String, maximumNumberOfResults: Foundation.NSNumber, earliestBookingDateForResults: Foundation.Date);
    restaurant: Intents.INRestaurant
    reservationIdentifier: Swift.String
    maximumNumberOfResults: Foundation.NSNumber
    earliestBookingDateForResults: Foundation.Date
    constructor();
}