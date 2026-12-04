import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';

export class PHPersistentChange extends ObjectiveC.NSObject{
    changeToken: Photos.PHPersistentChangeToken
    /**
     * @paramLabel for
     */
    changeDetails(_for: Photos.PHObjectType): Photos.PHPersistentObjectChangeDetails;
}