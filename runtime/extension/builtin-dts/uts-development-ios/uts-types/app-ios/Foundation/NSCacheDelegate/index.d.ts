import * as Foundation from 'Foundation';

/**
 * The delegate of an 
 object implements this protocol to perform specialized actions when an object is about to be evicted or removed from the cache.
 */
export interface NSCacheDelegate<NSCacheDelegate> extends NSObjectProtocol{
    /**
     * Called when an object is about to be evicted or removed from the cache.
     * @paramLabel _
     * @paramLabel willEvictObject
     */
    cache<NSCacheDelegate>(param1: Foundation.NSCache<AnyObject, AnyObject>, willEvictObject: any): void;
}