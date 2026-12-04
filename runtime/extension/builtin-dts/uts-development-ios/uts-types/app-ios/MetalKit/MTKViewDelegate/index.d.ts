import * as CoreFoundation from 'CoreFoundation';
import * as MetalKit from 'MetalKit';

/**
 * Methods for responding to a MetalKit view's drawing and resizing events.
 */
export interface MTKViewDelegate<MTKViewDelegate> extends NSObjectProtocol{
    /**
     * Updates the view’s contents upon receiving a change in layout, resolution, or size.
     * @paramLabel _
     * @paramLabel drawableSizeWillChange
     */
    mtkView<MTKViewDelegate>(param1: MetalKit.MTKView, drawableSizeWillChange: CoreFoundation.CGSize): void;
    /**
     * Draws the view’s contents.
     * @paramLabel in
     */
    draw<MTKViewDelegate>(_in: MetalKit.MTKView): void;
}