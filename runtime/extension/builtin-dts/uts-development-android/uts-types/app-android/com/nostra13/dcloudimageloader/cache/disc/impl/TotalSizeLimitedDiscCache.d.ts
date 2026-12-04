import FileNameGenerator from '../../../../../../com/nostra13/dcloudimageloader/cache/disc/naming/FileNameGenerator';
import LimitedDiscCache from '../../../../../../com/nostra13/dcloudimageloader/cache/disc/LimitedDiscCache';
import Class from '../../../../../../java/lang/Class';
import File from '../../../../../../java/io/File';
export default class TotalSizeLimitedDiscCache extends LimitedDiscCache {
    public static class: Class<TotalSizeLimitedDiscCache>;
    public constructor(param0: File, param1: number);
    public constructor(param0: File, param1: FileNameGenerator, param2: number);
    protected getSize(param0: File): number;
}
