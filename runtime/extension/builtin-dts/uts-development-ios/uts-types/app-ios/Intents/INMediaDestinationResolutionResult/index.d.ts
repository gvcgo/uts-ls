import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INMediaDestinationResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INMediaDestination): INMediaDestinationResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: Intents.INMediaDestination[]): INMediaDestinationResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INMediaDestination): INMediaDestinationResolutionResult;
}