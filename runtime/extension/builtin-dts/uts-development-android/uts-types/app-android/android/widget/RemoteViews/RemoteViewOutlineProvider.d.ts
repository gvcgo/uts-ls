import Outline from '../../../android/graphics/Outline';
import View from '../../../android/view/View';
import ViewOutlineProvider from '../../../android/view/ViewOutlineProvider';
import Class from '../../../java/lang/Class';
export default class RemoteViewOutlineProvider extends ViewOutlineProvider {
    public static class: Class<RemoteViewOutlineProvider>;
    public constructor(param0: number);
    public getOutline(param0: View, param1: Outline): void;
    public getRadius(): number;
}
