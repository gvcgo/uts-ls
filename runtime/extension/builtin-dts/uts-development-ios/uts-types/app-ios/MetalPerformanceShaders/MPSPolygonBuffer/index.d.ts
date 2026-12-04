import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSPolygonBuffer extends ObjectiveC.NSObject{
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): MPSPolygonBuffer;
    vertexBuffer: Metal.MTLBuffer
    vertexBufferOffset: Swift.Int
    indexBuffer: Metal.MTLBuffer
    indexBufferOffset: Swift.Int
    maskBuffer: Metal.MTLBuffer
    maskBufferOffset: Swift.Int
    polygonCount: Swift.Int
}