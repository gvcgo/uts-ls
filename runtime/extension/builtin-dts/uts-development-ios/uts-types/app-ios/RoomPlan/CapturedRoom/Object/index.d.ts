export * from "./Category"

import * as Foundation from 'Foundation';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as RoomPlan from 'RoomPlan';

export namespace CapturedRoom{
    export class Object{
        category: RoomPlan.CapturedRoom.Object.Category
        confidence: RoomPlan.CapturedRoom.Confidence
        dimensions: Swift.SIMD3<Swift.Float>
        transform: simd.simd_float4x4
        identifier: Foundation.UUID
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
    }
}