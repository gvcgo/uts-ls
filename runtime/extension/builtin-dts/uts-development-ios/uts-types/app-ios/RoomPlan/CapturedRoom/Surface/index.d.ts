export * from "./Edge"
export * from "./Curve"
export * from "./Category"

import * as Foundation from 'Foundation';
import * as simd from 'simd';
import * as Swift from 'Swift';
import * as RoomPlan from 'RoomPlan';

export namespace CapturedRoom{
    export class Surface{
        category: RoomPlan.CapturedRoom.Surface.Category
        confidence: RoomPlan.CapturedRoom.Confidence
        completedEdges: Swift.Set<RoomPlan.CapturedRoom.Surface.Edge>
        dimensions: Swift.SIMD3<Swift.Float>
        transform: simd.simd_float4x4
        identifier: Foundation.UUID
        curve: RoomPlan.CapturedRoom.Surface.Curve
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