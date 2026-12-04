import * as CreateML from 'CreateML';

export interface MLDataValueConvertible{
    /**
     * The underlying type the conforming type uses when it wraps itself in a
 
data value.
     */
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel from
     */
    constructor<MLDataValueConvertible>(from: CreateML.MLDataValue);
    /**
     * Creates an instance of the conforming type from a data value.
     */
    constructor<MLDataValueConvertible>();
    /**
     * The value of the conforming type’s instance wrapped in a data value.
     */
    dataValue: CreateML.MLDataValue
}

export namespace MLDataValueConvertible{
    export var dataValueType: CreateML.MLDataValue.ValueType
}