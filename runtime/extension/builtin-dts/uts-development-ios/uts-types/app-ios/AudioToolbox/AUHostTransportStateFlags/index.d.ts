import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AUHostTransportStateFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Indicates such state changes as start, stop, or seeking to another position in the timeline. Can be active if there was a change to the state of, or discontinuities in, the audio transport since the 
 callback was last called.
     */
    static changed: AudioToolbox.AUHostTransportStateFlags
    /**
     * Indicates that the audio transport is moving.
     */
    static moving: AudioToolbox.AUHostTransportStateFlags
    /**
     * Indicates that the host is recording, or is prepared to record. Can be active with or without a moving state.
     */
    static recording: AudioToolbox.AUHostTransportStateFlags
    /**
     * Indicates that the host is cycling or looping.
     */
    static cycling: AudioToolbox.AUHostTransportStateFlags
}