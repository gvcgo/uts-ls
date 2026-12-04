import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as MetalKit from 'MetalKit';

/**
 * An interface for allocating a MetalKit buffer that backs the vertex data of a Model I/O mesh, suitable for use in a Metal app.
 */
export class MTKMeshBufferAllocator extends ObjectiveC.NSObject{
    /**
     * Initializes a new allocator object.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * The device used to create Metal objects.
     */
    device: Metal.MTLDevice
}