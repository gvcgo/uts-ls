import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INRestaurantReservationUserBooking extends Intents.INRestaurantReservationBooking{
    /**
     * @paramLabel restaurant
     * @paramLabel booking
     * @paramLabel partySize
     * @paramLabel bookingIdentifier
     * @paramLabel guest
     * @paramLabel status
     * @paramLabel dateStatusModified
     */
    constructor(restaurant: Intents.INRestaurant, booking: Foundation.Date, partySize: Swift.Int, bookingIdentifier: Swift.String, guest: Intents.INRestaurantGuest, status: Intents.INRestaurantReservationUserBookingStatus, dateStatusModified: Foundation.Date);
    guest: Intents.INRestaurantGuest
    advisementText: Swift.String
    selectedOffer: Intents.INRestaurantOffer
    guestProvidedSpecialRequestText: Swift.String
    status: Intents.INRestaurantReservationUserBookingStatus
    dateStatusModified: Foundation.Date
    /**
     * @paramLabel restaurant
     * @paramLabel booking
     * @paramLabel partySize
     * @paramLabel bookingIdentifier
     */
    constructor(restaurant: Intents.INRestaurant, booking: Foundation.Date, partySize: Swift.Int, bookingIdentifier: Swift.String);
    constructor();
}