import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

/**
 * A container for index data describing how vertices connect to define a three-dimensional object, or geometry.
 */
export class SCNGeometryElement extends ObjectiveC.NSObject{
    /**
     * Creates a geometry element from the specified data and options.
     * @paramLabel data
     * @paramLabel primitiveType
     * @paramLabel primitiveCount
     * @paramLabel bytesPerIndex
     */
    constructor(data: Foundation.Data, primitiveType: SceneKit.SCNGeometryPrimitiveType, primitiveCount: Swift.Int, bytesPerIndex: Swift.Int);
    /**
     * Creates a geometry element from the specified data and options.
     * @paramLabel buffer
     * @paramLabel primitiveType
     * @paramLabel primitiveCount
     * @paramLabel bytesPerIndex
     */
    constructor(buffer: Metal.MTLBuffer, primitiveType: SceneKit.SCNGeometryPrimitiveType, primitiveCount: Swift.Int, bytesPerIndex: Swift.Int);
    /**
     * The data describing the geometry element.
     */
    data: Foundation.Data
    /**
     * The drawing primitive that connects vertices when rendering the geometry element.
     */
    primitiveType: SceneKit.SCNGeometryPrimitiveType
    /**
     * The number of primitives in the element.
     */
    primitiveCount: Swift.Int
    /**
     * The range of primitives from the geometry element to render.
     */
    primitiveRange: Foundation._NSRange
    /**
     * The number of bytes that represent each index value in the element’s data.
     */
    bytesPerIndex: Swift.Int
    /**
     * The width of each point in the geometry element, as measured in the geometry's local 3D coordinate space.
     */
    pointSize: CoreGraphics.CGFloat
    /**
     * The smallest radius, measured in screen points, at which to render any point in the geometry element.
     */
    minimumPointScreenSpaceRadius: CoreGraphics.CGFloat
    /**
     * The largest radius, measured in screen points, at which to render any point in the geometry element.
     */
    maximumPointScreenSpaceRadius: CoreGraphics.CGFloat
    /**
     * Creates a geometry element from the specified data and options.
     */
    constructor();
    /**
     * Creates a geometry element from the specified data and options.
     * @paramLabel indices
     * @paramLabel primitiveType
     */
    constructor<IndexType>(indices: IndexType[], primitiveType: SceneKit.SCNGeometryPrimitiveType);
}