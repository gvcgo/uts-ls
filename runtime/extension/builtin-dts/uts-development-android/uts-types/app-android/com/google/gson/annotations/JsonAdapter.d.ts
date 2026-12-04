import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface JsonAdapter extends Annotation {
    nullSafe(): boolean;
    value(): Class<any>;
}
