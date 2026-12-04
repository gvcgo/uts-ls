import Context from '../../android/content/Context';
import Display from '../../android/view/Display';
import Class from '../../java/lang/Class';
import Dialog from '../../android/app/Dialog';
import Resources from '../../android/content/res/Resources';
export default class Presentation extends Dialog {
    public static class: Class<Presentation>;
    public constructor(param0: Context, param1: Display);
    public constructor(param0: Context, param1: Display, param2: number);
    protected onStop(): void;
    public onDisplayRemoved(): void;
    public getResources(): Resources;
    protected onStart(): void;
    public getDisplay(): Display;
    public onDisplayChanged(): void;
    public show(): void;
}
