import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INGetAvailableRestaurantReservationBookingDefaultsIntent extends Intents.INIntent{
    /**
     * @paramLabel restaurant
     */
    constructor(restaurant: Intents.INRestaurant);
    restaurant: Intents.INRestaurant
    constructor();
}