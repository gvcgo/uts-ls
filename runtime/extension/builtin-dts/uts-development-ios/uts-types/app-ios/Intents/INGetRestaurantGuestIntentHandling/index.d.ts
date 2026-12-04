import * as Intents from 'Intents';

export interface INGetRestaurantGuestIntentHandling<INGetRestaurantGuestIntentHandling> extends NSObjectProtocol{
    /**
     * @paramLabel getRestaurantGuest
     * @paramLabel completion
     */
    handle<INGetRestaurantGuestIntentHandling>(getRestaurantGuest: Intents.INGetRestaurantGuestIntent, completion: (param0: (Intents.INGetRestaurantGuestIntentResponse))=> void): void;
    /**
     * @paramLabel getRestaurantGuest
     */
    handle<INGetRestaurantGuestIntentHandling>(getRestaurantGuest: Intents.INGetRestaurantGuestIntent): Intents.INGetRestaurantGuestIntentResponse;
    /**
     * @paramLabel getRestaurantGuest
     * @paramLabel completion
     */
    confirm<INGetRestaurantGuestIntentHandling>(getRestaurantGuest: Intents.INGetRestaurantGuestIntent, completion: (param0: (Intents.INGetRestaurantGuestIntentResponse))=> void): void;
    /**
     * @paramLabel getRestaurantGuest
     */
    confirm<INGetRestaurantGuestIntentHandling>(getRestaurantGuest: Intents.INGetRestaurantGuestIntent): Intents.INGetRestaurantGuestIntentResponse;
}