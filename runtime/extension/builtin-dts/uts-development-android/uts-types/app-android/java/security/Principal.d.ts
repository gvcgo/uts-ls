import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Subject from '../../javax/security/auth/Subject';
export default interface Principal {
    toString(): string;
    implies(param0: Subject): boolean;
    equals(param0: Object): boolean;
    getName(): string;
    hashCode(): number;
}
