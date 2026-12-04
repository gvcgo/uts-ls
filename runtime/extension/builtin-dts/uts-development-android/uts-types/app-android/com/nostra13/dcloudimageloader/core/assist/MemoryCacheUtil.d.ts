import List from '../../../../../java/util/List';
import ImageSize from '../../../../../com/nostra13/dcloudimageloader/core/assist/ImageSize';
import MemoryCacheAware from '../../../../../com/nostra13/dcloudimageloader/cache/memory/MemoryCacheAware';
import Class from '../../../../../java/lang/Class';
import Comparator from '../../../../../java/util/Comparator';
export default class MemoryCacheUtil {
    public static class: Class<MemoryCacheUtil>;
    public static findCachedBitmapsForImageUri(param0: string, param1: MemoryCacheAware): List<any>;
    public static generateKey(param0: string, param1: ImageSize): string;
    public static findCacheKeysForImageUri(param0: string, param1: MemoryCacheAware): List<any>;
    public static removeFromCache(param0: string, param1: MemoryCacheAware): void;
    public static createFuzzyKeyComparator(): Comparator<any>;
}
