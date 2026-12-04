import PropertyConflictException from '../../../android/view/inspector/PropertyMapper/PropertyConflictException';
import Class from '../../../java/lang/Class';
import IntFunction from '../../../java/util/function/IntFunction';
export default interface PropertyMapper {
    static PropertyConflictException: typeof PropertyConflictException;
    mapIntFlag(param0: string, param1: number, param2: IntFunction<any>): number;
    mapInt(param0: string, param1: number): number;
    mapChar(param0: string, param1: number): number;
    mapLong(param0: string, param1: number): number;
    mapDouble(param0: string, param1: number): number;
    mapObject(param0: string, param1: number): number;
    mapResourceId(param0: string, param1: number): number;
    mapBoolean(param0: string, param1: number): number;
    mapGravity(param0: string, param1: number): number;
    mapIntEnum(param0: string, param1: number, param2: IntFunction<any>): number;
    mapFloat(param0: string, param1: number): number;
    mapByte(param0: string, param1: number): number;
    mapShort(param0: string, param1: number): number;
    mapColor(param0: string, param1: number): number;
}
