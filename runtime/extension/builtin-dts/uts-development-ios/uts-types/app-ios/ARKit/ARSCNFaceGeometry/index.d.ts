import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as ARKit from 'ARKit';

/**
 * A SceneKit representation of face topology for use with face information that an AR session provides.
 */
export class ARSCNFaceGeometry extends SceneKit.SCNGeometry{
    /**
     * Creates a SceneKit face geometry, optionally filling in gaps in the mesh for the eyes and mouth.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Creates a SceneKit face geometry, optionally filling in gaps in the mesh for the eyes and mouth.
     * @paramLabel device
     * @paramLabel fillMesh
     */
    constructor(device: Metal.MTLDevice, fillMesh: Swift.Bool);
    /**
     * Deforms the SceneKit geometry to match the specified face mesh.
     * @paramLabel from
     */
    update(from: ARKit.ARFaceGeometry): void;
    /**
     * Creates a SceneKit face geometry, optionally filling in gaps in the mesh for the eyes and mouth.
     */
    constructor();
    /**
     * Creates a SceneKit face geometry, optionally filling in gaps in the mesh for the eyes and mouth.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
}