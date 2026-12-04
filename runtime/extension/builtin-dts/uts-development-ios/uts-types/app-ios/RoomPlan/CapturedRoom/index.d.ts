export * from "./USDExportOptions"
export * from "./Object"
export * from "./Surface"
export * from "./Confidence"
export * from "./Error"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as RoomPlan from 'RoomPlan';

export class CapturedRoom{
    walls: RoomPlan.CapturedRoom.Surface[]
    doors: RoomPlan.CapturedRoom.Surface[]
    windows: RoomPlan.CapturedRoom.Surface[]
    openings: RoomPlan.CapturedRoom.Surface[]
    objects: RoomPlan.CapturedRoom.Object[]
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel to
     * @paramLabel exportOptions
     */
    export(to: Foundation.URL, exportOptions: RoomPlan.CapturedRoom.USDExportOptions): void;
}