import * as Swift from 'Swift';
import * as GSS from 'GSS';

/**
 * The structure for a buffer descriptor that you use to exchange octet streams with many GSS-API functions.
 */
export class gss_buffer_desc_struct{
    /**
     * Initialize a new buffer with the given array of elements.
     */
    constructor();
    /**
     * Initialize a new buffer with the given array of elements.
     * @paramLabel length
     * @paramLabel value
     */
    constructor(length: Swift.Int, value: Swift.UnsafeMutableRawPointer);
}