import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

/**
 * A protocol that defines functions for discrete Fourier transform operations.
 */
export interface vDSP_DFTFunctions{
    /**
     * @paramLabel previous
     * @paramLabel count
     * @paramLabel direction
     * @paramLabel transformType
     */
    /**
     * @paramLabel dftSetup
     * @paramLabel inputReal
     * @paramLabel inputImaginary
     * @paramLabel outputReal
     * @paramLabel outputImaginary
     */
    /**
     * @paramLabel _
     */
}

export namespace vDSP_DFTFunctions{
    export function makeDFTSetup<vDSP_DFTFunctions, T>(previous: Accelerate.vDSP.DFT<T>, count: Swift.Int, direction: Accelerate.vDSP.FourierTransformDirection, transformType: Accelerate.vDSP.DFTTransformType): Swift.OpaquePointer;
    export function transform<vDSP_DFTFunctions, U, V>(dftSetup: Swift.OpaquePointer, inputReal: U, inputImaginary: U, outputReal: V, outputImaginary: V): void;
    export function destroySetup<vDSP_DFTFunctions>(param1: Swift.OpaquePointer): void;
}