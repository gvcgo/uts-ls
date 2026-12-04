import * as QuartzCore from 'QuartzCore';
import * as Metal from 'Metal';

/**
 * A Metal drawable associated with a Core Animation layer.
 */
export interface CAMetalDrawable<CAMetalDrawable> extends MTLDrawable, NSObjectProtocol{
    /**
     * A Metal texture object that contains the drawable’s contents.
     */
    texture: Metal.MTLTexture
    /**
     * The layer that owns this drawable object.
     */
    layer: QuartzCore.CAMetalLayer
}