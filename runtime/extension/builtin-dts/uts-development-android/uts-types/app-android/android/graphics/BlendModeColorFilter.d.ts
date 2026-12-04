import { BlendMode } from '../../android/graphics/BlendMode';
import ColorFilter from '../../android/graphics/ColorFilter';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class BlendModeColorFilter extends ColorFilter {
    public static class: Class<BlendModeColorFilter>;
    public constructor(param0: number, param1: BlendMode);
    public equals(param0: Object): boolean;
    public getColor(): number;
    public getMode(): BlendMode;
    public hashCode(): number;
}
