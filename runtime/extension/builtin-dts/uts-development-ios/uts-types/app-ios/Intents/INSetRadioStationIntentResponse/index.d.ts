import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSetRadioStationIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSetRadioStationIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSetRadioStationIntentResponseCode
}