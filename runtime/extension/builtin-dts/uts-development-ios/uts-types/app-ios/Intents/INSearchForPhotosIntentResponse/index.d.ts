import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSearchForPhotosIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSearchForPhotosIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSearchForPhotosIntentResponseCode
    searchResultsCount: Swift.Int
}