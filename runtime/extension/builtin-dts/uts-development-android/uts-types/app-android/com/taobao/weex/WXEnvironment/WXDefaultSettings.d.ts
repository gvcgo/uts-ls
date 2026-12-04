import SharedPreferences from '../../../../android/content/SharedPreferences';
import Application from '../../../../android/app/Application';
import Class from '../../../../java/lang/Class';
export default class WXDefaultSettings {
    public static class: Class<WXDefaultSettings>;
    public constructor(param0: Application);
    public getValue(param0: string, param1: string): string;
    public saveValue(param0: string, param1: string): void;
}
