import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';

export class PHChange extends ObjectiveC.NSObject{
    constructor();
    /**
     * @paramLabel for
     */
    changeDetails<T>(_for: T): Photos.PHObjectChangeDetails<T>;
    /**
     * @paramLabel for
     */
    changeDetails<T>(_for: Photos.PHFetchResult<T>): Photos.PHFetchResultChangeDetails<T>;
}