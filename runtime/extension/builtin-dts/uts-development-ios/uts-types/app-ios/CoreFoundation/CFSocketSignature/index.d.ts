import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFSocketSignature{
    constructor();
    /**
     * @paramLabel protocolFamily
     * @paramLabel socketType
     * @paramLabel protocol
     * @paramLabel address
     */
    constructor(protocolFamily: Swift.Int32, socketType: Swift.Int32, protocol: Swift.Int32, address: Swift.Unmanaged<Swift.Unmanaged>);
}