import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INTemporalEventTriggerTypeOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static notScheduled: Intents.INTemporalEventTriggerTypeOptions
    static scheduledNonRecurring: Intents.INTemporalEventTriggerTypeOptions
    static scheduledRecurring: Intents.INTemporalEventTriggerTypeOptions
}