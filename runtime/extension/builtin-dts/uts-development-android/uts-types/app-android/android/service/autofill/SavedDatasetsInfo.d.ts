import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class SavedDatasetsInfo {
    public static class: Class<SavedDatasetsInfo>;
    public static TYPE_OTHER: string;
    public static TYPE_PASSWORDS: string;
    public constructor(param0: string, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getType(): string;
    public getCount(): number;
    public hashCode(): number;
}
