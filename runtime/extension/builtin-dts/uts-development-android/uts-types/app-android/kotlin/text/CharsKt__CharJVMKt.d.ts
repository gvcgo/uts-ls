import Locale from '../../java/util/Locale';
import CharDirectionality from '../../kotlin/text/CharDirectionality';
import CharCategory from '../../kotlin/text/CharCategory';
import Class from '../../java/lang/Class';
export default class CharsKt__CharJVMKt {
    public static class: Class<CharsKt__CharJVMKt>;
    public constructor();
    public static uppercase(param0: string, param1: Locale): string;
    public static titlecase(param0: string, param1: Locale): string;
    public static getDirectionality(param0: string): CharDirectionality;
    public static getCategory(param0: string): CharCategory;
    public static digitOf(param0: string, param1: number): number;
    public static lowercase(param0: string, param1: Locale): string;
    public static checkRadix(param0: number): number;
    public static isWhitespace(param0: string): boolean;
}
