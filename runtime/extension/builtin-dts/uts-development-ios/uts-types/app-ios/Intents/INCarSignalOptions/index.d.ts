import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INCarSignalOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static audible: Intents.INCarSignalOptions
    static visible: Intents.INCarSignalOptions
}