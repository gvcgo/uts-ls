import Context from '../../android/content/Context';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Runnable from '../../java/lang/Runnable';
import ViewGroup from '../../android/view/ViewGroup';
export default class Scene {
    public static class: Class<Scene>;
    public constructor(param0: ViewGroup, param1: ViewGroup);
    public constructor(param0: ViewGroup, param1: View);
    public constructor(param0: ViewGroup);
    public exit(): void;
    public setEnterAction(param0: Runnable): void;
    public getSceneRoot(): ViewGroup;
    public enter(): void;
    public setExitAction(param0: Runnable): void;
    public static getSceneForLayout(param0: ViewGroup, param1: number, param2: Context): Scene;
    public static getCurrentScene(param0: ViewGroup): Scene;
}
