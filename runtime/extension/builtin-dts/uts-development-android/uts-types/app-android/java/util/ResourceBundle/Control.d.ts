import List from '../../../java/util/List';
import ResourceBundle from '../../../java/util/ResourceBundle';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
import ClassLoader from '../../../java/lang/ClassLoader';
export default class Control {
    public static class: Class<Control>;
    public static FORMAT_CLASS: List<any>;
    public static FORMAT_PROPERTIES: List<any>;
    public static TTL_NO_EXPIRATION_CONTROL: number;
    public static TTL_DONT_CACHE: number;
    public static FORMAT_DEFAULT: List<any>;
    protected constructor();
    public getTimeToLive(param0: string, param1: Locale): number;
    public newBundle(param0: string, param1: Locale, param2: string, param3: ClassLoader, param4: boolean): ResourceBundle;
    public toBundleName(param0: string, param1: Locale): string;
    public toResourceName(param0: string, param1: string): string;
    public getFormats(param0: string): List<any>;
    public getCandidateLocales(param0: string, param1: Locale): List<any>;
    public needsReload(param0: string, param1: Locale, param2: string, param3: ClassLoader, param4: ResourceBundle, param5: number): boolean;
    public getFallbackLocale(param0: string, param1: Locale): Locale;
    public static getNoFallbackControl(param0: List<any>): Control;
    public static getControl(param0: List<any>): Control;
}
