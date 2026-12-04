export * from "./BuildError"
export * from "./ConfigurationOptions"

import * as RoomPlan from 'RoomPlan';

export class RoomBuilder{
    /**
     * @paramLabel options
     */
    constructor(options: RoomPlan.RoomBuilder.ConfigurationOptions);
    /**
     * @paramLabel from
     */
    capturedRoom(from: RoomPlan.CapturedRoomData): RoomPlan.CapturedRoom;
}