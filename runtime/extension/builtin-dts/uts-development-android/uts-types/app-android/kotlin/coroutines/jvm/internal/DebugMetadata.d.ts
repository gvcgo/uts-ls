import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface DebugMetadata extends Annotation {
    v(): number;
    s(): string[];
    n(): string[];
    f(): string;
    l(): number[];
    m(): string;
    i(): number[];
    c(): string;
}
