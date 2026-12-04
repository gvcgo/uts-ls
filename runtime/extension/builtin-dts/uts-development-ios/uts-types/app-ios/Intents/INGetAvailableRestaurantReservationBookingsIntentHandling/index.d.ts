import * as Intents from 'Intents';

export interface INGetAvailableRestaurantReservationBookingsIntentHandling<INGetAvailableRestaurantReservationBookingsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel getAvailableRestaurantReservationBookings
     * @paramLabel completion
     */
    handle<INGetAvailableRestaurantReservationBookingsIntentHandling>(getAvailableRestaurantReservationBookings: Intents.INGetAvailableRestaurantReservationBookingsIntent, completion: (param0: (Intents.INGetAvailableRestaurantReservationBookingsIntentResponse))=> void): void;
    /**
     * @paramLabel getAvailableRestaurantReservationBookings
     */
    handle<INGetAvailableRestaurantReservationBookingsIntentHandling>(getAvailableRestaurantReservationBookings: Intents.INGetAvailableRestaurantReservationBookingsIntent): Intents.INGetAvailableRestaurantReservationBookingsIntentResponse;
    /**
     * @paramLabel getAvailableRestaurantReservationBookings
     * @paramLabel completion
     */
    confirm<INGetAvailableRestaurantReservationBookingsIntentHandling>(getAvailableRestaurantReservationBookings: Intents.INGetAvailableRestaurantReservationBookingsIntent, completion: (param0: (Intents.INGetAvailableRestaurantReservationBookingsIntentResponse))=> void): void;
    /**
     * @paramLabel getAvailableRestaurantReservationBookings
     */
    confirm<INGetAvailableRestaurantReservationBookingsIntentHandling>(getAvailableRestaurantReservationBookings: Intents.INGetAvailableRestaurantReservationBookingsIntent): Intents.INGetAvailableRestaurantReservationBookingsIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolveRestaurant<INGetAvailableRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingsIntent, completion: (param0: (Intents.INRestaurantResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRestaurant<INGetAvailableRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingsIntent): Intents.INRestaurantResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolvePartySize<INGetAvailableRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingsIntent, completion: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePartySize<INGetAvailableRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingsIntent): Intents.INIntegerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolvePreferredBookingDateComponents<INGetAvailableRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingsIntent, completion: (param0: (Intents.INDateComponentsResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePreferredBookingDateComponents<INGetAvailableRestaurantReservationBookingsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingsIntent): Intents.INDateComponentsResolutionResult;
}