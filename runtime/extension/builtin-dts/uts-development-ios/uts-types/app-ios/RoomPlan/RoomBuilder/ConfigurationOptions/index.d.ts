import * as RoomPlan from 'RoomPlan';
import * as Swift from 'Swift';

export namespace RoomBuilder{
    export class ConfigurationOptions{
        rawValue: Swift.Int
        static beautifyObjects: RoomPlan.RoomBuilder.ConfigurationOptions
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
    }
}