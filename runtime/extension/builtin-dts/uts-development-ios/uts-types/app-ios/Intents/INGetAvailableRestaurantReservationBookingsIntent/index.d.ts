import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INGetAvailableRestaurantReservationBookingsIntent extends Intents.INIntent{
    /**
     * @paramLabel restaurant
     * @paramLabel partySize
     * @paramLabel preferredBooking
     * @paramLabel maximumNumberOfResults
     * @paramLabel earliestBookingDateForResults
     * @paramLabel latestBookingDateForResults
     */
    constructor(restaurant: Intents.INRestaurant, partySize: Swift.Int, preferredBooking: Foundation.DateComponents, maximumNumberOfResults: Foundation.NSNumber, earliestBookingDateForResults: Foundation.Date, latestBookingDateForResults: Foundation.Date);
    restaurant: Intents.INRestaurant
    partySize: Swift.Int
    preferredBookingDateComponents: Foundation.DateComponents
    maximumNumberOfResults: Foundation.NSNumber
    earliestBookingDateForResults: Foundation.Date
    latestBookingDateForResults: Foundation.Date
    constructor();
}