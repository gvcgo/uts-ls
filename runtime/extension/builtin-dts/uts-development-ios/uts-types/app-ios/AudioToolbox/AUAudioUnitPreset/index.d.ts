import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';

/**
 * The 
 class describes an interface for custom parameter settings provided by the audio unit developer. These presets often produce a useful sound or starting point.
 */
export class AUAudioUnitPreset extends ObjectiveC.NSObject{
    /**
     * The preset’s unique numeric identifier.
     */
    number: Swift.Int
    /**
     * The preset’s name.
     */
    name: Swift.String
    constructor();
}