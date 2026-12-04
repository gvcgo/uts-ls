import DownloadListener from '../../../../../com/dcloud/android/downloader/callback/DownloadListener';
import Class from '../../../../../java/lang/Class';
import SoftReference from '../../../../../java/lang/ref/SoftReference';
export default class AbsDownloadListener implements DownloadListener {
    public static class: Class<AbsDownloadListener>;
    public constructor();
    public constructor(param0: SoftReference<any>);
    public getUserTag(): SoftReference<any>;
    public setUserTag(param0: SoftReference<any>): void;
}
