import FileNameGenerator from '../../../../../com/nostra13/dcloudimageloader/cache/disc/naming/FileNameGenerator';
import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
import DiscCacheAware from '../../../../../com/nostra13/dcloudimageloader/cache/disc/DiscCacheAware';
export default class BaseDiscCache implements DiscCacheAware {
    public static class: Class<BaseDiscCache>;
    protected cacheDir: File;
    public constructor(param0: File);
    public constructor(param0: File, param1: FileNameGenerator);
    public get(param0: string): File;
    public clear(): void;
}
