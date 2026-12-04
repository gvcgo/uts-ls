import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INUpcomingMediaManager extends ObjectiveC.NSObject{
    static shared: Intents.INUpcomingMediaManager
    /**
     * @paramLabel _
     */
    setSuggestedMediaIntents(param1: Foundation.NSOrderedSet): void;
    /**
     * @paramLabel _
     * @paramLabel for
     */
    setPredictionMode(param1: Intents.INUpcomingMediaPredictionMode, _for: Intents.INMediaItemType): void;
    constructor();
}