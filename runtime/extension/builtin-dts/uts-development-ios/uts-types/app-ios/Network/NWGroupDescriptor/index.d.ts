import * as Network from 'Network';

/**
 * A protocol that defines a group of endpoints with which you can communicate, such as a multicast group.
 */
export interface NWGroupDescriptor<NWGroupDescriptor>{
    /**
     * The set of endpoints that define the connection group.
     */
    members: Network.NWEndpoint[]
}