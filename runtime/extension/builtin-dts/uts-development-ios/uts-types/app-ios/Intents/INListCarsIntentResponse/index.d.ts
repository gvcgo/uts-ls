import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INListCarsIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INListCarsIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INListCarsIntentResponseCode
    cars: Intents.INCar[]
}