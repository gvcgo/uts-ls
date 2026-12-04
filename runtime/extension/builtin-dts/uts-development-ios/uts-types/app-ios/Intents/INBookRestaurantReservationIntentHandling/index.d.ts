import * as Intents from 'Intents';

export interface INBookRestaurantReservationIntentHandling<INBookRestaurantReservationIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel bookRestaurantReservation
     * @paramLabel completion
     */
    handle<INBookRestaurantReservationIntentHandling>(bookRestaurantReservation: Intents.INBookRestaurantReservationIntent, completion: (param0: (Intents.INBookRestaurantReservationIntentResponse))=> void): void;
    /**
     * @paramLabel bookRestaurantReservation
     */
    handle<INBookRestaurantReservationIntentHandling>(bookRestaurantReservation: Intents.INBookRestaurantReservationIntent): Intents.INBookRestaurantReservationIntentResponse;
    /**
     * @paramLabel bookRestaurantReservation
     * @paramLabel completion
     */
    confirm<INBookRestaurantReservationIntentHandling>(bookRestaurantReservation: Intents.INBookRestaurantReservationIntent, completion: (param0: (Intents.INBookRestaurantReservationIntentResponse))=> void): void;
    /**
     * @paramLabel bookRestaurantReservation
     */
    confirm<INBookRestaurantReservationIntentHandling>(bookRestaurantReservation: Intents.INBookRestaurantReservationIntent): Intents.INBookRestaurantReservationIntentResponse;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolveRestaurant<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent, completion: (param0: (Intents.INRestaurantResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveRestaurant<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent): Intents.INRestaurantResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolveBookingDateComponents<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent, completion: (param0: (Intents.INDateComponentsResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveBookingDateComponents<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent): Intents.INDateComponentsResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolvePartySize<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent, completion: (param0: (Intents.INIntegerResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolvePartySize<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent): Intents.INIntegerResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolveGuest<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent, completion: (param0: (Intents.INRestaurantGuestResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveGuest<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent): Intents.INRestaurantGuestResolutionResult;
    /**
     * @paramLabel for
     * @paramLabel completion
     */
    resolveGuestProvidedSpecialRequestText<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent, completion: (param0: (Intents.INStringResolutionResult))=> void): void;
    /**
     * @paramLabel for
     */
    resolveGuestProvidedSpecialRequestText<INBookRestaurantReservationIntentHandling>(_for: Intents.INBookRestaurantReservationIntent): Intents.INStringResolutionResult;
}