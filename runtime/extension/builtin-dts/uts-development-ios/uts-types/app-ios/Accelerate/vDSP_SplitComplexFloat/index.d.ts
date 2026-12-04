import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

export class vDSP_SplitComplexFloat{
    /**
     * @paramLabel log2n
     * @paramLabel radix
     */
    static makeFFTSetup(log2n: Swift.UInt, radix: Accelerate.vDSP.Radix): Swift.OpaquePointer;
    /**
     * @paramLabel fftSetup
     * @paramLabel log2n
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel direction
     */
    static transform(fftSetup: Swift.OpaquePointer, log2n: Swift.UInt, source: Swift.UnsafePointer<Accelerate.DSPSplitComplex>, destination: Swift.UnsafeMutablePointer<Accelerate.DSPSplitComplex>, direction: Accelerate.vDSP.FourierTransformDirection): void;
    /**
     * @paramLabel fftSetup
     * @paramLabel width
     * @paramLabel height
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel direction
     */
    static transform2D(fftSetup: Swift.OpaquePointer, width: Swift.Int, height: Swift.Int, source: Swift.UnsafePointer<Accelerate.DSPSplitComplex>, destination: Swift.UnsafeMutablePointer<Accelerate.DSPSplitComplex>, direction: Accelerate.vDSP.FourierTransformDirection): void;
    /**
     * @paramLabel _
     */
    static destroySetup(param1: Swift.OpaquePointer): void;
}