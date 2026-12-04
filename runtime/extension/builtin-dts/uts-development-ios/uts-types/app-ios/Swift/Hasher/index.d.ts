import * as Swift from 'Swift';

/**
 * The universal hash function used by 
 and 
.
 */
export class Hasher{
    /**
     * Creates a new hasher.
     */
    constructor();
    /**
     * Adds the contents of the given buffer to this hasher, mixing it into the
 
hasher state.
     * @paramLabel _
     */
    combine<H>(param1: H): void;
    /**
     * Adds the contents of the given buffer to this hasher, mixing it into the
 
hasher state.
     * @paramLabel bytes
     */
    combine(bytes: Swift.UnsafeRawBufferPointer): void;
    /**
     * Finalizes the hasher state and returns the hash value.
     */
    finalize(): Swift.Int;
}