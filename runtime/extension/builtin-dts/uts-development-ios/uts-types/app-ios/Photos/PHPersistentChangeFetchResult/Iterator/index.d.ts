import * as Photos from 'Photos';

export namespace PHPersistentChangeFetchResult{
    export class Iterator{
        /**
         * @paramLabel fetchResult
         */
        constructor(fetchResult: Photos.PHPersistentChangeFetchResult);
        next(): Photos.PHPersistentChange;
    }
}