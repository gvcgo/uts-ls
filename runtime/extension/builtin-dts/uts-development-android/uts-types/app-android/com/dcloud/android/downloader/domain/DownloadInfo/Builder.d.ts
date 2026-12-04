import Context from '../../../../../../android/content/Context';
import Class from '../../../../../../java/lang/Class';
import DownloadInfo from '../../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setCreateAt(param0: number): Builder;
    public setPath(param0: string): Builder;
    public setUrl(param0: string): Builder;
    public build(param0: Context): DownloadInfo;
    public setId(param0: string): void;
}
