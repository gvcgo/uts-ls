import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Annotation {
    toString(): string;
    equals(param0: Object): boolean;
    annotationType(): Class<any>;
    hashCode(): number;
}
