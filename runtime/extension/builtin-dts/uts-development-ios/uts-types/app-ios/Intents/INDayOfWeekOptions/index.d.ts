import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INDayOfWeekOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static monday: Intents.INDayOfWeekOptions
    static tuesday: Intents.INDayOfWeekOptions
    static wednesday: Intents.INDayOfWeekOptions
    static thursday: Intents.INDayOfWeekOptions
    static friday: Intents.INDayOfWeekOptions
    static saturday: Intents.INDayOfWeekOptions
    static sunday: Intents.INDayOfWeekOptions
}