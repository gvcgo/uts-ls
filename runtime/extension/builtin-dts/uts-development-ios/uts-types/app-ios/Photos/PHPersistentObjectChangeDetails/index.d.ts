import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHPersistentObjectChangeDetails extends ObjectiveC.NSObject{
    objectType: Photos.PHObjectType
    insertedLocalIdentifiers: Swift.Set<Swift.String>
    updatedLocalIdentifiers: Swift.Set<Swift.String>
    deletedLocalIdentifiers: Swift.Set<Swift.String>
}