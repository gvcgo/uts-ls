import { Level } from '../kotlin/RequiresOptIn/Level';
import Annotation from '../java/lang/annotation/Annotation';
import Class from '../java/lang/Class';
export default interface RequiresOptIn extends Annotation {
    static Level: typeof Level;
    level(): Level;
    message(): string;
}
