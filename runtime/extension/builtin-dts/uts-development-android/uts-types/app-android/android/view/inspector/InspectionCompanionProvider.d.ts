import Class from '../../../java/lang/Class';
import InspectionCompanion from '../../../android/view/inspector/InspectionCompanion';
export default interface InspectionCompanionProvider {
    provide<T>(param0: Class<any>): InspectionCompanion<any>;
}
