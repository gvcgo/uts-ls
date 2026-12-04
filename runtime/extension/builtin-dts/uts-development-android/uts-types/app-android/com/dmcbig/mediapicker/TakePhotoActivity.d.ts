import Bundle from '../../../android/os/Bundle';
import PersistableBundle from '../../../android/os/PersistableBundle';
import Uri from '../../../android/net/Uri';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
import File from '../../../java/io/File';
export default class TakePhotoActivity extends Activity {
    public static class: Class<TakePhotoActivity>;
    public mTmpFile: File;
    public NuriForFile: Uri;
    public constructor();
    protected onCreate(param0: Bundle): void;
    public onCreate(param0: Bundle, param1: PersistableBundle): void;
    protected onActivityResult(param0: number, param1: number, param2: Intent): void;
}
