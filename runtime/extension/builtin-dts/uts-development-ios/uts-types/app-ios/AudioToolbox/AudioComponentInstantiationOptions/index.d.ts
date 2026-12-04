import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioComponentInstantiationOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static loadOutOfProcess: AudioToolbox.AudioComponentInstantiationOptions
    static loadedRemotely: AudioToolbox.AudioComponentInstantiationOptions
}