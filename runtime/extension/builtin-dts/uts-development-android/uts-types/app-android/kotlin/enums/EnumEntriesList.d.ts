import Enum from '../../java/lang/Enum';
import AbstractList from '../../kotlin/collections/AbstractList';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import EnumEntries from '../../kotlin/enums/EnumEntries';
import Function0 from '../../kotlin/jvm/functions/Function0';
import Serializable from '../../java/io/Serializable';
export default class EnumEntriesList<T> extends AbstractList implements EnumEntries, Serializable {
    public static class: Class<EnumEntriesList<any>>;
    public constructor(param0: Function0<any>);
    public get(param0: number): Enum<any>;
    public contains(param0: Object): boolean;
    public contains(param0: Enum<any>): boolean;
    public indexOf(param0: Enum<any>): number;
    public getSize(): number;
    public indexOf(param0: Object): number;
    public lastIndexOf(param0: Object): number;
    public lastIndexOf(param0: Enum<any>): number;
    public get(param0: number): Object;
}
