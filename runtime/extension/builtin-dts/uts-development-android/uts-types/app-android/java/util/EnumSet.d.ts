import Cloneable from '../../java/lang/Cloneable';
import Enum from '../../java/lang/Enum';
import Collection from '../../java/util/Collection';
import AbstractSet from '../../java/util/AbstractSet';
import Class from '../../java/lang/Class';
import Object from '../../java/lang/Object';
import Serializable from '../../java/io/Serializable';
export default class EnumSet<E> extends AbstractSet implements Cloneable, Serializable {
    public static class: Class<EnumSet<any>>;
    public constructor();
    public clone(): EnumSet<any>;
    public clone(): Object;
    public static of<E>(param0: Enum<any>, param1: Enum<any>[]): EnumSet<any>;
    public static range<E>(param0: Enum<any>, param1: Enum<any>): EnumSet<any>;
    public static complementOf<E>(param0: EnumSet<any>): EnumSet<any>;
    public static of<E>(param0: Enum<any>): EnumSet<any>;
    public static noneOf<E>(param0: Class<any>): EnumSet<any>;
    public static of<E>(param0: Enum<any>, param1: Enum<any>): EnumSet<any>;
    public static of<E>(param0: Enum<any>, param1: Enum<any>, param2: Enum<any>, param3: Enum<any>): EnumSet<any>;
    public static allOf<E>(param0: Class<any>): EnumSet<any>;
    public static copyOf<E>(param0: Collection<any>): EnumSet<any>;
    public static of<E>(param0: Enum<any>, param1: Enum<any>, param2: Enum<any>, param3: Enum<any>, param4: Enum<any>): EnumSet<any>;
    public static copyOf<E>(param0: EnumSet<any>): EnumSet<any>;
    public static of<E>(param0: Enum<any>, param1: Enum<any>, param2: Enum<any>): EnumSet<any>;
}
