import * as Swift from 'Swift';
import * as Metal from 'Metal';

export class MTLAccelerationStructureRefitOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static vertexData: Metal.MTLAccelerationStructureRefitOptions
    static perPrimitiveData: Metal.MTLAccelerationStructureRefitOptions
}