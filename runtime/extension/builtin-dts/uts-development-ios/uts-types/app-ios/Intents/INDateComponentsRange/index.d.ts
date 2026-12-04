import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INDateComponentsRange extends ObjectiveC.NSObject{
    /**
     * @paramLabel start
     * @paramLabel end
     */
    constructor(start: Foundation.DateComponents, end: Foundation.DateComponents);
    /**
     * @paramLabel start
     * @paramLabel end
     * @paramLabel recurrenceRule
     */
    constructor(start: Foundation.DateComponents, end: Foundation.DateComponents, recurrenceRule: Intents.INRecurrenceRule);
    startDateComponents: Foundation.DateComponents
    endDateComponents: Foundation.DateComponents
    recurrenceRule: Intents.INRecurrenceRule
}