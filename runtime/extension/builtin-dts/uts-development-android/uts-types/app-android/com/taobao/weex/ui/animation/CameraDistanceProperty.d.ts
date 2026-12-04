import Float from '../../../../../java/lang/Float';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Property from '../../../../../android/util/Property';
export default class CameraDistanceProperty extends Property {
    public static class: Class<CameraDistanceProperty>;
    public set(param0: Object, param1: Object): void;
    public get(param0: Object): Object;
    public set(param0: View, param1: Float): void;
    public get(param0: View): Float;
    public static getInstance(): Property<any, any>;
}
