import * as Swift from 'Swift';
import * as GSS from 'GSS';

/**
 * The structure for an OID descriptor that exchanges object identifiers with many GSS-API functions.
 */
export class gss_OID_desc_struct{
    /**
     * Initialize a new object identifier with the given array of octets.
     */
    constructor();
    /**
     * Initialize a new object identifier with the given array of octets.
     * @paramLabel length
     * @paramLabel elements
     */
    constructor(length: Swift.UInt32, elements: Swift.UnsafeMutableRawPointer);
}