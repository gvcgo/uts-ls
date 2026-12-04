import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export class PHObjectChangeDetails<ObjectType> extends ObjectiveC.NSObject{
    objectBeforeChanges: ObjectType
    objectAfterChanges: ObjectType
    assetContentChanged: Swift.Bool
    objectWasDeleted: Swift.Bool
    constructor<ObjectType>();
}