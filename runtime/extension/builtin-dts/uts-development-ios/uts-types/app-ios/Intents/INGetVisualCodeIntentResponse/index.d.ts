import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INGetVisualCodeIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INGetVisualCodeIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INGetVisualCodeIntentResponseCode
    visualCodeImage: Intents.INImage
}