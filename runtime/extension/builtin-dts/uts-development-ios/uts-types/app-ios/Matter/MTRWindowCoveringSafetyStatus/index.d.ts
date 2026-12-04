import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRWindowCoveringSafetyStatus{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt16);
    rawValue: Swift.UInt16
    static remoteLockout: Matter.MTRWindowCoveringSafetyStatus
    static tamperDetection: Matter.MTRWindowCoveringSafetyStatus
    static failedCommunication: Matter.MTRWindowCoveringSafetyStatus
    static positionFailure: Matter.MTRWindowCoveringSafetyStatus
    static thermalProtection: Matter.MTRWindowCoveringSafetyStatus
    static obstacleDetected: Matter.MTRWindowCoveringSafetyStatus
    static power: Matter.MTRWindowCoveringSafetyStatus
    static stopInput: Matter.MTRWindowCoveringSafetyStatus
    static motorJammed: Matter.MTRWindowCoveringSafetyStatus
    static hardwareFailure: Matter.MTRWindowCoveringSafetyStatus
    static manualOperation: Matter.MTRWindowCoveringSafetyStatus
    static protection: Matter.MTRWindowCoveringSafetyStatus
}