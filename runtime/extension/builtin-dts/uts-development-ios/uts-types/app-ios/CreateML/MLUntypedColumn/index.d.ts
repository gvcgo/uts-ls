import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

/**
 * A column of untyped values in a data table.
 */
export class MLUntypedColumn{
    /**
     * The number of elements in the column.
     */
    count: Swift.Int
    isEmpty: Swift.Bool
    /**
     * The underlying type of the column.
     */
    type: CreateML.MLDataValue.ValueType
    /**
     * The underlying error present when the column is invalid.
     */
    error: Error
    /**
     * A Boolean value that indicates whether the column is valid.
     */
    isValid: Swift.Bool
    /**
     * @paramLabel type
     */
    column<T>(type: T): CreateML.MLDataColumn<T>;
    /**
     * A cloned data column of integers.
     */
    ints: CreateML.MLDataColumn<Swift.Int>
    /**
     * A cloned data column of doubles.
     */
    doubles: CreateML.MLDataColumn<Swift.Double>
    /**
     * A cloned data column of strings.
     */
    strings: CreateML.MLDataColumn<Swift.String>
    /**
     * A cloned data column of machine learning sequences.
     */
    sequences: CreateML.MLDataColumn<CreateML.MLDataValue.SequenceType>
    /**
     * A cloned data column of machine learning dictionaries.
     */
    dictionaries: CreateML.MLDataColumn<CreateML.MLDataValue.DictionaryType>
    /**
     * A cloned data column of machine learning multi-arrays.
     */
    multiArrays: CreateML.MLDataColumn<CreateML.MLDataValue.MultiArrayType>
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel _
     */
    constructor<S>(param1: S);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel _
     */
    constructor<S, S.Element>(param1: S);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor(repeating: CreateML.MLDataValue, count: Swift.Int);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor<T>(repeating: T, count: Swift.Int);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel _
     */
    constructor(param1: Swift.Range<Swift.Int>);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel _
     */
    constructor(param1: Swift.ClosedRange<Swift.Int>);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     */
    constructor();
    /**
     * Appends the elements of the given column to the end of this column.
     * @paramLabel contentsOf
     */
    append(contentsOf: CreateML.MLUntypedColumn): void;
    /**
     * @paramLabel _
     */
    map<T>(param1: (param0: (CreateML.MLDataValue))=> T): CreateML.MLDataColumn<T>;
    /**
     * @paramLabel _
     */
    map<T>(param1: (param0: (CreateML.MLDataValue))=> T): CreateML.MLDataColumn<T>;
    /**
     * @paramLabel _
     */
    mapMissing<T>(param1: (param0: (CreateML.MLDataValue))=> T): CreateML.MLDataColumn<T>;
    /**
     * @paramLabel to
     */
    map<T>(to: T): CreateML.MLDataColumn<T>;
    /**
     * Creates a subset of the column by removing all elements without a value.
     */
    dropMissing(): CreateML.MLUntypedColumn;
    /**
     * Creates a modified copy of the column such that every missing element is
 
replaced with the given value.
     * @paramLabel with
     */
    fillMissing(_with: CreateML.MLDataValue): CreateML.MLUntypedColumn;
    /**
     * Creates a subset of the column by removing all duplicate elements.
     */
    dropDuplicates(): CreateML.MLUntypedColumn;
    /**
     * Creates a subset of the column, given a number of initial elements.
     * @paramLabel _
     */
    prefix(param1: Swift.Int): CreateML.MLUntypedColumn;
    /**
     * Creates a subset of the column, given a number of final elements.
     * @paramLabel _
     */
    suffix(param1: Swift.Int): CreateML.MLUntypedColumn;
    /**
     * Returns a new MLUntypedColumn containing values sorted by the specified order.
     * @paramLabel byIncreasingOrder
     */
    sort(byIncreasingOrder: Swift.Bool): CreateML.MLUntypedColumn;
    /**
     * Returns a new MLUntypedColumn by copying the original MLUntypedColumn
     */
    copy(): CreateML.MLUntypedColumn;
    /**
     * Creates a new column by immediately evaluating any lazily applied data
 
processing operations stored in the column.
     */
    materialize(): CreateML.MLUntypedColumn;
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel ints
     */
    constructor(ints: CreateML.MLUntypedColumn);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel doubles
     */
    constructor(doubles: CreateML.MLUntypedColumn);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel strings
     */
    constructor(strings: CreateML.MLUntypedColumn);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel sequences
     */
    constructor(sequences: CreateML.MLUntypedColumn);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel dictionaries
     */
    constructor(dictionaries: CreateML.MLUntypedColumn);
    /**
     * Creates a MLUntypedColumn of type MLMultiArray from the specified MLUntypedColumn if the values of
 
the given MLUntypedColumn are convertible to MLDataValue.MultiArrayType.
     * @paramLabel multiArrays
     */
    constructor(multiArrays: CreateML.MLUntypedColumn);
    /**
     * A view of the column for Xcode Playgrounds and lldb.
     */
    customMirror: Swift.Mirror
    /**
     * A text representation of the column.
     */
    description: Swift.String
    /**
     * A text representation of the column for debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the column shown in a playground.
     */
    playgroundDescription: any
}