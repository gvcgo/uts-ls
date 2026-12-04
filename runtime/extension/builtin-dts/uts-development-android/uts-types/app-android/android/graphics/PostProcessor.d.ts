import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
export default interface PostProcessor {
    onPostProcess(param0: Canvas): number;
}
