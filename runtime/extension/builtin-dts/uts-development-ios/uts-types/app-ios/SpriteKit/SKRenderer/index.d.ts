import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Metal from 'Metal';
import * as SpriteKit from 'SpriteKit';

/**
 * An object that renders a scene into a custom Metal rendering pipeline and drives the scene update cycle. 
 */
export class SKRenderer extends ObjectiveC.NSObject{
    /**
     * Initializes with a specific GPU to render into. 
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel withViewport
     * @paramLabel commandBuffer
     * @paramLabel renderPassDescriptor
     */
    render(withViewport: CoreFoundation.CGRect, commandBuffer: Metal.MTLCommandBuffer, renderPassDescriptor: Metal.MTLRenderPassDescriptor): void;
    /**
     * @paramLabel withViewport
     * @paramLabel renderCommandEncoder
     * @paramLabel renderPassDescriptor
     * @paramLabel commandQueue
     */
    render(withViewport: CoreFoundation.CGRect, renderCommandEncoder: Metal.MTLRenderCommandEncoder, renderPassDescriptor: Metal.MTLRenderPassDescriptor, commandQueue: Metal.MTLCommandQueue): void;
    /**
     * @paramLabel atTime
     */
    update(atTime: Swift.Double): void;
    /**
     * The scene this renderer will draw into the Metal command buffer.
     */
    scene: SpriteKit.SKScene
    ignoresSiblingOrder: Swift.Bool
    shouldCullNonVisibleNodes: Swift.Bool
    /**
     * A Boolean value that indicates whether the view displays the number of drawing passes it needed to render the view.
     */
    showsDrawCount: Swift.Bool
    /**
     * A Boolean value that indicates whether the view displays an overlay that shows physics bodies that are visible in the scene.
     */
    showsNodeCount: Swift.Bool
    /**
     * A Boolean value that indicates whether the view displays the number of rectangles used to render the scene.
     */
    showsQuadCount: Swift.Bool
    /**
     * A Boolean value that indicates whether the view displays physics-related debugging information.
     */
    showsPhysics: Swift.Bool
    /**
     * A Boolean value that indicates whether the view displays information about physics fields in the scene.
     */
    showsFields: Swift.Bool
    /**
     * Initializes with a specific GPU to render into. 
     */
    constructor();
}