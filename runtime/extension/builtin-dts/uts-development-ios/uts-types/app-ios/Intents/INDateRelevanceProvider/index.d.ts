import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INDateRelevanceProvider extends Intents.INRelevanceProvider{
    startDate: Foundation.Date
    endDate: Foundation.Date
    /**
     * @paramLabel start
     * @paramLabel end
     */
    constructor(start: Foundation.Date, end: Foundation.Date);
}