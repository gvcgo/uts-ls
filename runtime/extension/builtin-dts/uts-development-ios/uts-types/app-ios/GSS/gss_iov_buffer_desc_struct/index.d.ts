import * as Swift from 'Swift';
import * as GSS from 'GSS';

/**
 * The structure for a vectored I/O buffer and its defined type.
 */
export class gss_iov_buffer_desc_struct{
    /**
     * Initialize a new, empty IOV buffer structure.
     */
    constructor();
    /**
     * Initialize a new, empty IOV buffer structure.
     * @paramLabel type
     * @paramLabel buffer
     */
    constructor(type: Swift.UInt32, buffer: GSS.gss_buffer_desc_struct);
}