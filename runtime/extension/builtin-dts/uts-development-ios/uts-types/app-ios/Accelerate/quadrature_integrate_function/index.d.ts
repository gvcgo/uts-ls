import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export class quadrature_integrate_function{
    /**
     * @paramLabel fun
     * @paramLabel fun_arg
     */
    constructor(fun: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int, Swift.UnsafePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Double>])=> void, fun_arg: Swift.UnsafeMutableRawPointer);
}