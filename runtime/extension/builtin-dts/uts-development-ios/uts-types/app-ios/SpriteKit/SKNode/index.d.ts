import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';

/**
 * The base class of all SpriteKit nodes. 
 */
export class SKNode extends UIKit.UIResponder{
    /**
     * Called when a node is initialized from an .sks file.
     */
    constructor();
    /**
     * Called when a node is initialized from an .sks file.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Called when a node is initialized from an .sks file.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Called when a node is initialized from an .sks file.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
    /**
     * A rectangle in the parent’s coordinate system that contains the node’s content, ignoring the node’s children.
     */
    frame: CoreFoundation.CGRect
    /**
     * Returns a rectangle in the parent’s coordinate system that contains the position and size of itself and all child nodes. 
     */
    calculateAccumulatedFrame(): CoreFoundation.CGRect;
    /**
     * The position of the node in its parent's coordinate system.
     */
    position: CoreFoundation.CGPoint
    /**
     * The height of the node relative to its parent.
     */
    zPosition: CoreGraphics.CGFloat
    /**
     * The Euler rotation about the z axis (in radians).
     */
    zRotation: CoreGraphics.CGFloat
    /**
     * A scaling factor that multiplies the width of a node and its children.
     */
    xScale: CoreGraphics.CGFloat
    /**
     * A scaling factor that multiplies the height of a node and its children.
     */
    yScale: CoreGraphics.CGFloat
    /**
     * A speed modifier applied to all actions executed by a node and its descendants.
     */
    speed: CoreGraphics.CGFloat
    /**
     * The transparency value applied to the node’s contents.
     */
    alpha: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether actions on the node and its descendants are processed.
     */
    isPaused: Swift.Bool
    /**
     * A Boolean value that determines whether a node and its descendants are rendered.
     */
    isHidden: Swift.Bool
    /**
     * A Boolean value that indicates whether the node receives touch events.
     */
    isUserInteractionEnabled: Swift.Bool
    /**
     * The focus behavior for a node.
     */
    focusBehavior: SpriteKit.SKNodeFocusBehavior
    /**
     * The node’s parent node.
     */
    parent: SpriteKit.SKNode
    /**
     * The node’s children.
     */
    children: SpriteKit.SKNode[]
    /**
     * The node’s assignable name.
     */
    name: Swift.String
    /**
     * The scene node that contains this node.
     */
    scene: SpriteKit.SKScene
    /**
     * The physics body associated with the node.
     */
    physicsBody: SpriteKit.SKPhysicsBody
    /**
     * A dictionary containing arbitrary data.
     */
    userData: Foundation.NSMutableDictionary
    /**
     * The reach constraints to apply to the node when executing a reach action.
     */
    reachConstraints: SpriteKit.SKReachConstraints
    /**
     * A list of constraints to apply to the node.
     */
    constraints: SpriteKit.SKConstraint[]
    /**
     * The values of each attribute associated with the node's attached shader. 
     */
    attributeValues: 
    /**
     * The value of a shader attribute.
     * @paramLabel forAttributeNamed
     */
    value(forAttributeNamed: Swift.String): SpriteKit.SKAttributeValue;
    /**
     * Sets an attribute value for an attached shader
     * @paramLabel _
     * @paramLabel forAttribute
     */
    setValue(param1: SpriteKit.SKAttributeValue, forAttribute: Swift.String): void;
    /**
     * Sets the 
 and 
 properties of the node.
     * @paramLabel _
     */
    setScale(param1: CoreGraphics.CGFloat): void;
    /**
     * Adds a node to the end of the receiver’s list of child nodes.
     * @paramLabel _
     */
    addChild(param1: SpriteKit.SKNode): void;
    /**
     * Inserts a node into a specific position in the receiver’s list of child nodes.
     * @paramLabel _
     * @paramLabel at
     */
    insertChild(param1: SpriteKit.SKNode, at: Swift.Int): void;
    /**
     * Removes a list of children from the receiving node.
     * @paramLabel in
     */
    removeChildren(_in: SpriteKit.SKNode[]): void;
    /**
     * Removes all of the node’s children.
     */
    removeAllChildren(): void;
    /**
     * Removes the receiving node from its parent.
     */
    removeFromParent(): void;
    /**
     * Moves the node to a new parent node in the scene. 
     * @paramLabel toParent
     */
    move(toParent: SpriteKit.SKNode): void;
    /**
     * Searches the children of the receiving node for a node with a specific name.
     * @paramLabel withName
     */
    childNode(withName: Swift.String): SpriteKit.SKNode;
    /**
     * Searches the children of the receiving node to perform processing for nodes that share a name.
     * @paramLabel withName
     * @paramLabel using
     */
    enumerateChildNodes(withName: Swift.String, using: (param0: [SpriteKit.SKNode, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns a Boolean value that indicates whether the node is a descendant of the target node.
     * @paramLabel _
     */
    inParentHierarchy(param1: SpriteKit.SKNode): Swift.Bool;
    /**
     * Adds an identifiable action to the list of actions executed by the node.
     * @paramLabel _
     */
    run(param1: SpriteKit.SKAction): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node.
     * @paramLabel _
     * @paramLabel completion
     */
    run(param1: SpriteKit.SKAction, completion: (param0: void)=> void): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node.
     * @paramLabel _
     */
    run(param1: SpriteKit.SKAction): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node.
     * @paramLabel _
     * @paramLabel withKey
     */
    run(param1: SpriteKit.SKAction, withKey: Swift.String): void;
    /**
     * Returns a Boolean value that indicates whether the node is executing actions.
     */
    hasActions(): Swift.Bool;
    /**
     * Returns an action associated with a specific key.
     * @paramLabel forKey
     */
    action(forKey: Swift.String): SpriteKit.SKAction;
    /**
     * Removes an action associated with a specific key.
     * @paramLabel forKey
     */
    removeAction(forKey: Swift.String): void;
    /**
     * Ends and removes all actions from the node.
     */
    removeAllActions(): void;
    /**
     * Returns a Boolean value that indicates whether a point lies inside the parent’s coordinate system.
     * @paramLabel _
     */
    contains(param1: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Returns the deepest visible descendant that intersects a point.
     * @paramLabel _
     */
    atPoint(param1: CoreFoundation.CGPoint): SpriteKit.SKNode;
    /**
     * Returns an array of all visible descendants that intersect a point.
     * @paramLabel at
     */
    nodes(at: CoreFoundation.CGPoint): SpriteKit.SKNode[];
    /**
     * Converts a point in this node’s coordinate system to the coordinate system of another node in the node tree.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGPoint, from: SpriteKit.SKNode): CoreFoundation.CGPoint;
    /**
     * Converts a point in this node’s coordinate system to the coordinate system of another node in the node tree.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGPoint, to: SpriteKit.SKNode): CoreFoundation.CGPoint;
    /**
     * Returns a Boolean value that indicates whether this node intersects the specified node.
     * @paramLabel _
     */
    intersects(param1: SpriteKit.SKNode): Swift.Bool;
    /**
     * Compares the parameter node to the receiving node.
     * @paramLabel to
     */
    isEqual(to: SpriteKit.SKNode): Swift.Bool;
}