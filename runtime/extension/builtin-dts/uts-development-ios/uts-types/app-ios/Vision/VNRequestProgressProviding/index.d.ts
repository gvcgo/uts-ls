import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * A protocol for providing progress information on long-running tasks in Vision.
 */
export interface VNRequestProgressProviding<VNRequestProgressProviding> extends NSObjectProtocol{
    /**
     * A block of code executed periodically during a Vision request to report progress on long-running tasks.
     */
    progressHandler: (param0: [Vision.VNRequest, Swift.Double, Error])=> void
    /**
     * A Boolean set to true when a request can't determine its progress in fractions completed.
     */
    indeterminate: Swift.Bool
}