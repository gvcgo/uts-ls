import * as Intents from 'Intents';

export interface INGetAvailableRestaurantReservationBookingDefaultsIntentHandling<INGetAvailableRestaurantReservationBookingDefaultsIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel getAvailableRestaurantReservationBookingDefaults
     * @paramLabel completion
     */
    handle<INGetAvailableRestaurantReservationBookingDefaultsIntentHandling>(getAvailableRestaurantReservationBookingDefaults: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntent, completion: (param0: (Intents.INGetAvailableRestaurantReservationBookingDefaultsIntentResponse))=> void): void;
    /**
     * @paramLabel getAvailableRestaurantReservationBookingDefaults
     */
    handle<INGetAvailableRestaurantReservationBookingDefaultsIntentHandling>(getAvailableRestaurantReservationBookingDefaults: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntent): Intents.INGetAvailableRestaurantReservationBookingDefaultsIntentResponse;
    /**
     * @paramLabel getAvailableRestaurantReservationBookingDefaults
     * @paramLabel completion
     */
    confirm<INGetAvailableRestaurantReservationBookingDefaultsIntentHandling>(getAvailableRestaurantReservationBookingDefaults: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntent, completion: (param0: (Intents.INGetAvailableRestaurantReservationBookingDefaultsIntentResponse))=> void): void;
    /**
     * @paramLabel getAvailableRestaurantReservationBookingDefaults
     */
    confirm<INGetAvailableRestaurantReservationBookingDefaultsIntentHandling>(getAvailableRestaurantReservationBookingDefaults: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntent): Intents.INGetAvailableRestaurantReservationBookingDefaultsIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolveRestaurant<INGetAvailableRestaurantReservationBookingDefaultsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntent, completion: (param0: (Intents.INRestaurantResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRestaurant<INGetAvailableRestaurantReservationBookingDefaultsIntentHandling>(_for: Intents.INGetAvailableRestaurantReservationBookingDefaultsIntent): Intents.INRestaurantResolutionResult;
}