import KType from '../../kotlin/reflect/KType';
import KAnnotatedElement from '../../kotlin/reflect/KAnnotatedElement';
import { Kind } from '../../kotlin/reflect/KParameter/Kind';
import Class from '../../java/lang/Class';
import DefaultImpls from '../../kotlin/reflect/KParameter/DefaultImpls';
export default interface KParameter extends KAnnotatedElement {
    static DefaultImpls: typeof DefaultImpls;
    static Kind: typeof Kind;
    getType(): KType;
    getName(): string;
    isVararg(): boolean;
    getKind(): Kind;
    getIndex(): number;
    isOptional(): boolean;
}
