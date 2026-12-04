import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

export class SparseOpaqueSubfactor_Double{
    constructor();
    /**
     * @paramLabel attributes
     * @paramLabel contents
     * @paramLabel factor
     * @paramLabel workspaceRequiredStatic
     * @paramLabel workspaceRequiredPerRHS
     */
    constructor(attributes: Accelerate.SparseAttributes_t, contents: Accelerate.SparseSubfactor_t, factor: Accelerate.SparseOpaqueFactorization_Double, workspaceRequiredStatic: Swift.Int, workspaceRequiredPerRHS: Swift.Int);
}