import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';

/**
 * A controller for playback of a positional audio source in a SceneKit scene.
 */
export class SCNAudioPlayer extends ObjectiveC.NSObject{
    /**
     * Initializes an audio player for playing the specified AVFoundation audio node.
     * @paramLabel source
     */
    constructor(source: SceneKit.SCNAudioSource);
    /**
     * A block called by SceneKit when playback of the player’s audio source is about to begin.
     */
    willStartPlayback: (param0: void)=> void
    /**
     * A block called by SceneKit when playback of the player’s audio source has completed.
     */
    didFinishPlayback: (param0: void)=> void
    /**
     * The source of audio played by this player.
     */
    audioSource: SceneKit.SCNAudioSource
}