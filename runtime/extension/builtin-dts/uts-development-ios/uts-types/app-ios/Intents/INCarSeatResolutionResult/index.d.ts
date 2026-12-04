import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCarSeatResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: Intents.INCarSeat): INCarSeatResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: Intents.INCarSeat): INCarSeatResolutionResult;
}