import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default interface PageTransformer {
    transformPage(param0: View, param1: number): void;
}
