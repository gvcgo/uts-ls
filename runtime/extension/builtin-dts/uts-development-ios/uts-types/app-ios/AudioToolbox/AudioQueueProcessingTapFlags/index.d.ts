import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioQueueProcessingTapFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static preEffects: AudioToolbox.AudioQueueProcessingTapFlags
    static postEffects: AudioToolbox.AudioQueueProcessingTapFlags
    static siphon: AudioToolbox.AudioQueueProcessingTapFlags
    static startOfStream: AudioToolbox.AudioQueueProcessingTapFlags
    static endOfStream: AudioToolbox.AudioQueueProcessingTapFlags
}