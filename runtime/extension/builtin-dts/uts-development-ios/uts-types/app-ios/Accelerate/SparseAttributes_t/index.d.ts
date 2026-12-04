import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents the attributes of a matrix.
 */
export class SparseAttributes_t{
    /**
     * Returns a new sparse attributes structure.
     */
    constructor();
    /**
     * Returns a new sparse attributes structure.
     * @paramLabel transpose
     * @paramLabel triangle
     * @paramLabel kind
     * @paramLabel _reserved
     * @paramLabel _allocatedBySparse
     */
    constructor(transpose: Swift.Bool, triangle: Accelerate.SparseTriangle_t, kind: Accelerate.SparseKind_t, _reserved: Swift.UInt32, _allocatedBySparse: Swift.Bool);
}