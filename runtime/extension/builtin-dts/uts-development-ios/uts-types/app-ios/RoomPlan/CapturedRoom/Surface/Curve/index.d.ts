import * as RoomPlan from 'RoomPlan';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace CapturedRoom{
    export namespace Surface{
        export class Curve{
            radius: Swift.Float
            startAngle: Foundation.Measurement<Foundation.UnitAngle>
            endAngle: Foundation.Measurement<Foundation.UnitAngle>
            /**
             * @paramLabel to
             */
            encode(to: Swift.Encoder): void;
            /**
             * @paramLabel from
             */
            constructor(from: Swift.Decoder);
        }
    }
}