import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

/**
 * A protocol that defines functions for fast Fourier transform operations.
 */
export interface vDSP_FourierTransformFunctions{
    /**
     * @paramLabel log2n
     * @paramLabel radix
     */
    /**
     * @paramLabel fftSetup
     * @paramLabel log2n
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel direction
     */
    /**
     * @paramLabel fftSetup
     * @paramLabel width
     * @paramLabel height
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel direction
     */
    /**
     * @paramLabel _
     */
}

export namespace vDSP_FourierTransformFunctions{
    export function makeFFTSetup<vDSP_FourierTransformFunctions>(log2n: Swift.UInt, radix: Accelerate.vDSP.Radix): Swift.OpaquePointer;
    export function transform<vDSP_FourierTransformFunctions>(fftSetup: Swift.OpaquePointer, log2n: Swift.UInt, source: Swift.UnsafePointer<Self.SplitComplex>, destination: Swift.UnsafeMutablePointer<Self.SplitComplex>, direction: Accelerate.vDSP.FourierTransformDirection): void;
    export function transform2D<vDSP_FourierTransformFunctions>(fftSetup: Swift.OpaquePointer, width: Swift.Int, height: Swift.Int, source: Swift.UnsafePointer<Self.SplitComplex>, destination: Swift.UnsafeMutablePointer<Self.SplitComplex>, direction: Accelerate.vDSP.FourierTransformDirection): void;
    export function destroySetup<vDSP_FourierTransformFunctions>(param1: Swift.OpaquePointer): void;
}