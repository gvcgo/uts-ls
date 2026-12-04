import Lookup from '../../../java/lang/invoke/MethodHandles/Lookup';
import MethodType from '../../../java/lang/invoke/MethodType';
import Member from '../../../java/lang/reflect/Member';
import Class from '../../../java/lang/Class';
export default interface MethodHandleInfo {
    static REF_invokeInterface: number;
    static REF_getField: number;
    static REF_getStatic: number;
    static REF_invokeStatic: number;
    static REF_putStatic: number;
    static REF_invokeVirtual: number;
    static REF_putField: number;
    static REF_newInvokeSpecial: number;
    static REF_invokeSpecial: number;
    getName(): string;
    reflectAs<T>(param0: Class<any>, param1: Lookup): Member;
    getModifiers(): number;
    isVarArgs(): boolean;
    getMethodType(): MethodType;
    getDeclaringClass(): Class<any>;
    getReferenceKind(): number;
    static referenceKindToString(param0: number): string;
    static refKindIsField(param0: number): boolean;
    static refKindName(param0: number): string;
    static toString(param0: number, param1: Class<any>, param2: string, param3: MethodType): string;
    static refKindIsValid(param0: number): boolean;
}
