import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AUScheduledAudioSliceFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static scheduledAudioSliceFlag_Complete: AudioToolbox.AUScheduledAudioSliceFlags
    static scheduledAudioSliceFlag_BeganToRender: AudioToolbox.AUScheduledAudioSliceFlags
    static scheduledAudioSliceFlag_BeganToRenderLate: AudioToolbox.AUScheduledAudioSliceFlags
    static scheduledAudioSliceFlag_Loop: AudioToolbox.AUScheduledAudioSliceFlags
    static scheduledAudioSliceFlag_Interrupt: AudioToolbox.AUScheduledAudioSliceFlags
    static scheduledAudioSliceFlag_InterruptAtLoop: AudioToolbox.AUScheduledAudioSliceFlags
}