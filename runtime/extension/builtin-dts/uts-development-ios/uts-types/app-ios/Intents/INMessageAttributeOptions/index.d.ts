import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INMessageAttributeOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static read: Intents.INMessageAttributeOptions
    static unread: Intents.INMessageAttributeOptions
    static flagged: Intents.INMessageAttributeOptions
    static unflagged: Intents.INMessageAttributeOptions
    static played: Intents.INMessageAttributeOptions
}