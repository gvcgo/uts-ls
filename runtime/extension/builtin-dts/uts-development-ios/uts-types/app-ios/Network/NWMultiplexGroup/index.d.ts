import * as Network from 'Network';

export class NWMultiplexGroup{
    members: Network.NWEndpoint[]
    /**
     * @paramLabel to
     */
    constructor(to: Network.NWEndpoint);
}