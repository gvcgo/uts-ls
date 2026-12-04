import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that pads a tensor with the padding sizes you specify.
 */
export class MLCPaddingLayer extends MLCompute.MLCLayer{
    /**
     * The padding type.
     */
    paddingType: MLCompute.MLCPaddingType
    /**
     * The left padding size.
     */
    paddingLeft: Swift.Int
    /**
     * The right padding size.
     */
    paddingRight: Swift.Int
    /**
     * The top padding size.
     */
    paddingTop: Swift.Int
    /**
     * The bottom padding size.
     */
    paddingBottom: Swift.Int
    /**
     * The constant value you use if padding type is constant.
     */
    constantValue: Swift.Float
    /**
     * Creates a padding layer with the constant padding sizes and constant value you specify.
     * @paramLabel reflectionPadding
     */
    constructor(reflectionPadding: Swift.Int[]);
    /**
     * Creates a padding layer with the constant padding sizes and constant value you specify.
     * @paramLabel symmetricPadding
     */
    constructor(symmetricPadding: Swift.Int[]);
    /**
     * Creates a padding layer with the constant padding sizes and constant value you specify.
     * @paramLabel zeroPadding
     */
    constructor(zeroPadding: Swift.Int[]);
    /**
     * Creates a padding layer with the constant padding sizes and constant value you specify.
     * @paramLabel constantPadding
     * @paramLabel constantValue
     */
    constructor(constantPadding: Swift.Int[], constantValue: Swift.Float);
}