import Class from '../../java/lang/Class';
import { TileMode } from '../../android/graphics/Shader/TileMode';
import Matrix from '../../android/graphics/Matrix';
export default class Shader {
    public static class: Class<Shader>;
    static TileMode: typeof TileMode;
    public constructor();
    public getLocalMatrix(param0: Matrix): boolean;
    public setLocalMatrix(param0: Matrix): void;
}
