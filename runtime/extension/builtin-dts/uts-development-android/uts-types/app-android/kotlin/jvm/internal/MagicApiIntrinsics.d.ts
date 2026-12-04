import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class MagicApiIntrinsics {
    public static class: Class<MagicApiIntrinsics>;
    public constructor();
    public static intMagicApiCall(param0: number, param1: number, param2: Object): number;
    public static intMagicApiCall(param0: number): number;
    public static anyMagicApiCall<T>(param0: number, param1: Object, param2: Object): Object;
    public static intMagicApiCall(param0: number, param1: Object, param2: Object): number;
    public static voidMagicApiCall(param0: number): void;
    public static anyMagicApiCall<T>(param0: number, param1: number, param2: Object): Object;
    public static anyMagicApiCall<T>(param0: number, param1: Object, param2: Object, param3: Object, param4: Object): Object;
    public static intMagicApiCall(param0: Object): number;
    public static anyMagicApiCall<T>(param0: number): Object;
    public static voidMagicApiCall(param0: Object): void;
    public static intMagicApiCall(param0: number, param1: Object, param2: Object, param3: Object, param4: Object): number;
    public static anyMagicApiCall<T>(param0: Object): Object;
    public static anyMagicApiCall<T>(param0: number, param1: number, param2: number, param3: Object): Object;
    public static intMagicApiCall(param0: number, param1: number, param2: number, param3: Object): number;
}
