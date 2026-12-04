import * as RoomPlan from 'RoomPlan';

export interface RoomCaptureSessionDelegate<RoomCaptureSessionDelegate>{
    /**
     * @paramLabel _
     * @paramLabel didUpdate
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didUpdate: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didAdd
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didAdd: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didChange
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didChange: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didRemove
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didRemove: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didProvide
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didProvide: RoomPlan.RoomCaptureSession.Instruction): void;
    /**
     * @paramLabel _
     * @paramLabel didStartWith
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didStartWith: RoomPlan.RoomCaptureSession.Configuration): void;
    /**
     * @paramLabel _
     * @paramLabel didEndWith
     * @paramLabel error
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didEndWith: RoomPlan.CapturedRoomData, error: Error): void;
    /**
     * @paramLabel _
     * @paramLabel didUpdate
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didUpdate: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didAdd
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didAdd: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didChange
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didChange: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didRemove
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didRemove: RoomPlan.CapturedRoom): void;
    /**
     * @paramLabel _
     * @paramLabel didProvide
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didProvide: RoomPlan.RoomCaptureSession.Instruction): void;
    /**
     * @paramLabel _
     * @paramLabel didStartWith
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didStartWith: RoomPlan.RoomCaptureSession.Configuration): void;
    /**
     * @paramLabel _
     * @paramLabel didEndWith
     * @paramLabel error
     */
    captureSession<RoomCaptureSessionDelegate>(param1: RoomPlan.RoomCaptureSession, didEndWith: RoomPlan.CapturedRoomData, error: Error): void;
}