import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default interface DownloadTask {
    onProgressUpdate(param0: Function1<any>): void;
    abort(): void;
}
