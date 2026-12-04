import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A simple, reusable audio source—music or sound effects loaded from a file—for use in positional audio playback.
 */
export class SCNAudioSource extends ObjectiveC.NSObject{
    /**
     * Initializes an audio source from the specified audio file.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Initializes an audio source from the specified audio file.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes an audio source from the specified audio file.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * A Boolean value that determines whether audio from this source uses 3D positional mixing.
     */
    isPositional: Swift.Bool
    /**
     * The default playback volume for the audio source.
     */
    volume: Swift.Float
    /**
     * The default playback rate for the audio source.
     */
    rate: Swift.Float
    /**
     * The default blend of blend of unmodified and reverb-processed (also called dry and wet) audio for playback of the audio source.
     */
    reverbBlend: Swift.Float
    /**
     * A Boolean value that determines whether the audio source should play repeatedly.
     */
    loops: Swift.Bool
    /**
     * A Boolean value that determines whether the audio source should stream content from its source URL when playing.
     */
    shouldStream: Swift.Bool
    /**
     * Loads audio data from the source and prepares it for playing.
     */
    load(): void;
    /**
     * Initializes an audio source from the specified audio file.
     */
    constructor();
}