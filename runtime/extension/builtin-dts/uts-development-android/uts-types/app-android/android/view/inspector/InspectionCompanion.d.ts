import PropertyMapper from '../../../android/view/inspector/PropertyMapper';
import PropertyReader from '../../../android/view/inspector/PropertyReader';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import UninitializedPropertyMapException from '../../../android/view/inspector/InspectionCompanion/UninitializedPropertyMapException';
export default interface InspectionCompanion<T> {
    static UninitializedPropertyMapException: typeof UninitializedPropertyMapException;
    mapProperties(param0: PropertyMapper): void;
    readProperties(param0: Object, param1: PropertyReader): void;
}
