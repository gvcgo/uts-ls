import Context from '../../../android/content/Context';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class SliceMetrics {
    public static class: Class<SliceMetrics>;
    public constructor(param0: Context, param1: Uri);
    public logTouch(param0: number, param1: Uri): void;
    public logHidden(): void;
    public logVisible(): void;
}
