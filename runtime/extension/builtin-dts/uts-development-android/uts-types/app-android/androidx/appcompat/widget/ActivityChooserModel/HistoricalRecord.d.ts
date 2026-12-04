import ComponentName from '../../../../android/content/ComponentName';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class HistoricalRecord {
    public static class: Class<HistoricalRecord>;
    public time: number;
    public activity: ComponentName;
    public weight: number;
    public constructor(param0: ComponentName, param1: number, param2: number);
    public constructor(param0: string, param1: number, param2: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public hashCode(): number;
}
