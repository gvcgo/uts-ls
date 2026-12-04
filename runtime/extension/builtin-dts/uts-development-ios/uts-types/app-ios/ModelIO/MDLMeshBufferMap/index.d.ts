import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * An object that manages access to a memory buffer used for the data storage of a Model I/O mesh. 
 */
export class MDLMeshBufferMap extends ObjectiveC.NSObject{
    /**
     * Initializes a buffer map object to manage access to the specified memory. 
     * @paramLabel bytes
     * @paramLabel deallocator
     */
    constructor(bytes: Swift.UnsafeMutableRawPointer, deallocator: (param0: void)=> void);
    /**
     * A pointer to the mutable memory managed by the buffer map.
     */
    bytes: Swift.UnsafeMutableRawPointer
    /**
     * Initializes a buffer map object to manage access to the specified memory. 
     */
    constructor();
}