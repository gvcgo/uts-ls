import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as AVFoundation from 'AVFoundation';

/**
 * A Core Animation layer that derives its timing from a player item so that you can synchronize layer animations with media playback.
 */
export class AVSynchronizedLayer extends QuartzCore.CALayer{
    /**
     * Creates a new synchronized layer with timing synchronized with a given player item.
     * @paramLabel playerItem
     */
    constructor(playerItem: AVFoundation.AVPlayerItem);
    /**
     * The player item to which the timing of the layer is synchronized.
     */
    playerItem: AVFoundation.AVPlayerItem
    /**
     * Creates a new synchronized layer with timing synchronized with a given player item.
     */
    constructor();
    /**
     * Creates a new synchronized layer with timing synchronized with a given player item.
     * @paramLabel layer
     */
    constructor(layer: any);
}