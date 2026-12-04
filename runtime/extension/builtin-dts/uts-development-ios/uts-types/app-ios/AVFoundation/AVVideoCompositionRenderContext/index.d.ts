import * as ObjectiveC from 'ObjectiveC';
import * as CoreVideo from 'CoreVideo';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * An object that defines the context in which custom compositors render pixel buffers.
 */
export class AVVideoCompositionRenderContext extends ObjectiveC.NSObject{
    /**
     * The width and height for the rendering frames.
     */
    size: CoreFoundation.CGSize
    /**
     * A transform to apply to the source image.
     */
    renderTransform: CoreFoundation.CGAffineTransform
    /**
     * A scaling ratio that is applied when rendering frames.
     */
    renderScale: Swift.Float
    /**
     * The pixel aspect ratio for rendered frames.
     */
    pixelAspectRatio: AVFoundation.AVPixelAspectRatio
    /**
     * The width of the edge processing region on the left, top, right, and bottom edges, in pixels.
     */
    edgeWidths: AVFoundation.AVEdgeWidths
    /**
     * The rendering quality to use.
     */
    highQualityRendering: Swift.Bool
    /**
     * The video composition being rendered.
     */
    videoComposition: AVFoundation.AVVideoComposition
    /**
     * Returns a pixel buffer to use for rendering.
     */
    newPixelBuffer(): CoreVideo.CVBuffer;
    constructor();
}