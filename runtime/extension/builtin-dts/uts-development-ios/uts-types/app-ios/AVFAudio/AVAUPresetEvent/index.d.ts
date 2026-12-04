import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a preset load and change on the music track’s destination audio unit.
 */
export class AVAUPresetEvent extends AVFAudio.AVMusicEvent{
    /**
     * Creates an event with the scope, element, and dictionary for the preset.
     * @paramLabel scope
     * @paramLabel element
     * @paramLabel dictionary
     */
    constructor(scope: Swift.UInt32, element: Swift.UInt32, dictionary: );
    /**
     * The audio unit scope.
     */
    scope: Swift.UInt32
    /**
     * The element index in the scope.
     */
    element: Swift.UInt32
    /**
     * The dictionary that contains the preset.
     */
    presetDictionary: 
    /**
     * Creates an event with the scope, element, and dictionary for the preset.
     */
    constructor();
}