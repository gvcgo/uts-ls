import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetRestaurantGuestIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INGetRestaurantGuestIntentResponseCode, userActivity: Foundation.NSUserActivity);
    guest: Intents.INRestaurantGuest
    guestDisplayPreferences: Intents.INRestaurantGuestDisplayPreferences
    code: Intents.INGetRestaurantGuestIntentResponseCode
    constructor();
}