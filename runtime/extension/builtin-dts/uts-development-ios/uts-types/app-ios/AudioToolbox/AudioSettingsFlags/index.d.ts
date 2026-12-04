import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioSettingsFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static expertParameter: AudioToolbox.AudioSettingsFlags
    static invisibleParameter: AudioToolbox.AudioSettingsFlags
    static metaParameter: AudioToolbox.AudioSettingsFlags
    static userInterfaceParameter: AudioToolbox.AudioSettingsFlags
}