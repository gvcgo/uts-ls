import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines how a layer displays a player’s visual content within the layer’s bounds.
 */
export class AVLayerVideoGravity{
    /**
     * Creates a video gravity with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The video preserves its aspect ratio and fits it within the layer’s bounds.
     */
    static resizeAspect: AVFoundation.AVLayerVideoGravity
    /**
     * The video preserves its aspect ratio and fills the layer’s bounds.
     */
    static resizeAspectFill: AVFoundation.AVLayerVideoGravity
    /**
     * The video stretches to fill the layer’s bounds.
     */
    static resize: AVFoundation.AVLayerVideoGravity
}