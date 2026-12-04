import * as Swift from 'Swift';
import * as Matter from 'Matter';

export interface MTRDeviceAttestationDelegate<MTRDeviceAttestationDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel completedForDevice
     * @paramLabel attestationDeviceInfo
     * @paramLabel error
     */
    deviceAttestation<MTRDeviceAttestationDelegate>(param1: Matter.MTRDeviceController, completedForDevice: Swift.UnsafeMutableRawPointer, attestationDeviceInfo: Matter.MTRDeviceAttestationDeviceInfo, error: Error): void;
    /**
     * @paramLabel _
     * @paramLabel failedForDevice
     * @paramLabel error
     */
    deviceAttestation<MTRDeviceAttestationDelegate>(param1: Matter.MTRDeviceController, failedForDevice: Swift.UnsafeMutableRawPointer, error: Error): void;
}