import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export interface MTRPersistentStorageDelegate<MTRPersistentStorageDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel forKey
     */
    storageData<MTRPersistentStorageDelegate>(forKey: Swift.String): Foundation.Data;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    setStorageData<MTRPersistentStorageDelegate>(param1: Foundation.Data, forKey: Swift.String): Swift.Bool;
    /**
     * @paramLabel forKey
     */
    removeStorageData<MTRPersistentStorageDelegate>(forKey: Swift.String): Swift.Bool;
}