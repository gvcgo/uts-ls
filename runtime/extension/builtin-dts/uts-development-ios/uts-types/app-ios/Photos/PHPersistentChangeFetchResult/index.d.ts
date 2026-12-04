export * from "./Iterator"

import * as ObjectiveC from 'ObjectiveC';
import * as Photos from 'Photos';

export class PHPersistentChangeFetchResult extends ObjectiveC.NSObject{
    makeIterator(): Photos.PHPersistentChangeFetchResult.Iterator;
}