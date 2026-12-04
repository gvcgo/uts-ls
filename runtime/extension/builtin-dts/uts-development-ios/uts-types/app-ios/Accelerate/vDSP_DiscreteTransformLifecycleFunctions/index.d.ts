import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

export interface vDSP_DiscreteTransformLifecycleFunctions{
    /**
     * @paramLabel previous
     * @paramLabel count
     * @paramLabel direction
     * @paramLabel transformType
     */
    /**
     * @paramLabel _
     */
}

export namespace vDSP_DiscreteTransformLifecycleFunctions{
    export function makeDiscreteFourierTransform<vDSP_DiscreteTransformLifecycleFunctions>(previous: Swift.OpaquePointer, count: Swift.Int, direction: Accelerate.vDSP.FourierTransformDirection, transformType: Accelerate.vDSP.DFTTransformType): Swift.OpaquePointer;
    export function destroySetup<vDSP_DiscreteTransformLifecycleFunctions>(param1: Swift.OpaquePointer): void;
}