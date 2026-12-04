import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INSearchForMediaIntentResponse extends Intents.INIntentResponse{
    /**
     * @paramLabel code
     * @paramLabel userActivity
     */
    constructor(code: Intents.INSearchForMediaIntentResponseCode, userActivity: Foundation.NSUserActivity);
    code: Intents.INSearchForMediaIntentResponseCode
    mediaItems: Intents.INMediaItem[]
}