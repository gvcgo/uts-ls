import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INTemporalEventTrigger extends ObjectiveC.NSObject{
    /**
     * @paramLabel dateComponentsRange
     */
    constructor(dateComponentsRange: Intents.INDateComponentsRange);
    dateComponentsRange: Intents.INDateComponentsRange
    constructor();
}