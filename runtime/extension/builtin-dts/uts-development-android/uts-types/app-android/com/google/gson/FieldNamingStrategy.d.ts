import Class from '../../../java/lang/Class';
import Field from '../../../java/lang/reflect/Field';
export default interface FieldNamingStrategy {
    translateName(param0: Field): string;
}
