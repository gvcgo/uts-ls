import * as Swift from 'Swift';
import * as RoomPlan from 'RoomPlan';

export class CapturedRoomData{
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}