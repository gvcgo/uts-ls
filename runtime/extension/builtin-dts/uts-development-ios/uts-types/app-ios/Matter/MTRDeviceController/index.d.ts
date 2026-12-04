import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class MTRDeviceController extends ObjectiveC.NSObject{
    isRunning: Swift.Bool
    controllerNodeId: Foundation.NSNumber
    /**
     * @paramLabel _
     * @paramLabel discriminator
     * @paramLabel setupPINCode
     */
    pairDevice(param1: Swift.UInt64, discriminator: Swift.UInt16, setupPINCode: Swift.UInt32): void;
    /**
     * @paramLabel _
     * @paramLabel address
     * @paramLabel port
     * @paramLabel setupPINCode
     */
    pairDevice(param1: Swift.UInt64, address: Swift.String, port: Swift.UInt16, setupPINCode: Swift.UInt32): void;
    /**
     * @paramLabel _
     * @paramLabel onboardingPayload
     */
    pairDevice(param1: Swift.UInt64, onboardingPayload: Swift.String): void;
    /**
     * @paramLabel _
     * @paramLabel commissioningParams
     */
    commissionDevice(param1: Swift.UInt64, commissioningParams: Matter.MTRCommissioningParameters): void;
    /**
     * @paramLabel _
     * @paramLabel ignoreAttestationFailure
     */
    continueCommissioningDevice(param1: Swift.UnsafeMutableRawPointer, ignoreAttestationFailure: Swift.Bool): void;
    /**
     * @paramLabel _
     */
    stopDevicePairing(param1: Swift.UInt64): void;
    /**
     * @paramLabel _
     */
    getDeviceBeingCommissioned(param1: Swift.UInt64): Matter.MTRBaseDevice;
    /**
     * @paramLabel _
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    getBaseDevice(param1: Swift.UInt64, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Matter.MTRBaseDevice, Error])=> void): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel duration
     */
    openPairingWindow(param1: Swift.UInt64, duration: Swift.Int): void;
    /**
     * @paramLabel withPIN
     * @paramLabel duration
     * @paramLabel discriminator
     * @paramLabel setupPIN
     */
    openPairingWindow(withPIN: Swift.UInt64, duration: Swift.Int, discriminator: Swift.Int, setupPIN: Swift.Int): Swift.String;
    /**
     * @paramLabel _
     * @paramLabel queue
     */
    setPairingDelegate(param1: Matter.MTRDevicePairingDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * @paramLabel _
     * @paramLabel queue
     */
    setNocChainIssuer(param1: Matter.MTRNOCChainIssuer, queue: Dispatch.DispatchQueue): void;
    /**
     * @paramLabel forDeviceId
     */
    fetchAttestationChallenge(forDeviceId: Swift.UInt64): Foundation.Data;
    /**
     * @paramLabel _
     * @paramLabel iterations
     * @paramLabel salt
     */
    computePaseVerifier(param1: Swift.UInt32, iterations: Swift.UInt32, salt: Foundation.Data): Foundation.Data;
    shutdown(): void;
    /**
     * @paramLabel withId
     * @paramLabel xpcConnect
     */
    static sharedController(withId: Foundation.NSCopying, xpcConnect: (param0: void)=> Foundation.NSXPCConnection): Matter.MTRDeviceController;
    /**
     * @paramLabel _
     */
    static encodeXPCResponseValues(param1: []): [];
    /**
     * @paramLabel _
     */
    static decodeXPCResponseValues(param1: []): [];
    /**
     * @paramLabel _
     */
    static encodeXPCReadParams(param1: Matter.MTRReadParams): ;
    /**
     * @paramLabel _
     */
    static decodeXPCReadParams(param1: ): Matter.MTRReadParams;
    /**
     * @paramLabel _
     */
    static encodeXPCSubscribeParams(param1: Matter.MTRSubscribeParams): ;
    /**
     * @paramLabel _
     */
    static decodeXPCSubscribeParams(param1: ): Matter.MTRSubscribeParams;
}