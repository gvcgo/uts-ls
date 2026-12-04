import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';

/**
 * An object that provides details about an audio unit.
 */
export class AVAudioUnitComponent extends ObjectiveC.NSObject{
    /**
     * The name of the audio unit component.
     */
    name: Swift.String
    /**
     * The audio unit component type.
     */
    typeName: Swift.String
    /**
     * The localized type name of the component.
     */
    localizedTypeName: Swift.String
    /**
     * The name of the manufacturer of the audio unit component.
     */
    manufacturerName: Swift.String
    /**
     * The audio unit component version number.
     */
    version: Swift.Int
    /**
     * A string that represents the audio unit component version number.
     */
    versionString: Swift.String
    /**
     * A Boolean value that indicates whether the audio unit component is safe for sandboxing.
     */
    isSandboxSafe: Swift.Bool
    /**
     * A Boolean value that indicates whether the audio unit component has MIDI input.
     */
    hasMIDIInput: Swift.Bool
    /**
     * A Boolean value that indicates whether the audio unit component has MIDI output.
     */
    hasMIDIOutput: Swift.Bool
    /**
     * The underlying audio component.
     */
    audioComponent: Swift.OpaquePointer
    /**
     * An array of tag names for the audio unit component.
     */
    allTagNames: Swift.String[]
    /**
     * The audio component description.
     */
    audioComponentDescription: AudioToolbox.AudioComponentDescription
    /**
     * A Boolean value that indicates whether the audio unit component passes the validation tests.
     */
    passesAUVal: Swift.Bool
    /**
     * The audio unit component’s configuration dictionary.
     */
    configurationDictionary: 
    constructor();
}