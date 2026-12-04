import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
import DiscCacheAware from '../../../../../com/nostra13/dcloudimageloader/cache/disc/DiscCacheAware';
export default class DiscCacheUtil {
    public static class: Class<DiscCacheUtil>;
    public static findInCache(param0: string, param1: DiscCacheAware): File;
    public static removeFromCache(param0: string, param1: DiscCacheAware): boolean;
}
