import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INStartPhotoPlaybackIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INStartPhotoPlaybackIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INStartPhotoPlaybackIntentResponseCode
    searchResultsCount: Swift.Int
}