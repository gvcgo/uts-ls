import AccessibleObject from '../../../../java/lang/reflect/AccessibleObject';
import Type from '../../../../java/lang/reflect/Type';
import Class from '../../../../java/lang/Class';
import Method from '../../../../java/lang/reflect/Method';
export default class ASMUtils {
    public static class: Class<ASMUtils>;
    public static IS_ANDROID: boolean;
    public static JAVA_VM_NAME: string;
    public constructor();
    public static lookupParameterNames(param0: AccessibleObject): string[];
    public static checkName(param0: string): boolean;
    public static desc(param0: Method): string;
    public static type(param0: Class<any>): string;
    public static getPrimitiveLetter(param0: Class<any>): string;
    public static getMethodType(param0: Class<any>, param1: string): Type;
    public static isAndroid(param0: string): boolean;
    public static desc(param0: Class<any>): string;
}
