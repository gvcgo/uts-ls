import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that provides a way to search and query audio components that the system registers.
 */
export class AVAudioUnitComponentManager extends ObjectiveC.NSObject{
    /**
     * An array of all tags the audio unit associates with the current user, and the system tags the audio units define.
     */
    tagNames: Swift.String[]
    /**
     * An array of the localized standard system tags the audio units define.
     */
    standardLocalizedTagNames: Swift.String[]
    /**
     * Gets the shared component manager instance.
     */
    static shared(): AVAudioUnitComponentManager;
    /**
     * Gets an array of audio components that pass the block method.
     * @paramLabel matching
     */
    components(matching: Foundation.NSPredicate): AVFAudio.AVAudioUnitComponent[];
    /**
     * Gets an array of audio components that pass the block method.
     * @paramLabel passingTest
     */
    components(passingTest: (param0: [AVFAudio.AVAudioUnitComponent, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): AVFAudio.AVAudioUnitComponent[];
    /**
     * Gets an array of audio components that pass the block method.
     * @paramLabel matching
     */
    components(matching: AudioToolbox.AudioComponentDescription): AVFAudio.AVAudioUnitComponent[];
    constructor();
    /**
     * A notification the component manager generates when it updates its list of components.
     */
    static registrationsChangedNotification: Foundation.NSNotification.Name
}