import Context from '../../android/content/Context';
import List from '../../java/util/List';
import Locale from '../../java/util/Locale';
import Class from '../../java/lang/Class';
export default class Geocoder {
    public static class: Class<Geocoder>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: Locale);
    public getFromLocationName(param0: string, param1: number): List<any>;
    public getFromLocationName(param0: string, param1: number, param2: number, param3: number, param4: number, param5: number): List<any>;
    public getFromLocation(param0: number, param1: number, param2: number): List<any>;
    public static isPresent(): boolean;
}
