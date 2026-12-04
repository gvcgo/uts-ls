import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface JSMethod extends Annotation {
    static NOT_SET: string;
    uiThread(): boolean;
    alias(): string;
}
