import Cloneable from '../../../../java/lang/Cloneable';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Serializable from '../../../../java/io/Serializable';
export default class PatternInfo implements Cloneable, Serializable {
    public static class: Class<PatternInfo>;
    public constructor(param0: string, param1: string, param2: boolean);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getSecondPart(): string;
    public firstDateInPtnIsLaterDate(): boolean;
    public getFirstPart(): string;
    public hashCode(): number;
}
