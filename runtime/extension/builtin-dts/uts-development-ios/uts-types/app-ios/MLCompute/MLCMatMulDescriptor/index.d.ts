import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A configuration object you use to create a matrix multiplication layer.
 */
export class MLCMatMulDescriptor extends ObjectiveC.NSObject{
    /**
     * A scalar value you specify to scale the result in C = alpha x A x B.
     */
    alpha: Swift.Float
    /**
     * A Boolean that specifies whether you choose to transpose the last two dimensions of x.
     */
    transposesX: Swift.Bool
    /**
     * A Boolean that specifies whether you choose to transpose the last two dimensions of y.
     */
    transposesY: Swift.Bool
    /**
     * Creates a batched matrix multiplication descriptor with the alpha value and transpose options you specify.
     * @paramLabel alpha
     * @paramLabel transposesX
     * @paramLabel transposesY
     */
    constructor(alpha: Swift.Float, transposesX: Swift.Bool, transposesY: Swift.Bool);
    /**
     * Creates a batched matrix multiplication descriptor with the alpha value and transpose options you specify.
     */
    constructor();
}