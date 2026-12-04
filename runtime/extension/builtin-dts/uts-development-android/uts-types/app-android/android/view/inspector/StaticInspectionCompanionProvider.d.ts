import Class from '../../../java/lang/Class';
import InspectionCompanion from '../../../android/view/inspector/InspectionCompanion';
import InspectionCompanionProvider from '../../../android/view/inspector/InspectionCompanionProvider';
export default class StaticInspectionCompanionProvider implements InspectionCompanionProvider {
    public static class: Class<StaticInspectionCompanionProvider>;
    public constructor();
    public provide<T>(param0: Class<any>): InspectionCompanion<any>;
}
