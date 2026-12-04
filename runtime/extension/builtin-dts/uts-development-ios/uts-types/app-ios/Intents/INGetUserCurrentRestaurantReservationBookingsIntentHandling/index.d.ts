import * as Intents from 'Intents';

export interface INGetUserCurrentRestaurantReservationBookingsIntentHandling<INGetUserCurrentRestaurantReservationBookingsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel getUserCurrentRestaurantReservationBookings
     * @paramLabel completion
     */
    handle<INGetUserCurrentRestaurantReservationBookingsIntentHandling>(getUserCurrentRestaurantReservationBookings: Intents.INGetUserCurrentRestaurantReservationBookingsIntent, completion: (param0: (Intents.INGetUserCurrentRestaurantReservationBookingsIntentResponse))=> void): void;
    /**
     * @paramLabel getUserCurrentRestaurantReservationBookings
     */
    handle<INGetUserCurrentRestaurantReservationBookingsIntentHandling>(getUserCurrentRestaurantReservationBookings: Intents.INGetUserCurrentRestaurantReservationBookingsIntent): Intents.INGetUserCurrentRestaurantReservationBookingsIntentResponse;
    /**
     * @paramLabel getUserCurrentRestaurantReservationBookings
     * @paramLabel completion
     */
    confirm<INGetUserCurrentRestaurantReservationBookingsIntentHandling>(getUserCurrentRestaurantReservationBookings: Intents.INGetUserCurrentRestaurantReservationBookingsIntent, completion: (param0: (Intents.INGetUserCurrentRestaurantReservationBookingsIntentResponse))=> void): void;
    /**
     * @paramLabel getUserCurrentRestaurantReservationBookings
     */
    confirm<INGetUserCurrentRestaurantReservationBookingsIntentHandling>(getUserCurrentRestaurantReservationBookings: Intents.INGetUserCurrentRestaurantReservationBookingsIntent): Intents.INGetUserCurrentRestaurantReservationBookingsIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolveRestaurant<INGetUserCurrentRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetUserCurrentRestaurantReservationBookingsIntent, completion: (param0: (Intents.INRestaurantResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRestaurant<INGetUserCurrentRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetUserCurrentRestaurantReservationBookingsIntent): Intents.INRestaurantResolutionResult;
}