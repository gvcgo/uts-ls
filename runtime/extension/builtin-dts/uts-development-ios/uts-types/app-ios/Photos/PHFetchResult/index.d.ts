import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class PHFetchResult<ObjectType> extends ObjectiveC.NSObject{
    count: Swift.Int
    /**
     * @paramLabel at
     */
    object<ObjectType>(at: Swift.Int): ObjectType;
    /**
     * @paramLabel _
     */
    contains<ObjectType>(param1: ObjectType): Swift.Bool;
    /**
     * @paramLabel of
     */
    index<ObjectType>(of: ObjectType): Swift.Int;
    /**
     * @paramLabel of
     * @paramLabel in
     */
    index<ObjectType>(of: ObjectType, _in: Foundation._NSRange): Swift.Int;
    firstObject: ObjectType
    lastObject: ObjectType
    /**
     * @paramLabel at
     */
    objects<ObjectType>(at: Foundation.IndexSet): ObjectType[];
    /**
     * @paramLabel _
     */
    enumerateObjects<ObjectType>(param1: (param0: [ObjectType, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * @paramLabel options
     * @paramLabel using
     */
    enumerateObjects<ObjectType>(options: Foundation.NSEnumerationOptions, using: (param0: [ObjectType, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * @paramLabel at
     * @paramLabel options
     * @paramLabel using
     */
    enumerateObjects<ObjectType>(at: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, using: (param0: [ObjectType, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * @paramLabel with
     */
    countOfAssets<ObjectType>(_with: Photos.PHAssetMediaType): Swift.Int;
    constructor<ObjectType>();
}