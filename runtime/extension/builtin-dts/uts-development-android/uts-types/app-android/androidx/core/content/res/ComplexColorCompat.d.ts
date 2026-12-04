import ColorStateList from '../../../../android/content/res/ColorStateList';
import Shader from '../../../../android/graphics/Shader';
import Class from '../../../../java/lang/Class';
import Theme from '../../../../android/content/res/Resources/Theme';
import Resources from '../../../../android/content/res/Resources';
export default class ComplexColorCompat {
    public static class: Class<ComplexColorCompat>;
    public getShader(): Shader;
    public isStateful(): boolean;
    public getColor(): number;
    public onStateChanged(param0: number[]): boolean;
    public willDraw(): boolean;
    public setColor(param0: number): void;
    public isGradient(): boolean;
    public static from(param0: ColorStateList): ComplexColorCompat;
    public static from(param0: number): ComplexColorCompat;
    public static inflate(param0: Resources, param1: number, param2: Theme): ComplexColorCompat;
    public static from(param0: Shader): ComplexColorCompat;
}
