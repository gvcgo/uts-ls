import * as Swift from 'Swift';
import * as GSS from 'GSS';

/**
 * The structure for an OID set descriptor that manages an array of OID descriptors.
 */
export class gss_OID_set_desc_struct{
    /**
     * Initialize a new object identifier set with the given identifiers.
     */
    constructor();
    /**
     * Initialize a new object identifier set with the given identifiers.
     * @paramLabel count
     * @paramLabel elements
     */
    constructor(count: Swift.Int, elements: GSS.gss_OID);
}