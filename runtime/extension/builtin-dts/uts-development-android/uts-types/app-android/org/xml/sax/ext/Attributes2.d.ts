import Attributes from '../../../../org/xml/sax/Attributes';
import Class from '../../../../java/lang/Class';
export default interface Attributes2 extends Attributes {
    isDeclared(param0: string, param1: string): boolean;
    isSpecified(param0: string, param1: string): boolean;
    isSpecified(param0: number): boolean;
    isDeclared(param0: number): boolean;
    isSpecified(param0: string): boolean;
    isDeclared(param0: string): boolean;
}
