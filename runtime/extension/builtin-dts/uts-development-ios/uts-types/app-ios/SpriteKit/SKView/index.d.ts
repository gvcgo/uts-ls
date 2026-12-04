import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * A view subclass that renders a SpriteKit scene. 
 */
export class SKView extends UIKit.UIView{
    /**
     * A Boolean value that indicates whether the view’s scene animations are paused.
     */
    isPaused: Swift.Bool
    /**
     * A Boolean value that indicates whether the view displays a frame rate indicator.
     */
    showsFPS: Swift.Bool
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
     * A Boolean value that indicates whether the content is rendered asynchronously.
     */
    isAsynchronous: Swift.Bool
    /**
     * A Boolean property that indicates whether the view is rendered using transparency.
     */
    allowsTransparency: Swift.Bool
    /**
     * A Boolean value that indicates whether parent-child and sibling relationships affect the rendering order of nodes in the scene.
     */
    ignoresSiblingOrder: Swift.Bool
    /**
     * A Boolean value that indicates whether the view automatically culls non-visible nodes from the rendering tree.
     */
    shouldCullNonVisibleNodes: Swift.Bool
    /**
     * The animation frame rate that the view uses to render its scene.
     */
    preferredFramesPerSecond: Swift.Int
    disableDepthStencilBuffer: Swift.Bool
    /**
     * A delegate that allows dynamic control of the view's render rate.
     */
    delegate: SpriteKit.SKViewDelegate
    /**
     * The number of frames that must pass before the scene is called to update its contents.
     */
    frameInterval: Swift.Int
    preferredFrameRate: Swift.Float
    /**
     * Transitions from the current scene to a new scene.
     * @paramLabel _
     */
    presentScene(param1: SpriteKit.SKScene): void;
    /**
     * Transitions from the current scene to a new scene.
     * @paramLabel _
     * @paramLabel transition
     */
    presentScene(param1: SpriteKit.SKScene, transition: SpriteKit.SKTransition): void;
    /**
     * The scene currently presented by this view.
     */
    scene: SpriteKit.SKScene
    /**
     * Renders the contents of a node tree and returns the rendered image as a texture.
     * @paramLabel from
     */
    texture(from: SpriteKit.SKNode): SpriteKit.SKTexture;
    /**
     * Renders the contents of a node tree and returns the rendered image as a texture.
     * @paramLabel from
     * @paramLabel crop
     */
    texture(from: SpriteKit.SKNode, crop: CoreFoundation.CGRect): SpriteKit.SKTexture;
    /**
     * Converts a point from view coordinates to scene coordinates.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGPoint, to: SpriteKit.SKScene): CoreFoundation.CGPoint;
    /**
     * Converts a point from view coordinates to scene coordinates.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGPoint, from: SpriteKit.SKScene): CoreFoundation.CGPoint;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}