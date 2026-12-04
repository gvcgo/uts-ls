import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
export default class Browser {
    public static class: Class<Browser>;
    public static EXTRA_HEADERS: string;
    public static EXTRA_APPLICATION_ID: string;
    public static EXTRA_CREATE_NEW_TAB: string;
    public static INITIAL_ZOOM_LEVEL: string;
    public constructor();
    public static sendString(param0: Context, param1: string): void;
}
