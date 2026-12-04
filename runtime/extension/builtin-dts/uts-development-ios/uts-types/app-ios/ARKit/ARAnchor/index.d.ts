import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that specifies the position and orientation of an item in the physical environment. 
 */
export class ARAnchor extends ObjectiveC.NSObject{
    /**
     * A unique identifier for the anchor.
     */
    identifier: Foundation.UUID
    /**
     * A descriptive name for the anchor.
     */
    name: Swift.String
    /**
     * The unique identifier of the session that owns this anchor.
     */
    sessionIdentifier: Foundation.UUID
    /**
     * A matrix encoding the position, orientation, and scale of the anchor relative to the world coordinate space of the AR session the anchor is placed in. 
     */
    transform: simd.simd_float4x4
    /**
     * Creates a new anchor object with the specified transform and a descriptive name.
     * @paramLabel transform
     */
    constructor(transform: simd.simd_float4x4);
    /**
     * Creates a new anchor object with the specified transform and a descriptive name.
     * @paramLabel name
     * @paramLabel transform
     */
    constructor(name: Swift.String, transform: simd.simd_float4x4);
}