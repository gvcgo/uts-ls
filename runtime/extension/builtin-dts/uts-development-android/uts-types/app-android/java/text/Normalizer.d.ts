import CharSequence from '../../java/lang/CharSequence';
import Class from '../../java/lang/Class';
import { Form } from '../../java/text/Normalizer/Form';
export default class Normalizer {
    public static class: Class<Normalizer>;
    static Form: typeof Form;
    public static isNormalized(param0: CharSequence, param1: Form): boolean;
    public static normalize(param0: CharSequence, param1: Form): string;
}
