import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class Number implements Serializable {
    public static class: Class<Number>;
    public constructor();
    public doubleValue(): number;
    public shortValue(): number;
    public byteValue(): number;
    public intValue(): number;
    public longValue(): number;
    public floatValue(): number;
}
