import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioComponentFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static unsearchable: AudioToolbox.AudioComponentFlags
    static sandboxSafe: AudioToolbox.AudioComponentFlags
    static isV3AudioUnit: AudioToolbox.AudioComponentFlags
    static requiresAsyncInstantiation: AudioToolbox.AudioComponentFlags
    static canLoadInProcess: AudioToolbox.AudioComponentFlags
}