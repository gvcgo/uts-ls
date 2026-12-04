import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * Defines the preferences the player item uses when selecting variant playlists.
 */
export class AVVariantPreferences{
    /**
     * Creates a variant preferences structure with an integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A preference that indicates the player item supports variant playlists that contain losslessly encoded audio when sufficient bandwidth is available.
     */
    static scalabilityToLosslessAudio: AVFoundation.AVVariantPreferences
}