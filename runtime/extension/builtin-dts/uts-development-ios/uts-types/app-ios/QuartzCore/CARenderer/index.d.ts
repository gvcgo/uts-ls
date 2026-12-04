import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Metal from 'Metal';
import * as QuartzCore from 'QuartzCore';

/**
 * A layer that allows an application to render a layer tree into a Core OpenGL context. 
 */
export class CARenderer extends ObjectiveC.NSObject{
    /**
     * Creates a layer renderer from a Metal texture.
     * @paramLabel mtlTexture
     * @paramLabel options
     */
    constructor(mtlTexture: Metal.MTLTexture, options: );
    /**
     * The root layer of the layer-tree the receiver should render.
     */
    layer: QuartzCore.CALayer
    /**
     * The bounds of the receiver.
     */
    bounds: CoreFoundation.CGRect
    /**
     * Begin rendering a frame at the specified time.
     * @paramLabel atTime
     * @paramLabel timeStamp
     */
    beginFrame(atTime: Swift.Double, timeStamp: Swift.UnsafeMutablePointer<CoreVideo.CVTimeStamp>): void;
    /**
     * Returns the bounds of the update region that contains all pixels that will be rendered by the current frame.
     */
    updateBounds(): CoreFoundation.CGRect;
    /**
     * Adds the rectangle to the update region of the current frame.
     * @paramLabel _
     */
    addUpdate(param1: CoreFoundation.CGRect): void;
    /**
     * Render the update region of the current frame to the target context.
     */
    render(): void;
    /**
     * Returns the time at which the next update should happen.
     */
    nextFrameTime(): Swift.Double;
    /**
     * Release any data associated with the current frame.
     */
    endFrame(): void;
    /**
     * @paramLabel _
     */
    setDestination(param1: Metal.MTLTexture): void;
    /**
     * Creates a layer renderer from a Metal texture.
     */
    constructor();
}