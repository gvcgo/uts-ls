import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';

/**
 * The 
 class wraps a version 2 audio unit in an 
 subclass.
 */
export class AUAudioUnitV2Bridge extends AudioToolbox.AUAudioUnit{
    audioUnit: Swift.OpaquePointer
    /**
     * @paramLabel componentDescription
     * @paramLabel options
     */
    constructor(componentDescription: AudioToolbox.AudioComponentDescription, options: AudioToolbox.AudioComponentInstantiationOptions);
    /**
     * @paramLabel componentDescription
     */
    constructor(componentDescription: AudioToolbox.AudioComponentDescription);
}