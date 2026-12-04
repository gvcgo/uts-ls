import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';

/**
 * A description of a tile-shading render pipeline’s color render target.
 */
export class MTLTileRenderPipelineColorAttachmentDescriptor extends ObjectiveC.NSObject{
    /**
     * The pixel format associated with the tile shading render pipeline.
     */
    pixelFormat: Metal.MTLPixelFormat
    constructor();
}