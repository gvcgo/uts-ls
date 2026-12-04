import * as Metal from 'Metal';
import * as RealityFoundation from 'RealityFoundation';

export namespace MaterialParameters{
    export namespace Texture{
        export class Sampler{
            constructor();
            /**
             * @paramLabel _
             */
            constructor(param1: Metal.MTLSamplerDescriptor);
            /**
             * @paramLabel _
             */
            modify<R>(param1: (param0: (Metal.MTLSamplerDescriptor))=> R): R;
            /**
             * @paramLabel _
             */
            access<R>(param1: (param0: (Metal.MTLSamplerDescriptor))=> R): R;
        }
    }
}