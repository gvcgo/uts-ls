import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPersonHandleLabel{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static home: Intents.INPersonHandleLabel
    static work: Intents.INPersonHandleLabel
    static iPhone: Intents.INPersonHandleLabel
    static mobile: Intents.INPersonHandleLabel
    static main: Intents.INPersonHandleLabel
    static homeFax: Intents.INPersonHandleLabel
    static workFax: Intents.INPersonHandleLabel
    static pager: Intents.INPersonHandleLabel
    static other: Intents.INPersonHandleLabel
    static school: Intents.INPersonHandleLabel
}