import Context from '../../../../android/content/Context';
import View from '../../../../android/view/View';
import Canvas from '../../../../android/graphics/Canvas';
import Paint from '../../../../android/graphics/Paint';
import Class from '../../../../java/lang/Class';
export default class DCProgressView extends View {
    public static class: Class<DCProgressView>;
    public h: number;
    public p: Paint;
    public w: number;
    public alpha: number;
    public curProgress: number;
    public webviewProgress: number;
    public constructor(param0: Context);
    public setHeightInt(param0: number): void;
    public fadeDisappear(): void;
    protected onDraw(param0: Canvas): void;
    public setCurProgress(param0: number): void;
    public setWebviewProgress(param0: number): void;
    public setAlphaInt(param0: number): void;
    public updateProgress(param0: number): void;
    public isFinish(): boolean;
    public setColorInt(param0: number): void;
    public getHeightInt(): number;
    public setMaxProgress(param0: number): void;
    public finishProgress(): void;
}
