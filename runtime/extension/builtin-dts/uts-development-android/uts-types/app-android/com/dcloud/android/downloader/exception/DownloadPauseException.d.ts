import Throwable from '../../../../../java/lang/Throwable';
import Class from '../../../../../java/lang/Class';
import DownloadException from '../../../../../com/dcloud/android/downloader/exception/DownloadException';
export default class DownloadPauseException extends DownloadException {
    public static class: Class<DownloadPauseException>;
    public constructor(param0: number);
    public constructor(param0: number, param1: string);
    public constructor(param0: number, param1: Throwable);
    public constructor(param0: number, param1: string, param2: Throwable);
}
