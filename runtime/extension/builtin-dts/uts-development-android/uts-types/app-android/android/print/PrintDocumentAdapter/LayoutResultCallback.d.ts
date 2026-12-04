import CharSequence from '../../../java/lang/CharSequence';
import PrintDocumentInfo from '../../../android/print/PrintDocumentInfo';
import Class from '../../../java/lang/Class';
export default class LayoutResultCallback {
    public static class: Class<LayoutResultCallback>;
    public constructor();
    public onLayoutFinished(param0: PrintDocumentInfo, param1: boolean): void;
    public onLayoutCancelled(): void;
    public onLayoutFailed(param0: CharSequence): void;
}
