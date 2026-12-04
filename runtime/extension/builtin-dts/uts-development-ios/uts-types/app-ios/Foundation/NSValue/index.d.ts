import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A simple container for a single C or Objective-C data item.
 */
export class NSValue extends ObjectiveC.NSObject{
    /**
     * Copies the value into the specified buffer.
     * @paramLabel _
     * @paramLabel size
     */
    getValue(param1: Swift.UnsafeMutableRawPointer, size: Swift.Int): void;
    /**
     * A C string containing the Objective-C type of the data contained in the value object.
     */
    objCType: Swift.UnsafePointer<Swift.Int8>
    /**
     * Creates a value object that contains the specified SceneKit 4 x 4 matrix.
     * @paramLabel bytes
     * @paramLabel objCType
     */
    constructor(bytes: Swift.UnsafeRawPointer, objCType: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Creates a value object that contains the specified SceneKit 4 x 4 matrix.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a value object that contains the specified SceneKit 4 x 4 matrix.
     */
    constructor();
    /**
     * Creates a value object that contains the specified SceneKit 4 x 4 matrix.
     * @paramLabel _
     * @paramLabel withObjCType
     */
    constructor(param1: Swift.UnsafeRawPointer, withObjCType: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Creates a value object that contains the specified SceneKit 4 x 4 matrix.
     * @paramLabel nonretainedObject
     */
    constructor(nonretainedObject: any);
    /**
     * The value as a non-retained pointer to an object.
     */
    nonretainedObjectValue: any
    /**
     * Creates a value object that contains the specified SceneKit 4 x 4 matrix.
     * @paramLabel pointer
     */
    constructor(pointer: Swift.UnsafeRawPointer);
    /**
     * Returns the value as an untyped pointer.
     */
    pointerValue: Swift.UnsafeMutableRawPointer
    /**
     * Returns a Boolean value that indicates whether the value object and another value object are equal.
     * @paramLabel to
     */
    isEqual(to: Foundation.NSValue): Swift.Bool;
    /**
     * Copies the value into the specified buffer.
     * @paramLabel _
     */
    getValue(param1: Swift.UnsafeMutableRawPointer): void;
    /**
     * Creates a value object that contains the specified SceneKit 4 x 4 matrix.
     * @paramLabel range
     */
    constructor(range: Foundation._NSRange);
    /**
     * The Foundation range structure representation of the value.
     */
    rangeValue: Foundation._NSRange
    /**
     * @paramLabel of
     */
    value<StoredType>(of: StoredType): StoredType;
}