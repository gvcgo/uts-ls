export * from "./Instruction"
export * from "./CaptureError"
export * from "./Configuration"

import * as Swift from 'Swift';
import * as ARKit from 'ARKit';
import * as RoomPlan from 'RoomPlan';

export class RoomCaptureSession{
    constructor();
    /**
     * @paramLabel configuration
     */
    run(configuration: RoomPlan.RoomCaptureSession.Configuration): void;
    stop(): void;
    delegate: RoomPlan.RoomCaptureSessionDelegate
    arSession: ARKit.ARSession
    static isSupported: Swift.Bool
}