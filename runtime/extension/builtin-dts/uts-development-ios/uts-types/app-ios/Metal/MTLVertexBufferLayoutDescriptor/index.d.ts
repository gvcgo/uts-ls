import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that configures how a render pipeline fetches data to send to the vertex function.
 */
export class MTLVertexBufferLayoutDescriptor extends ObjectiveC.NSObject{
    /**
     * The distance, in bytes, between the attribute data of two vertices in the buffer.
     */
    stride: Swift.Int
    /**
     * The circumstances under which the vertex and its attributes are presented to the vertex function.
     */
    stepFunction: Metal.MTLVertexStepFunction
    /**
     * The interval at which the vertex and its attributes are presented to the vertex function.
     */
    stepRate: Swift.Int
    constructor();
}