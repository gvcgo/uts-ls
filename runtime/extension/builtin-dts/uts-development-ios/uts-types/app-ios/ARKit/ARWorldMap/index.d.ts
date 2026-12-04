import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * The state in a world-tracking AR session during which a device maps the user's position in physical space and proximity to anchor objects.
 */
export class ARWorldMap extends ObjectiveC.NSObject{
    /**
     * The center point of the world map's space-mapping data, relative to the world coordinate origin of the session the map was recorded in.
     */
    center: Swift.SIMD3<Swift.Float>
    /**
     * The size of the world map's space-mapping data, relative to the world coordinate origin of the session the map was recorded in.
     */
    extent: Swift.SIMD3<Swift.Float>
    /**
     * The set of anchors recorded in the world map.
     */
    anchors: ARKit.ARAnchor[]
    /**
     * A coarse representation of the space-mapping data recorded in the world map.
     */
    rawFeaturePoints: ARKit.ARPointCloud
}