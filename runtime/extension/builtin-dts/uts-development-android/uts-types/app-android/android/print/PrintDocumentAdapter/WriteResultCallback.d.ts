import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import PageRange from '../../../android/print/PageRange';
export default class WriteResultCallback {
    public static class: Class<WriteResultCallback>;
    public constructor();
    public onWriteCancelled(): void;
    public onWriteFinished(param0: PageRange[]): void;
    public onWriteFailed(param0: CharSequence): void;
}
