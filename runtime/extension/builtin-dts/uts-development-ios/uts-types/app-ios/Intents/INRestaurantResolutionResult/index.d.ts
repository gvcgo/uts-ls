import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INRestaurantResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INRestaurant): INRestaurantResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INRestaurant[]): INRestaurantResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INRestaurant): INRestaurantResolutionResult;
}