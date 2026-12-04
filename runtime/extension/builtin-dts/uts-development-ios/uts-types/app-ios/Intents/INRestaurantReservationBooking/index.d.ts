import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INRestaurantReservationBooking extends ObjectiveC.NSObject{
    /**
     * @paramLabel restaurant
     * @paramLabel booking
     * @paramLabel partySize
     * @paramLabel bookingIdentifier
     */
    constructor(restaurant: Intents.INRestaurant, booking: Foundation.Date, partySize: Swift.Int, bookingIdentifier: Swift.String);
    restaurant: Intents.INRestaurant
    bookingDescription: Swift.String
    bookingDate: Foundation.Date
    partySize: Swift.Int
    bookingIdentifier: Swift.String
    isBookingAvailable: Swift.Bool
    offers: Intents.INRestaurantOffer[]
    requiresManualRequest: Swift.Bool
    requiresEmailAddress: Swift.Bool
    requiresName: Swift.Bool
    requiresPhoneNumber: Swift.Bool
    constructor();
}