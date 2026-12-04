import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * A layer that provides a way to asynchronously provide tiles of the layer's content, potentially cached at multiple levels of detail.
 */
export class CATiledLayer extends QuartzCore.CALayer{
    /**
     * The time, in seconds, that newly added images take to "fade-in" to the rendered representation of the tiled layer.
     */
    static fadeDuration(): Swift.Double;
    /**
     * The number of levels of detail maintained by this layer.
     */
    levelsOfDetail: Swift.Int
    /**
     * The number of magnified levels of detail for this layer.
     */
    levelsOfDetailBias: Swift.Int
    /**
     * The maximum size of each tile used to create the layer's content.
     */
    tileSize: CoreFoundation.CGSize
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}