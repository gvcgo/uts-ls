import Context from '../../android/content/Context';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default interface PluginStub {
    getEmbeddedView(param0: number, param1: Context): View;
    getFullScreenView(param0: number, param1: Context): View;
}
