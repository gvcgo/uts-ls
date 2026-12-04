import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INBookRestaurantReservationIntent extends Intents.INIntent{
    /**
     * @paramLabel restaurant
     * @paramLabel booking
     * @paramLabel partySize
     * @paramLabel bookingIdentifier
     * @paramLabel guest
     * @paramLabel selectedOffer
     * @paramLabel guestProvidedSpecialRequestText
     */
    constructor(restaurant: Intents.INRestaurant, booking: Foundation.DateComponents, partySize: Swift.Int, bookingIdentifier: Swift.String, guest: Intents.INRestaurantGuest, selectedOffer: Intents.INRestaurantOffer, guestProvidedSpecialRequestText: Swift.String);
    restaurant: Intents.INRestaurant
    bookingDateComponents: Foundation.DateComponents
    partySize: Swift.Int
    bookingIdentifier: Swift.String
    guest: Intents.INRestaurantGuest
    selectedOffer: Intents.INRestaurantOffer
    guestProvidedSpecialRequestText: Swift.String
    constructor();
}