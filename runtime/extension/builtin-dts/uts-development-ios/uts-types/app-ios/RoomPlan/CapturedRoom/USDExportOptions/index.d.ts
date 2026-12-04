import * as RoomPlan from 'RoomPlan';
import * as Swift from 'Swift';

export namespace CapturedRoom{
    export class USDExportOptions{
        rawValue: Swift.Int32
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int32);
        static parametric: RoomPlan.CapturedRoom.USDExportOptions
        static mesh: RoomPlan.CapturedRoom.USDExportOptions
    }
}