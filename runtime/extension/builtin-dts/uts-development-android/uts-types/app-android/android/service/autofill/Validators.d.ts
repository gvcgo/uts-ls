import Validator from '../../../android/service/autofill/Validator';
import Class from '../../../java/lang/Class';
export default class Validators {
    public static class: Class<Validators>;
    public static not(param0: Validator): Validator;
    public static and(param0: Validator[]): Validator;
    public static or(param0: Validator[]): Validator;
}
