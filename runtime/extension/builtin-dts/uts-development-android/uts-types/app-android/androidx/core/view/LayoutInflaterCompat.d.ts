import LayoutInflaterFactory from '../../../androidx/core/view/LayoutInflaterFactory';
import LayoutInflater from '../../../android/view/LayoutInflater';
import Factory2 from '../../../android/view/LayoutInflater/Factory2';
import Class from '../../../java/lang/Class';
import Field from '../../../java/lang/reflect/Field';
export default class LayoutInflaterCompat {
    public static class: Class<LayoutInflaterCompat>;
    public static setFactory2(param0: LayoutInflater, param1: Factory2): void;
    public static setFactory(param0: LayoutInflater, param1: LayoutInflaterFactory): void;
    public static getFactory(param0: LayoutInflater): LayoutInflaterFactory;
}
