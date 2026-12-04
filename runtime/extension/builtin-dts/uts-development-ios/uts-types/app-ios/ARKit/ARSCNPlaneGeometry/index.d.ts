import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as Metal from 'Metal';
import * as ARKit from 'ARKit';

/**
 * A SceneKit representation of the 2D shape of a plane, for use with plane detection results in an AR session.
 */
export class ARSCNPlaneGeometry extends SceneKit.SCNGeometry{
    /**
     * Creates a SceneKit plane geometry for rendering with the specified Metal device object.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Reshapes the SceneKit geometry to match the specified plane mesh.
     * @paramLabel from
     */
    update(from: ARKit.ARPlaneGeometry): void;
    /**
     * Creates a SceneKit plane geometry for rendering with the specified Metal device object.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a SceneKit plane geometry for rendering with the specified Metal device object.
     */
    constructor();
}