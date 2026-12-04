import * as RoomPlan from 'RoomPlan';
import * as Swift from 'Swift';

export interface RoomCaptureViewDelegate<RoomCaptureViewDelegate> extends NSCoding{
    /**
     * @paramLabel shouldPresent
     * @paramLabel error
     */
    captureView<RoomCaptureViewDelegate>(shouldPresent: RoomPlan.CapturedRoomData, error: Error): Swift.Bool;
    /**
     * @paramLabel didPresent
     * @paramLabel error
     */
    captureView<RoomCaptureViewDelegate>(didPresent: RoomPlan.CapturedRoom, error: Error): void;
    /**
     * @paramLabel shouldPresent
     * @paramLabel error
     */
    captureView<RoomCaptureViewDelegate>(shouldPresent: RoomPlan.CapturedRoomData, error: Error): Swift.Bool;
    /**
     * @paramLabel didPresent
     * @paramLabel error
     */
    captureView<RoomCaptureViewDelegate>(didPresent: RoomPlan.CapturedRoom, error: Error): void;
}