import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRestaurantGuestResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INRestaurantGuest): INRestaurantGuestResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INRestaurantGuest[]): INRestaurantGuestResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INRestaurantGuest): INRestaurantGuestResolutionResult;
}