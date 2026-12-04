import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * Attributes define the type of playlist.
 */
export class MPMediaPlaylistAttribute{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A playlist created on a device rather than synced from the Music app.
     */
    static onTheGo: MediaPlayer.MPMediaPlaylistAttribute
    /**
     * A smart playlist includes items that match one or more user-specified rules.
     */
    static smart: MediaPlayer.MPMediaPlaylistAttribute
    /**
     * A Genius playlist includes items related to other items in your Music library.
     */
    static genius: MediaPlayer.MPMediaPlaylistAttribute
}