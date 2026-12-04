import ContentResolver from '../../../android/content/ContentResolver';
import CancellationSignal from '../../../androidx/core/os/CancellationSignal';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import Cursor from '../../../android/database/Cursor';
export default class ContentResolverCompat {
    public static class: Class<ContentResolverCompat>;
    public static query(param0: ContentResolver, param1: Uri, param2: string[], param3: string, param4: string[], param5: string, param6: CancellationSignal): Cursor;
}
