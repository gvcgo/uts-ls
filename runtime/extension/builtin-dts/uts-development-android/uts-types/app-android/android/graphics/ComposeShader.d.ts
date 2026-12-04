import { BlendMode } from '../../android/graphics/BlendMode';
import Shader from '../../android/graphics/Shader';
import { Mode } from '../../android/graphics/PorterDuff/Mode';
import Class from '../../java/lang/Class';
import Xfermode from '../../android/graphics/Xfermode';
export default class ComposeShader extends Shader {
    public static class: Class<ComposeShader>;
    public constructor(param0: Shader, param1: Shader, param2: BlendMode);
    public constructor(param0: Shader, param1: Shader, param2: Mode);
    public constructor(param0: Shader, param1: Shader, param2: Xfermode);
}
