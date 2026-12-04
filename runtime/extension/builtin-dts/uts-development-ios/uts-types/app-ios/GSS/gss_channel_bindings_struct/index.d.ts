import * as Swift from 'Swift';
import * as GSS from 'GSS';

/**
 * The structure defining a channel bindings descriptor that specifies the communications channel used to carry a context.
 */
export class gss_channel_bindings_struct{
    /**
     * Initialize a new channel bindings structure with the given configuration.
     */
    constructor();
    /**
     * Initialize a new channel bindings structure with the given configuration.
     * @paramLabel initiator_addrtype
     * @paramLabel initiator_address
     * @paramLabel acceptor_addrtype
     * @paramLabel acceptor_address
     * @paramLabel application_data
     */
    constructor(initiator_addrtype: Swift.UInt32, initiator_address: GSS.gss_buffer_desc_struct, acceptor_addrtype: Swift.UInt32, acceptor_address: GSS.gss_buffer_desc_struct, application_data: GSS.gss_buffer_desc_struct);
}