import List from '../../../java/util/List';
import Map from '../../../java/util/Map';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class LanguageRange {
    public static class: Class<LanguageRange>;
    public static MIN_WEIGHT: number;
    public static MAX_WEIGHT: number;
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public equals(param0: Object): boolean;
    public getWeight(): number;
    public getRange(): string;
    public hashCode(): number;
    public static parse(param0: string, param1: Map<any, any>): List<any>;
    public static mapEquivalents(param0: List<any>, param1: Map<any, any>): List<any>;
    public static parse(param0: string): List<any>;
}
