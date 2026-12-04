import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * A container for associating GameplayKit objects with a SpriteKit scene.
 */
export class GKScene extends ObjectiveC.NSObject{
    /**
     * Loads the specified SpriteKit scene file, creating a 
 object containing the SpriteKit scene and associated GameplayKit objects.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Loads the specified SpriteKit scene file, creating a 
 object containing the SpriteKit scene and associated GameplayKit objects.
     * @paramLabel fileNamed
     * @paramLabel rootNode
     */
    constructor(fileNamed: Swift.String, rootNode: GameplayKit.GKSceneRootNodeType);
    /**
     * The list of GameplayKit entities managed by the scene.
     */
    entities: GameplayKit.GKEntity[]
    /**
     * The SpriteKit scene managed by this 
 object.
     */
    rootNode: GameplayKit.GKSceneRootNodeType
    /**
     * The list of pathfinding graph objects managed by the scene.
     */
    graphs: 
    /**
     * Adds a GameplayKit entity to the list of entities managed by the scene.
     * @paramLabel _
     */
    addEntity(param1: GameplayKit.GKEntity): void;
    /**
     * Removes a GameplayKit entity from the list of entities managed by the scene.
     * @paramLabel _
     */
    removeEntity(param1: GameplayKit.GKEntity): void;
    /**
     * @paramLabel _
     * @paramLabel name
     */
    addGraph(param1: GameplayKit.GKGraph, name: Swift.String): void;
    /**
     * Removes a pathfinding graph from the list of graphs managed by the scene.
     * @paramLabel _
     */
    removeGraph(param1: Swift.String): void;
    /**
     * Loads the specified SpriteKit scene file, creating a 
 object containing the SpriteKit scene and associated GameplayKit objects.
     */
    constructor();
}