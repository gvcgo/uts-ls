import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * Options for how to place graph nodes when generating the graph, used by the 
 property.
 */
export class GKMeshGraphTriangulationMode{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option to place graph nodes at each vertex in the generated mesh.
     */
    static vertices: GameplayKit.GKMeshGraphTriangulationMode
    /**
     * An option to place graph nodes at the center of each polygon in the generated mesh.
     */
    static centers: GameplayKit.GKMeshGraphTriangulationMode
    /**
     * An option to place graph nodes at the midpoint of each in the generated mesh.
     */
    static edgeMidpoints: GameplayKit.GKMeshGraphTriangulationMode
}