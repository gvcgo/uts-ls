import Locations from '../../android/provider/CallLog/Locations';
import Uri from '../../android/net/Uri';
import Calls from '../../android/provider/CallLog/Calls';
import Class from '../../java/lang/Class';
export default class CallLog {
    public static class: Class<CallLog>;
    public static AUTHORITY: string;
    public static CONTENT_URI: Uri;
    static Locations: typeof Locations;
    static Calls: typeof Calls;
    public constructor();
}
