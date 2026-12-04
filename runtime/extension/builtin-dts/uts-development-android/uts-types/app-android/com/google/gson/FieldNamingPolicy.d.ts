import Enum from '../../../java/lang/Enum';
import { 1 } from '../../../com/google/gson/FieldNamingPolicy/1';
import FieldNamingStrategy from '../../../com/google/gson/FieldNamingStrategy';
import Class from '../../../java/lang/Class';
export default class FieldNamingPolicy extends Enum implements FieldNamingStrategy {
    public static class: Class<FieldNamingPolicy>;
    public static UPPER_CAMEL_CASE_WITH_SPACES: FieldNamingPolicy;
    public static LOWER_CASE_WITH_UNDERSCORES: FieldNamingPolicy;
    public static LOWER_CASE_WITH_DASHES: FieldNamingPolicy;
    public static UPPER_CAMEL_CASE: FieldNamingPolicy;
    public static LOWER_CASE_WITH_DOTS: FieldNamingPolicy;
    public static IDENTITY: FieldNamingPolicy;
    public constructor(param0: string, param1: number, param2: any);
    public static upperCaseFirstLetter(param0: string): string;
    public static values(): FieldNamingPolicy[];
    public static separateCamelCase(param0: string, param1: string): string;
    public static valueOf(param0: string): FieldNamingPolicy;
}
