import * as ObjectiveC from 'ObjectiveC';
import * as ShazamKit from 'ShazamKit';
import * as Swift from 'Swift';

/**
 * An object that represents the metadata for a matched reference signature.
 */
export class SHMatchedMediaItem extends ShazamKit.SHMediaItem{
    /**
     * A multiple for the difference in frequency between the matched audio and the query audio.
     */
    frequencySkew: Swift.Float
    /**
     * The timecode in the reference recording that matches the start of the query, in seconds.
     */
    matchOffset: Swift.Double
    /**
     * The updated timecode in the reference recording that matches the current playback position of the query audio, in seconds.
     */
    predictedCurrentMatchOffset: Swift.Double
}