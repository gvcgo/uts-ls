import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Flags that specify a playback direction for an 
 structure.
 */
export class AudioFileRegionFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * If set, the region is looped. You must set one or both of the remaining flags must also be set for the region to be looped.
     */
    static loopEnable: AudioToolbox.AudioFileRegionFlags
    /**
     * If set, the region is played forward.
     */
    static playForward: AudioToolbox.AudioFileRegionFlags
    /**
     * If set, the region is played backward.
     */
    static playBackward: AudioToolbox.AudioFileRegionFlags
}