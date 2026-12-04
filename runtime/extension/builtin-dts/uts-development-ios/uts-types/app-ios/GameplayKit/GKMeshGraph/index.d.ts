import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

export class GKMeshGraph<NodeType> extends GameplayKit.GKGraph{
    /**
     * The list of obstacle objects in the graph, each of which describes a polygon-shaped impassable area.
     */
    obstacles: GameplayKit.GKPolygonObstacle[]
    /**
     * The distance from obstacle edges that should also be considered impassable.
     */
    bufferRadius: Swift.Float
    /**
     * A set of options for how to place graph nodes when triangulating the graph.
     */
    triangulationMode: GameplayKit.GKMeshGraphTriangulationMode
    /**
     * The number of triangles in the mesh.
     */
    triangleCount: Swift.Int
    /**
     * Initializes a graph to cover the specified area.
     * @paramLabel bufferRadius
     * @paramLabel minCoordinate
     * @paramLabel maxCoordinate
     * @paramLabel nodeClass
     */
    constructor<NodeType>(bufferRadius: Swift.Float, minCoordinate: Swift.SIMD2<Swift.Float>, maxCoordinate: Swift.SIMD2<Swift.Float>, nodeClass: Swift.AnyObject.Type);
    /**
     * Initializes a graph to cover the specified area.
     * @paramLabel bufferRadius
     * @paramLabel minCoordinate
     * @paramLabel maxCoordinate
     */
    constructor<NodeType>(bufferRadius: Swift.Float, minCoordinate: Swift.SIMD2<Swift.Float>, maxCoordinate: Swift.SIMD2<Swift.Float>);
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
     * Adds the specified node to the graph, connecting it to its nearest neighbors without creating connections that pass through obstacles or their buffer regions.
     * @paramLabel node
     */
    connectUsingObstacles<NodeType>(node: NodeType): void;
    /**
     * Creates or updates the graph with a network of nodes that describes the open space around its obstacles.
     */
    triangulate<NodeType>(): void;
    /**
     * The triangle definition at the specified index.
     * @paramLabel at
     */
    triangle<NodeType>(at: Swift.Int): GameplayKit.GKTriangle;
    /**
     * @paramLabel at
     */
    classForGenericArgument<NodeType>(at: Swift.Int): Swift.AnyObject.Type;
    /**
     * Initializes a graph to cover the specified area.
     * @paramLabel nodes
     */
    constructor<NodeType>(nodes: GameplayKit.GKGraphNode[]);
    /**
     * Initializes a graph to cover the specified area.
     * @paramLabel _
     */
    constructor<NodeType>(param1: GameplayKit.GKGraphNode[]);
    /**
     * Initializes a graph to cover the specified area.
     */
    constructor<NodeType>();
}