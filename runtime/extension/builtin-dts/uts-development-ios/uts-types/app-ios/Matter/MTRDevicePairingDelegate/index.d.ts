import * as Matter from 'Matter';

export interface MTRDevicePairingDelegate<MTRDevicePairingDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    onStatusUpdate<MTRDevicePairingDelegate>(param1: Matter.MTRPairingStatus): void;
    /**
     * @paramLabel _
     */
    onPairingComplete<MTRDevicePairingDelegate>(param1: Error): void;
    /**
     * @paramLabel _
     */
    onCommissioningComplete<MTRDevicePairingDelegate>(param1: Error): void;
    /**
     * @paramLabel _
     */
    onPairingDeleted<MTRDevicePairingDelegate>(param1: Error): void;
}