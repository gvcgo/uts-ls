import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INRecurrenceRule extends ObjectiveC.NSObject{
    /**
     * @paramLabel interval
     * @paramLabel frequency
     */
    constructor(interval: Swift.Int, frequency: Intents.INRecurrenceFrequency);
    /**
     * @paramLabel interval
     * @paramLabel frequency
     * @paramLabel weeklyRecurrenceDays
     */
    constructor(interval: Swift.Int, frequency: Intents.INRecurrenceFrequency, weeklyRecurrenceDays: Intents.INDayOfWeekOptions);
    interval: Swift.Int
    frequency: Intents.INRecurrenceFrequency
    weeklyRecurrenceDays: Intents.INDayOfWeekOptions
}