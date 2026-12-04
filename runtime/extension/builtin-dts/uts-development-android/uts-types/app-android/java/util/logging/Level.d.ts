import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class Level implements Serializable {
    public static class: Class<Level>;
    public static OFF: Level;
    public static ALL: Level;
    public static FINE: Level;
    public static INFO: Level;
    public static SEVERE: Level;
    public static WARNING: Level;
    public static FINEST: Level;
    public static CONFIG: Level;
    public static FINER: Level;
    protected constructor(param0: string, param1: number, param2: string);
    protected constructor(param0: string, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getName(): string;
    public getResourceBundleName(): string;
    public getLocalizedName(): string;
    public intValue(): number;
    public hashCode(): number;
    public static parse(param0: string): Level;
}
