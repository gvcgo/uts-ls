import FileNameGenerator from '../../../../../../com/nostra13/dcloudimageloader/cache/disc/naming/FileNameGenerator';
import Class from '../../../../../../java/lang/Class';
import BaseDiscCache from '../../../../../../com/nostra13/dcloudimageloader/cache/disc/BaseDiscCache';
import File from '../../../../../../java/io/File';
export default class UnlimitedDiscCache extends BaseDiscCache {
    public static class: Class<UnlimitedDiscCache>;
    public constructor(param0: File);
    public constructor(param0: File, param1: FileNameGenerator);
    public put(param0: string, param1: File): void;
}
