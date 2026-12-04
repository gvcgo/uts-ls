import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';

/**
 * An anchor for a physical object that ARKit detects and recreates virtually using a polygonal mesh.  
 */
export class ARMeshAnchor extends ARKit.ARAnchor{
    /**
     * 3D information about the mesh such as its shape and classifications.
     */
    geometry: ARKit.ARMeshGeometry
}