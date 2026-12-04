import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

export class GKObstacleGraph<NodeType> extends GameplayKit.GKGraph{
    /**
     * The list of obstacle objects in the graph, each of which describes a polygon-shaped impassable area.
     */
    obstacles: GameplayKit.GKPolygonObstacle[]
    /**
     * The distance from obstacle edges that should also be considered impassable.
     */
    bufferRadius: Swift.Float
    /**
     * Initializes a graph with the specified list of obstacles.
     * @paramLabel obstacles
     * @paramLabel bufferRadius
     */
    constructor<NodeType>(obstacles: GameplayKit.GKPolygonObstacle[], bufferRadius: Swift.Float);
    /**
     * Initializes a graph with the specified list of obstacles.
     * @paramLabel obstacles
     * @paramLabel bufferRadius
     * @paramLabel nodeClass
     */
    constructor<NodeType>(obstacles: GameplayKit.GKPolygonObstacle[], bufferRadius: Swift.Float, nodeClass: Swift.AnyObject.Type);
    /**
     * Adds the specified node to the graph, connecting it to its nearest neighbors while ignoring the buffer regions around the specified obstacles.
     * @paramLabel node
     */
    connectUsingObstacles<NodeType>(node: NodeType): void;
    /**
     * Adds the specified node to the graph, connecting it to its nearest neighbors while ignoring the buffer regions around the specified obstacles.
     * @paramLabel node
     * @paramLabel ignoring
     */
    connectUsingObstacles<NodeType>(node: NodeType, ignoring: GameplayKit.GKPolygonObstacle[]): void;
    /**
     * Adds the specified node to the graph, connecting it to its nearest neighbors while ignoring the buffer regions around the specified obstacles.
     * @paramLabel node
     * @paramLabel ignoringBufferRadiusOf
     */
    connectUsingObstacles<NodeType>(node: NodeType, ignoringBufferRadiusOf: GameplayKit.GKPolygonObstacle[]): void;
    /**
     * Adds new obstacles to the graph.
     * @paramLabel _
     */
    addObstacles<NodeType>(param1: GameplayKit.GKPolygonObstacle[]): void;
    /**
     * Removes the specified obstacle from the graph.
     * @paramLabel _
     */
    removeObstacles<NodeType>(param1: GameplayKit.GKPolygonObstacle[]): void;
    /**
     * Removes all obstacles from the graph.
     */
    removeAllObstacles<NodeType>(): void;
    /**
     * Returns the group of nodes corresponding to an obstacle in the graph.
     * @paramLabel for
     */
    nodes<NodeType>(_for: GameplayKit.GKPolygonObstacle): NodeType[];
    /**
     * Prevents the specified nodes from being disconnected due to the addition of obstacles.
     * @paramLabel from
     * @paramLabel to
     */
    lockConnection<NodeType>(from: NodeType, to: NodeType): void;
    /**
     * Allows the specified nodes to be disconnected due to the addition of obstacles.
     * @paramLabel from
     * @paramLabel to
     */
    unlockConnection<NodeType>(from: NodeType, to: NodeType): void;
    /**
     * Returns a Boolean value indicating whether the specified nodes are protected from disconnection due to the addition of obstacles.
     * @paramLabel from
     * @paramLabel to
     */
    isConnectionLocked<NodeType>(from: NodeType, to: NodeType): Swift.Bool;
    /**
     * @paramLabel at
     */
    classForGenericArgument<NodeType>(at: Swift.Int): Swift.AnyObject.Type;
    /**
     * Initializes a graph with the specified list of obstacles.
     * @paramLabel nodes
     */
    constructor<NodeType>(nodes: GameplayKit.GKGraphNode[]);
    /**
     * Initializes a graph with the specified list of obstacles.
     * @paramLabel _
     */
    constructor<NodeType>(param1: GameplayKit.GKGraphNode[]);
    /**
     * Initializes a graph with the specified list of obstacles.
     */
    constructor<NodeType>();
}