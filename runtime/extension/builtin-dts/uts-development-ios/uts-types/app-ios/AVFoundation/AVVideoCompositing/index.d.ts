import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A protocol that defines the methods custom video compositors must implement.
 */
export interface AVVideoCompositing<AVVideoCompositing> extends NSObjectProtocol{
    /**
     * The pixel buffer attributes that the compositor accepts for source frames.
     */
    sourcePixelBufferAttributes: 
    /**
     * The pixel buffer attributes that the compositor requires for pixel buffers that it creates.
     */
    requiredPixelBufferAttributesForRenderContext: 
    /**
     * Tells the compositor that the composition changed render contexts.
     * @paramLabel _
     */
    renderContextChanged<AVVideoCompositing>(param1: AVFoundation.AVVideoCompositionRenderContext): void;
    /**
     * Directs a custom video compositor object to create a new pixel buffer composed asynchronously from a collection of sources.
     * @paramLabel _
     */
    startRequest<AVVideoCompositing>(param1: AVFoundation.AVAsynchronousVideoCompositionRequest): void;
    /**
     * Directs a custom video compositor object to cancel or finish all pending video composition requests.
     */
    cancelAllPendingVideoCompositionRequests<AVVideoCompositing>(): void;
    /**
     * A Boolean value that indicates whether the compositor handles source frames that contains wide color properties.
     */
    supportsWideColorSourceFrames: Swift.Bool
    /**
     * A Boolean value that indicates whether the compositor handles source frames that contain high dynamic range (HDR) properties.
     */
    supportsHDRSourceFrames: Swift.Bool
    /**
     * A Boolean value that indicates whether the compositor conforms the color space of source frames to the composition color space.
     */
    canConformColorOfSourceFrames: Swift.Bool
    /**
     * Informs a custom video compositor about upcoming rendering requests.
     * @paramLabel using
     */
    anticipateRendering<AVVideoCompositing>(using: AVFoundation.AVVideoCompositionRenderHint): void;
    /**
     * Tells a custom video compositor to perform any work in the prerolling phase.
     * @paramLabel using
     */
    prerollForRendering<AVVideoCompositing>(using: AVFoundation.AVVideoCompositionRenderHint): void;
}