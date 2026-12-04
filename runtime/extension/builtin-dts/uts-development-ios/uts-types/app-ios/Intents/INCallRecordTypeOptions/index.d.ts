import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INCallRecordTypeOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static outgoing: Intents.INCallRecordTypeOptions
    static missed: Intents.INCallRecordTypeOptions
    static received: Intents.INCallRecordTypeOptions
    static latest: Intents.INCallRecordTypeOptions
    static voicemail: Intents.INCallRecordTypeOptions
    static ringing: Intents.INCallRecordTypeOptions
    static inProgress: Intents.INCallRecordTypeOptions
    static onHold: Intents.INCallRecordTypeOptions
}