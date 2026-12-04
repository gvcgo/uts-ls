import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INCallCapabilityOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static audioCall: Intents.INCallCapabilityOptions
    static videoCall: Intents.INCallCapabilityOptions
}