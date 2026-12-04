import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * The 
 parameters that describe items to be played.
 */
export class MPMusicPlayerPlayParameters extends ObjectiveC.NSObject{
    /**
     * Creates a new parameters object by decoding from the given decoder.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * The information returned from a MusicKit query and stored in a play parameters object.
     */
    dictionary: 
    /**
     * Creates a new parameters object by decoding from the given decoder.
     */
    constructor();
    /**
     * Creates a new parameters object by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the parameters object into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}