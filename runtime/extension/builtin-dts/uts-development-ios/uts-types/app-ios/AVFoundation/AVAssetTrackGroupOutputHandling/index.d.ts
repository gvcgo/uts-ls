import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A type that specifies policies for how an export session processes alternate tracks in a track group.
 */
export class AVAssetTrackGroupOutputHandling{
    /**
     * Creates track group output handling structure with a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A policy that passes through alternate audio tracks from the source asset during export.
     */
    static preserveAlternateTracks: AVFoundation.AVAssetTrackGroupOutputHandling
}