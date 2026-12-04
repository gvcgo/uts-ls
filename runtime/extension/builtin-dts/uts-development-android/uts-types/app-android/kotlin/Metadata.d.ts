import DefaultImpls from '../kotlin/Metadata/DefaultImpls';
import Annotation from '../java/lang/annotation/Annotation';
import Class from '../java/lang/Class';
export default interface Metadata extends Annotation {
    static DefaultImpls: typeof DefaultImpls;
    pn(): string;
    mv(): number[];
    bv(): number[];
    xs(): string;
    k(): number;
    d1(): string[];
    d2(): string[];
    xi(): number;
}
