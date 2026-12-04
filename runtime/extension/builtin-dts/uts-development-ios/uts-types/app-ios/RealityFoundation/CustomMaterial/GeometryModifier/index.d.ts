import * as RealityFoundation from 'RealityFoundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

export namespace CustomMaterial{
    export class GeometryModifier{
        name: Swift.String
        library: Metal.MTLLibrary
        /**
         * @paramLabel named
         * @paramLabel in
         */
        constructor(named: Swift.String, _in: Metal.MTLLibrary);
    }
}