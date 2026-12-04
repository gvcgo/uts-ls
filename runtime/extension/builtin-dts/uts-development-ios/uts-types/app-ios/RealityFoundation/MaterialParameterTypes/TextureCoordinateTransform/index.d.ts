import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';

export namespace MaterialParameterTypes{
    export class TextureCoordinateTransform{
        offset: Swift.SIMD2<Swift.Float>
        scale: Swift.SIMD2<Swift.Float>
        rotation: Swift.Float
        /**
         * @paramLabel offset
         * @paramLabel scale
         * @paramLabel rotation
         */
        constructor(offset: Swift.SIMD2<Swift.Float>, scale: Swift.SIMD2<Swift.Float>, rotation: Swift.Float);
    }
}