import RequireKotlin from '../../../kotlin/internal/RequireKotlin';
import Annotation from '../../../java/lang/annotation/Annotation';
import Class from '../../../java/lang/Class';
export default interface Container extends Annotation {
    value(): RequireKotlin[];
}
