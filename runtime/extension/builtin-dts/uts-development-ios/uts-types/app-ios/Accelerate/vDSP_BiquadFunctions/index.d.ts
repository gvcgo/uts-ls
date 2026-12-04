import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

/**
 * A protocol that defines functions for biquadratic filtering.
 */
export interface vDSP_BiquadFunctions{
    /**
     * @paramLabel channelCount
     * @paramLabel coefficients
     * @paramLabel sectionCount
     */
    /**
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel delays
     * @paramLabel setup
     * @paramLabel sectionCount
     * @paramLabel count
     */
    /**
     * @paramLabel setup
     * @paramLabel pInputs
     * @paramLabel pOutputs
     * @paramLabel count
     */
    /**
     * @paramLabel channelCount
     * @paramLabel biquadSetup
     */
}

export namespace vDSP_BiquadFunctions{
    export function makeBiquadSetup<vDSP_BiquadFunctions>(channelCount: Swift.UInt, coefficients: Swift.Double[], sectionCount: Swift.UInt): Swift.OpaquePointer;
    export function applySingle<vDSP_BiquadFunctions, U, V>(source: U, destination: V, delays: Swift.UnsafeMutablePointer<Self.Scalar>, setup: Swift.OpaquePointer, sectionCount: Swift.UInt, count: Swift.UInt): void;
    export function applyMulti<vDSP_BiquadFunctions>(setup: Swift.OpaquePointer, pInputs: Swift.UnsafeMutablePointer<Swift.UnsafePointer>, pOutputs: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, count: Swift.UInt): void;
    export function destroySetup<vDSP_BiquadFunctions>(channelCount: Swift.UInt, biquadSetup: Swift.OpaquePointer): void;
}