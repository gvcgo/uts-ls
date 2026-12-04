import * as Swift from 'Swift';
import * as GSS from 'GSS';

/**
 * The structure for a buffer set descriptor that you use to manage an array of buffer descriptors.
 */
export class gss_buffer_set_desc_struct{
    /**
     * Initialize a new buffer set with the given buffers.
     */
    constructor();
    /**
     * Initialize a new buffer set with the given buffers.
     * @paramLabel count
     * @paramLabel elements
     */
    constructor(count: Swift.Int, elements: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>);
}