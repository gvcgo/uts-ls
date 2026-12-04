import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRThreadNetworkDiagnosticsFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static packetCounts: Matter.MTRThreadNetworkDiagnosticsFeature
    static errorCounts: Matter.MTRThreadNetworkDiagnosticsFeature
    static mleCounts: Matter.MTRThreadNetworkDiagnosticsFeature
    static macCounts: Matter.MTRThreadNetworkDiagnosticsFeature
}