import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreVideo from 'CoreVideo';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that presents the visual contents of a player object.
 */
export class AVPlayerLayer extends QuartzCore.CALayer{
    /**
     * Creates a layer object to present the visual contents of a player’s current item.
     * @paramLabel player
     */
    constructor(player: AVFoundation.AVPlayer);
    /**
     * The player whose visual content the layer displays.
     */
    player: AVFoundation.AVPlayer
    /**
     * A value that specifies how the layer displays the player’s visual content within the layer’s bounds.
     */
    videoGravity: AVFoundation.AVLayerVideoGravity
    /**
     * A Boolean value that indicates whether the first video frame of the player’s current item is ready for display.
     */
    isReadyForDisplay: Swift.Bool
    /**
     * The current size and position of the video image that displays within the layer’s bounds.
     */
    videoRect: CoreFoundation.CGRect
    /**
     * The attributes of the visual output that displays in the player layer during playback.
     */
    pixelBufferAttributes: 
    /**
     * Returns the pixel buffer that the player layer currently displays.
     */
    displayedPixelBuffer(): CoreVideo.CVBuffer;
    /**
     * Creates a layer object to present the visual contents of a player’s current item.
     */
    constructor();
    /**
     * Creates a layer object to present the visual contents of a player’s current item.
     * @paramLabel layer
     */
    constructor(layer: any);
}