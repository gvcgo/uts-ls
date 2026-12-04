import Wrapper from '../../java/sql/Wrapper';
import Class from '../../java/lang/Class';
export default interface ParameterMetaData extends Wrapper {
    static parameterModeIn: number;
    static parameterNullableUnknown: number;
    static parameterModeInOut: number;
    static parameterModeOut: number;
    static parameterModeUnknown: number;
    static parameterNoNulls: number;
    static parameterNullable: number;
    getParameterTypeName(param0: number): string;
    getPrecision(param0: number): number;
    getParameterCount(): number;
    getScale(param0: number): number;
    getParameterType(param0: number): number;
    isSigned(param0: number): boolean;
    getParameterMode(param0: number): number;
    isNullable(param0: number): number;
    getParameterClassName(param0: number): string;
}
