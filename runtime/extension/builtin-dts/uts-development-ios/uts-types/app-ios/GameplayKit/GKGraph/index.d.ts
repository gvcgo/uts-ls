import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * A collection of nodes that describes the navigability of a game world and provides 
 methods to search for routes through that space.
 */
export class GKGraph extends ObjectiveC.NSObject{
    /**
     * The list of nodes in the graph.
     */
    nodes: GameplayKit.GKGraphNode[]
    /**
     * Initializes a graph with the specified list of nodes.
     * @paramLabel _
     */
    constructor(param1: GameplayKit.GKGraphNode[]);
    /**
     * Adds a node to the graph, connecting it to the node already in the graph for which the connection has the lowest cost.
     * @paramLabel node
     * @paramLabel bidirectional
     */
    connectToLowestCostNode(node: GameplayKit.GKGraphNode, bidirectional: Swift.Bool): void;
    /**
     * Removes the specified nodes from the graph.
     * @paramLabel _
     */
    remove(param1: GameplayKit.GKGraphNode[]): void;
    /**
     * Adds the specified nodes to the graph.
     * @paramLabel _
     */
    add(param1: GameplayKit.GKGraphNode[]): void;
    /**
     * Computes and returns a sequence of nodes that represents the shortest traversal of the graph between the specified nodes.
     * @paramLabel from
     * @paramLabel to
     */
    findPath(from: GameplayKit.GKGraphNode, to: GameplayKit.GKGraphNode): GameplayKit.GKGraphNode[];
    /**
     * Initializes a graph with the specified list of nodes.
     */
    constructor();
}